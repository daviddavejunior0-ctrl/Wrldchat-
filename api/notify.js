// Envoyeur de notifications WRLDCHAT (fonction Vercel)
// Appele par l'app juste apres l'envoi d'un message.
// La cle secrete Firebase vient des variables d'environnement Vercel,
// jamais du code.
const admin = require('firebase-admin');

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}
const db = admin.firestore();

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST seulement' });
  try {
    const authHeader = req.headers.authorization || '';
    const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    if (!idToken) return res.status(401).json({ error: 'Non connecte' });
    const decoded = await admin.auth().verifyIdToken(idToken);
    const uid = decoded.uid;

    const { conversationId, messageId } = req.body || {};
    if (!conversationId || !messageId) return res.status(400).json({ error: 'conversationId et messageId requis' });

    const convRef = db.collection('conversations').doc(conversationId);
    const [convSnap, msgSnap] = await Promise.all([
      convRef.get(),
      convRef.collection('messages').doc(messageId).get()
    ]);
    if (!convSnap.exists || !msgSnap.exists) return res.status(404).json({ error: 'Introuvable' });

    const conv = convSnap.data();
    const msg = msgSnap.data();
    // Seul l'auteur du message, membre de la conversation, peut declencher l'alerte
    if (msg.senderId !== uid || !(conv.members || []).includes(uid)) {
      return res.status(403).json({ error: 'Interdit' });
    }
    // Anti-rejeu : on ne previent que pour un message tout recent
    const created = msg.createdAt && msg.createdAt.toDate ? msg.createdAt.toDate().getTime() : 0;
    if (!created || Date.now() - created > 2 * 60 * 1000) {
      return res.status(200).json({ sent: 0, reason: 'message trop ancien' });
    }

    const recipients = (conv.members || []).filter(m => m !== uid);
    if (!recipients.length) return res.status(200).json({ sent: 0 });

    const senderSnap = await db.collection('users').doc(uid).get();
    const senderName = (senderSnap.exists && senderSnap.data().name) || 'WRLDCHAT';
    const isGroup = conv.type === 'group';
    const title = isGroup ? (conv.name || 'Groupe WRLDCHAT') : senderName;
    let body = msg.text ? String(msg.text).slice(0, 120)
      : msg.mediaType === 'video' ? '🎥 Vidéo'
      : msg.mediaType === 'audio' ? '🎤 Message vocal'
      : '📷 Photo';
    if (isGroup) body = senderName + ' : ' + body;

    const tokenDocs = await Promise.all(recipients.map(r =>
      db.collection('users').doc(r).collection('private').doc('push').get()
    ));
    const targets = [];
    tokenDocs.forEach((snap, i) => {
      const token = snap.exists && snap.data().token;
      if (token) targets.push({ uid: recipients[i], token });
    });
    if (!targets.length) return res.status(200).json({ sent: 0, reason: 'aucun telephone enregistre' });

    const response = await admin.messaging().sendEachForMulticast({
      tokens: targets.map(t => t.token),
      notification: { title, body },
      data: { title, body, url: './', conversationId },
      webpush: { fcmOptions: { link: '/' } }
    });

    // Nettoyer les jetons morts (app desinstallee, permission retiree)
    const cleanups = [];
    response.responses.forEach((r, i) => {
      if (!r.success && r.error && String(r.error.code).includes('registration-token-not-registered')) {
        cleanups.push(db.collection('users').doc(targets[i].uid).collection('private').doc('push').delete());
      }
    });
    await Promise.allSettled(cleanups);

    return res.status(200).json({ sent: response.successCount });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur envoyeur' });
  }
};
