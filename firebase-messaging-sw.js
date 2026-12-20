<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#0b1020">
  <meta name="description" content="WRLDCHAT - Messagerie instantanée">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="wrldchat-icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <title>WRLDCHAT</title>
  <style>
:root{color-scheme:dark;--bg:#090d1b;--surface:#121a31;--surface2:#192442;--line:rgba(165,177,225,.15);--text:#f7f8ff;--muted:#9da9c8;--accent:#7868ff;--accent2:#a195ff;--shadow:0 18px 48px rgba(0,0,0,.28)}
*{box-sizing:border-box}html{min-height:100%;background:var(--bg);-webkit-text-size-adjust:100%;text-size-adjust:100%;overscroll-behavior-y:none}
body{margin:0;min-height:100vh;min-height:100svh;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(ellipse at 50% -15%,rgba(105,91,255,.18),transparent 42%),var(--bg);color:var(--text);-webkit-font-smoothing:antialiased}
button,input,select{font:inherit}button{-webkit-tap-highlight-color:transparent}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent2);outline-offset:3px}
.hidden{display:none!important}.shell{width:min(100%,560px);min-height:100dvh;margin:0 auto;padding:24px 18px calc(112px + env(safe-area-inset-bottom))}
.brand-lockup{display:flex;gap:12px;align-items:center;min-width:0}.brand-mark{flex:0 0 auto;background:linear-gradient(145deg,#8c7cff,#5b4be8);width:50px;height:50px;border-radius:17px;display:grid;place-items:center;font-weight:900;font-size:24px;box-shadow:0 8px 24px rgba(109,92,255,.28)}.brand-mark.small{width:42px;height:42px;border-radius:14px;font-size:20px}
.brand-name{font-weight:900;font-size:21px;letter-spacing:.045em;line-height:1.1}.brand-name span{color:var(--accent2)}.brand-subtitle,.muted,.small-muted{color:var(--muted)}.brand-subtitle{font-size:12px;margin-top:4px}
.auth-card,.profile-card,.settings-card,.modal-card{background:linear-gradient(155deg,rgba(25,35,65,.98),rgba(17,25,47,.98));border:1px solid var(--line);padding:22px;border-radius:24px;margin-top:26px;box-shadow:var(--shadow)}
.auth-card h1,.welcome-row h1,.page-heading h1{font-size:clamp(28px,7vw,34px);letter-spacing:-.045em;margin:7px 0}.auth-card p,.welcome-row p,.page-heading p{line-height:1.55}
.eyebrow{font-size:10px;font-weight:800;letter-spacing:.17em;color:var(--accent2)}.field{margin:16px 0}.field label{display:block;margin-bottom:8px;font-size:13px;font-weight:650;color:#e6e9fa}
input,select{width:100%;min-height:48px;padding:13px 14px;border-radius:14px;border:1px solid var(--line);background:#0c1429;color:var(--text);transition:border-color .18s,box-shadow .18s}input::placeholder{color:#7783a5}input:focus,select:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(120,104,255,.15);outline:none}input[type=file]{padding:10px;font-size:12px}
.btn{min-height:46px;padding:12px 17px;border:0;border-radius:14px;font-weight:750;cursor:pointer;transition:transform .16s,filter .16s,opacity .16s}.btn:active,.icon-button:active,.send-button:active{transform:scale(.97)}.btn:disabled,button:disabled{opacity:.55;cursor:not-allowed}
.btn-primary{background:linear-gradient(135deg,#8979ff,#6352ed);color:#fff;box-shadow:0 8px 20px rgba(109,92,255,.22)}.btn-outline{background:rgba(255,255,255,.025);color:#fff;border:1px solid rgba(190,198,235,.24)}.btn-full{width:100%}
.text-button{background:none;border:0;color:var(--accent2);padding:10px 4px;font-weight:650;cursor:pointer}.auth-switch{margin-top:10px;font-size:13px;color:var(--muted)}.legal-note{font-size:11px;color:#7783a5;text-align:center;margin:18px 8px}
.topbar,.chat-header{display:flex;align-items:center;gap:12px;padding:10px 0 22px}#profileButton{margin-left:auto}
.avatar{width:46px;height:46px;flex:0 0 auto;border-radius:50%;background:linear-gradient(145deg,#8878ff,#5748dc);display:grid;place-items:center;overflow:hidden;border:1px solid rgba(255,255,255,.12);color:#fff;font-weight:800}.avatar img{width:100%;height:100%;object-fit:cover;display:block}.avatar-fallback{display:grid;place-items:center;width:100%;height:100%}.avatar-button{cursor:pointer}
.welcome-row{display:flex;justify-content:space-between;align-items:center;gap:14px;margin:22px 0 20px}.welcome-row>div{min-width:0}.welcome-row h1{margin:5px 0}.welcome-row p{font-size:13px;margin:6px 0 0}
.icon-button,.send-button,.attach-button{background:var(--surface2);color:#fff;border:1px solid var(--line);border-radius:15px;width:46px;height:46px;flex:0 0 auto;display:grid;place-items:center;font-size:22px;cursor:pointer}.icon-button.accent,.send-button{background:linear-gradient(145deg,#8878ff,#5d4be7);border-color:transparent}
.search-wrap{display:flex;gap:10px;align-items:center;background:var(--surface);padding:0 14px;border:1px solid var(--line);border-radius:16px;min-height:52px}.search-wrap>span{font-size:22px;color:var(--accent2)}.search-wrap input{border:0;background:transparent;box-shadow:none;min-width:0;padding-left:0}
.section-heading{display:flex;justify-content:space-between;align-items:center;margin:25px 2px 12px;font-size:11px;font-weight:800;letter-spacing:.13em;color:#aeb8d5}.count-pill{background:rgba(120,104,255,.18);color:#c5bdff;border:1px solid rgba(120,104,255,.24);border-radius:99px;padding:4px 10px;font-size:11px}
.conversation-list,.user-results{display:grid;gap:10px;margin-top:14px}.conv,.user-row{background:linear-gradient(145deg,var(--surface),#10182e);border:1px solid var(--line);padding:14px;border-radius:18px;display:flex;gap:13px;align-items:center;cursor:pointer;text-align:left;color:#fff;width:100%;min-width:0;transition:background .18s,border-color .18s,transform .18s}.conv-unread{flex:0 0 auto;min-width:22px;height:22px;padding:0 6px;border-radius:99px;background:#ef3340;color:#fff;display:grid;place-items:center;font-size:11px}.conv:hover,.user-row:hover{background:var(--surface2);border-color:rgba(145,130,255,.42)}.conv:active,.user-row:active{transform:scale(.99)}.conv>span:last-child,.user-row>span:last-child{min-width:0;flex:1}.conv b,.user-row b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.conv small,.user-row small{display:block;color:var(--muted);font-size:12px;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.selected-users{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 14px}.selected-chip{display:inline-flex;align-items:center;gap:7px;padding:7px 10px;border-radius:99px;background:rgba(120,104,255,.16);border:1px solid rgba(145,130,255,.3);font-size:12px;color:#eeeaff}.selected-chip button{border:0;background:transparent;color:#d9d2ff;font-size:16px;line-height:1;cursor:pointer;padding:0 1px}.empty-state{text-align:center;color:var(--muted);padding:38px 18px;background:rgba(18,26,49,.58);border:1px dashed var(--line);border-radius:18px}.empty-state strong{color:#e8ebfb}.empty-state p{font-size:13px;margin:7px 0 0}
.page-heading{margin:20px 0}.page-heading h1{margin:6px 0}.profile-card{text-align:center;padding:26px 20px}.profile-avatar-wrap{display:grid;place-items:center;margin:0 auto 14px;border:0;background:transparent;padding:0;cursor:pointer}.profile-avatar{width:100px;height:100px;border-radius:50%;background:linear-gradient(145deg,#8878ff,#5748dc);display:grid;place-items:center;font-size:36px;font-weight:800;object-fit:cover;border:3px solid rgba(255,255,255,.12);box-shadow:0 10px 28px rgba(0,0,0,.22)}.profile-card h2{font-size:20px;margin:8px 0 4px}.profile-card p{font-size:13px;margin:4px 0}.settings-card{margin-top:14px}.settings-card small{display:block;color:var(--muted);font-size:11px;margin-top:7px}.signout{margin-top:14px}
.bottom-nav{position:fixed;z-index:20;left:50%;bottom:0;transform:translateX(-50%);width:min(100%,560px);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:rgba(13,19,38,.94);border-top:1px solid var(--line);box-shadow:0 -12px 35px rgba(0,0,0,.24);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.nav-item{position:relative;min-width:0;min-height:58px;padding:7px 4px 5px;background:transparent;border:0;border-radius:14px;color:#8995b5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-weight:650;cursor:pointer}.nav-item span{font-size:20px;line-height:1.1}.nav-icon-wrap{position:relative;display:grid;place-items:center}.unread-badge{position:absolute;top:-9px;right:-15px;min-width:19px;height:19px;padding:0 5px;border-radius:99px;background:#ef3340;color:#fff;border:2px solid #0d1326;font-size:10px;line-height:15px;text-align:center;font-weight:850}.nav-profile-avatar{width:27px;height:27px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:linear-gradient(145deg,#8878ff,#5748dc);border:1px solid rgba(255,255,255,.25);font-size:12px!important;font-weight:800;color:white}.nav-profile-avatar img{width:100%;height:100%;object-fit:cover}.notification-card p{font-size:12px;line-height:1.5}.notification-card strong{font-size:14px}.nav-item small{font-size:10px;line-height:1.2;white-space:nowrap}.nav-item.active{color:#fff;background:rgba(120,104,255,.14)}.nav-item.active:before{content:"";position:absolute;top:0;left:34%;right:34%;height:2px;border-radius:2px;background:var(--accent2)}
.chat-screen{width:min(100%,560px);margin:0 auto;height:100vh;height:100svh;height:100dvh;min-height:420px;display:flex;flex-direction:column;background:var(--bg);padding:0 14px env(safe-area-inset-bottom)}.chat-header{padding:12px 0;border-bottom:1px solid var(--line)}.chat-heading{min-width:0;flex:1}.chat-heading strong,.chat-heading small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.chat-heading strong{font-size:14px}.chat-heading small{font-size:11px;color:var(--muted);margin-top:3px}
.chat-messages{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:20px 8px 24px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain;background:radial-gradient(ellipse at 50% 0%,rgba(120,104,255,.055),transparent 58%)}.msg{width:fit-content;max-width:min(82%,440px);min-width:52px;padding:12px 15px 9px;border-radius:20px 20px 20px 6px;background:#202b49;align-self:flex-start;word-break:break-word;line-height:1.48;border:1px solid rgba(255,255,255,.045);box-shadow:0 3px 10px rgba(0,0,0,.10);animation:msgIn .16s ease-out}.msg.mine{background:linear-gradient(145deg,#7868ff,#5e4de6);align-self:flex-end;border-radius:20px 20px 6px 20px;border-color:transparent}.msg small{font-size:10px;opacity:.72;margin-top:6px}.composer{display:flex;align-items:center;gap:9px;padding:10px 8px calc(10px + env(safe-area-inset-bottom));background:rgba(13,19,38,.96);border-top:1px solid var(--line)}.composer input[type=text],.composer input:not([type]){min-width:0;flex:1;border-radius:24px;background:#1a2541;border:1px solid rgba(165,177,225,.13);padding:12px 17px;min-height:46px}.attach-button,.send-button{border-radius:50%;width:44px;height:44px}.composer-hint{display:none}@keyframes msgIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}.msg img,.msg video{display:block;max-width:100%;max-height:340px;border-radius:12px;object-fit:contain;margin-bottom:6px}.msg small{display:block;opacity:.82;text-align:right;font-size:10px;margin-top:6px;line-height:1.2}.msg>div{white-space:pre-wrap;overflow-wrap:anywhere}.msg img,.msg video{width:auto;max-width:min(100%,320px);max-height:42vh;object-fit:cover}.chat-header{position:relative;flex:0 0 auto;padding-top:calc(10px + env(safe-area-inset-top));padding-bottom:12px;background:rgba(12,18,35,.88);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}.composer{flex:0 0 auto;padding-bottom:calc(9px + env(safe-area-inset-bottom));background:rgba(12,18,35,.96);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}.chat-screen{overflow:hidden;overscroll-behavior:none}
.composer{display:flex;align-items:center;gap:8px;padding:10px 0 6px}.composer input{flex:1;min-width:0}.attach-button{font-size:25px;cursor:pointer}.send-button{font-size:18px}.typing{padding:4px 8px;color:var(--accent2);font-size:12px}.composer-hint{font-size:10px;color:#7783a5;text-align:center;padding:4px 0 8px}
.modal{position:fixed;z-index:30;inset:0;display:grid;place-items:end center;padding-top:24px}.modal-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.68);backdrop-filter:blur(5px)}.modal-card{position:relative;width:min(560px,100%);max-height:min(88vh,760px);max-height:min(88svh,760px);overflow:auto;margin:0;border-radius:25px 25px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom));border-bottom:0}.modal-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}.modal-head h2{font-size:20px;margin:4px 0}.selected-users{color:var(--accent2);font-size:12px;line-height:1.7;margin:10px 0}.modal-results{max-height:34dvh;overflow:auto}
.upload-preview{padding:8px 2px;color:var(--accent2);font-size:12px;min-height:18px}.upload-progress{height:5px;background:#293253;border-radius:99px;overflow:hidden;margin-top:8px}.upload-progress>span{display:block;height:100%;width:0;background:linear-gradient(90deg,#8b7cff,#c0b8ff);transition:width .15s}
.toast{position:fixed;z-index:50;top:calc(14px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);max-width:calc(100% - 28px);background:#26345d;border:1px solid rgba(255,255,255,.12);padding:11px 17px;border-radius:99px;box-shadow:var(--shadow);font-size:13px;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}.toast.show{opacity:1}
/* Finition mobile inspirée d’iOS : surfaces translucides, contrôles stables et zones tactiles */
:root{--ios-glass:rgba(20,28,52,.82)}
input,select,.search-wrap,.conv,.user-row,.auth-card,.profile-card,.settings-card{border-radius:20px}
button,.btn,.nav-item,.icon-button,.send-button,.attach-button{touch-action:manipulation}
.conv,.user-row{min-height:72px}
.bottom-nav{padding-bottom:calc(9px + env(safe-area-inset-bottom));background:var(--ios-glass)}
.chat-screen{background:linear-gradient(180deg,#0d1428 0%,#090d1b 36%,#0b1020 100%)}
.chat-messages{scrollbar-width:thin;scrollbar-color:rgba(161,149,255,.28) transparent}
.msg{border-radius:22px 22px 22px 7px;background:linear-gradient(150deg,#263454,#1b2743)}
.msg.mine{border-radius:22px 22px 7px 22px;background:linear-gradient(145deg,#8b7cff,#6554ed)}
.modal-card{padding-top:calc(22px + env(safe-area-inset-top))}
@media(max-width:699px){.shell{padding-top:calc(18px + env(safe-area-inset-top))}.chat-screen{width:100%;padding-left:12px;padding-right:12px}.chat-header .icon-button{width:42px;height:42px}.chat-messages{padding-left:2px;padding-right:2px}.msg{max-width:86%}.composer{gap:7px}.composer input{font-size:16px}.bottom-nav{padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right))}}
@supports not (height: 100dvh){.chat-screen{height:100vh}.modal-card{max-height:88vh}}
@media(min-width:700px){.shell{padding-top:34px}.bottom-nav{bottom:14px;border:1px solid var(--line);border-radius:20px;padding:8px 12px;background:rgba(17,25,48,.94)}.chat-screen{height:min(100dvh,900px);border-left:1px solid var(--line);border-right:1px solid var(--line);padding-left:20px;padding-right:20px}.modal{place-items:center}.modal-card{border-radius:24px;border:1px solid var(--line);padding:24px}}
@media(max-width:360px){.shell{padding-left:13px;padding-right:13px}.bottom-nav{padding-left:10px;padding-right:10px}.nav-item{min-height:54px}.nav-item small{font-size:9px}.composer{gap:6px}.attach-button,.send-button{width:42px;height:42px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}

.chat-screen{position:fixed;inset:0;width:100%;max-width:560px;margin:0 auto;height:100dvh;display:flex;flex-direction:column;background:var(--bg);z-index:20}
.chat-messages{flex:1;overflow-y:auto;padding:16px 14px}
.chat-heading small{font-size:11px;color:var(--muted);display:block}
.typing{display:flex;gap:4px;align-items:center;padding:8px 18px;font-size:12px;color:var(--muted)}
.typing i{width:7px;height:7px;border-radius:50%;background:var(--accent2);animation:tblink 1.2s infinite}
.typing i:nth-child(2){animation-delay:.2s}.typing i:nth-child(3){animation-delay:.4s}
@keyframes tblink{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
.unread-badge,.conv-unread{background:#e8112d!important;color:#fff;font-weight:800;box-shadow:0 2px 8px rgba(232,17,45,.45)}
.msg small{display:block;text-align:right;font-size:10px;opacity:.75;margin-top:3px}
.msg small.read{color:#53bdeb;opacity:1;font-weight:700}
.msg audio{width:230px;max-width:100%}
.msg .expired{font-size:12px;opacity:.7;font-style:italic;padding:6px 2px}
#micButton.recording{background:#e8112d;color:#fff;animation:tblink 1s infinite}
.composer{gap:8px}
.notification-card{overflow:hidden}.notification-card p,.notification-card small{overflow-wrap:anywhere;word-break:break-word}#notificationStatus{display:block;margin-top:10px;line-height:1.45}
/* Beauté + visionneuse */
body{background:radial-gradient(900px 500px at 15% -10%,rgba(120,104,255,.35),transparent 60%),radial-gradient(800px 500px at 110% 10%,rgba(0,200,255,.18),transparent 55%),var(--bg)}
.auth-card,.profile-card,.settings-card{background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.02));backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.09);box-shadow:var(--shadow)}
.conv,.user-row{transition:transform .15s ease,background .15s ease}
.conv:active,.user-row:active{transform:scale(.98)}
.msg{border-radius:22px 22px 22px 8px;box-shadow:0 6px 18px rgba(0,0,0,.22)}
.msg.mine{border-radius:22px 22px 8px 22px;background:linear-gradient(145deg,#8a7bff,#5e4de6 60%,#4a38c9)}
.msg img,.msg video{border-radius:16px;cursor:pointer;max-width:100%;display:block}
.btn-primary,.send-button{background:linear-gradient(145deg,#8a7bff,#5e4de6);box-shadow:0 8px 22px rgba(94,77,230,.45);border:none}
.bottom-nav{backdrop-filter:blur(16px);background:rgba(13,18,38,.82);border-top:1px solid rgba(255,255,255,.08)}
#viewer{position:fixed;inset:0;background:rgba(4,6,16,.96);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:18px}
#viewer.hidden{display:none}
#viewer img,#viewer video{max-width:100%;max-height:78vh;border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.6)}
#viewer .viewer-actions{display:flex;gap:12px}
#viewer .viewer-actions a,#viewer .viewer-actions button{padding:12px 22px;border-radius:999px;font-weight:700;text-decoration:none;border:none;cursor:pointer;font-size:15px}
#viewerDownload{background:linear-gradient(145deg,#8a7bff,#5e4de6);color:#fff}
#viewerClose{background:rgba(255,255,255,.12);color:#fff}

.msg img{width:260px;max-width:70vw;aspect-ratio:4/3;object-fit:cover;background:#1a2342}
.msg video{width:280px;max-width:72vw;aspect-ratio:16/9;object-fit:cover;background:#000}
.avatar img,.conv-avatar img{width:100%;height:100%;object-fit:cover}
#chatMessages{scroll-behavior:auto}

html,body{height:100%;overflow:hidden;overscroll-behavior:none}
.shell{height:100dvh;min-height:100dvh}
#chatScreen{height:100dvh;display:flex;flex-direction:column}
#chatScreen.hidden{display:none}
.chat-header{flex:0 0 auto}
.composer{flex:0 0 auto}
.msg{flex:0 0 auto}
.media-wrap{position:relative;width:fit-content}
.media-wrap .play-badge{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:52px;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.7);pointer-events:none}

.panel{overflow-y:auto;max-height:calc(100dvh - 200px);padding-bottom:48px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#appScreen{overflow:hidden}

body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
input,textarea{-webkit-user-select:text;user-select:text}
</style>
  <script defer src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script>
  <script defer src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js"></script>
  <script defer src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"></script>
  <script defer src="https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"></script>
  <script>
// === COLLE ICI TA CONFIG FIREBASE (Project settings > Your apps > Web) ===
window.FIREBASE_CONFIG={apiKey:"AIzaSyAyEsMBWEsDYTSVNKF6nf7Uk3uq9jXIdtU",authDomain:"worldchat-72b4e.firebaseapp.com",databaseURL:"https://worldchat-72b4e-default-rtdb.europe-west1.firebasedatabase.app",projectId:"worldchat-72b4e",storageBucket:"worldchat-72b4e.firebasestorage.app",messagingSenderId:"905211596146",appId:"1:905211596146:web:efa7afd829fc3f182661eb",measurementId:"G-255H8RR5MX"};
window.CLOUDINARY={cloudName:"tdsinf8y",uploadPreset:"ml_default"};
// Firebase Console > Project settings > Cloud Messaging > Web Push certificates
window.FCM_VAPID_KEY="BPCSgrhPqE8lvIrKJ5usvV9Jj4C09L4B5LYaSSAvaDHWGYQVAzm2LJuw7e1u0wY9Xa7jJsA2Jt_gh97sgsXB_s4";
</script>
  <script>
window.uploadToCloudinary=(file,onProgress,options={})=>new Promise((resolve,reject)=>{
 if(!file)return reject(new Error("Aucun fichier sélectionné"));
 const allowed=options.allowed||["image/","video/"];
 if(!allowed.some(prefix=>file.type.startsWith(prefix)))return reject(new Error("Format non pris en charge"));
 const maxBytes=(options.maxMB||90)*1024*1024;
 if(file.size>maxBytes)return reject(new Error(`Fichier trop lourd : ${options.maxMB||90} Mo maximum pour cet envoi`));
 if(!window.CLOUDINARY?.cloudName||!window.CLOUDINARY?.uploadPreset)return reject(new Error("Configuration Cloudinary manquante"));
 const resourceType=(file.type.startsWith("video/")||file.type.startsWith("audio/"))?"video":"image";
 const endpoint=`https://api.cloudinary.com/v1_1/${encodeURIComponent(window.CLOUDINARY.cloudName)}/${resourceType}/upload`;
 const data=new FormData();
 data.append("file",file);
 data.append("upload_preset",window.CLOUDINARY.uploadPreset);
 const xhr=new XMLHttpRequest();
 xhr.open("POST",endpoint,true);
 xhr.timeout=15*60*1000;
 xhr.upload.onprogress=e=>{
   if(e.lengthComputable&&typeof onProgress==="function")onProgress(Math.round(e.loaded/e.total*100));
 };
 xhr.onload=()=>{
   let result={};
   try{result=JSON.parse(xhr.responseText||"{}")}catch{}
   if(xhr.status>=200&&xhr.status<300&&result.secure_url){
     resolve({url:result.secure_url,type:file.type.startsWith("audio/")?"audio":resourceType,bytes:file.size,format:result.format||""});
   }else{
     reject(new Error(result.error?.message||`Échec Cloudinary (HTTP ${xhr.status}). Vérifie le preset Unsigned et les limites de ton compte.`));
   }
 };
 xhr.onerror=()=>reject(new Error("Connexion interrompue pendant l'envoi vers Cloudinary"));
 xhr.ontimeout=()=>reject(new Error("L'envoi a dépassé le délai autorisé. Réessaie avec une connexion plus stable."));
 xhr.onabort=()=>reject(new Error("Envoi annulé"));
 xhr.send(data);
});
// Test de connexion Cloudinary (sans envoyer de fichier)
window.checkCloudinary=async()=>{try{const r=await fetch(`https://res.cloudinary.com/${window.CLOUDINARY.cloudName}/image/upload/sample.jpg`,{method:"HEAD"});return r.ok||r.status===404}catch{return false}};
</script>
  
</head>
<body>
  <div id="viewer" class="hidden"><div id="viewerMedia"></div><div class="viewer-actions"><a id="viewerDownload" href="#" download>⬇️ Télécharger</a><button id="viewerClose">✕ Fermer</button></div></div><div id="toast" class="toast" role="status" aria-live="polite"></div>

  <div id="splash" style="position:fixed;inset:0;background:#090d1b;z-index:9998;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px"><div style="width:92px;height:92px;border-radius:26px;background:linear-gradient(145deg,#8a7bff,#4a38c9);display:flex;align-items:center;justify-content:center;font-size:52px;font-weight:800;color:#fff">W</div><div style="color:#f7f8ff;font-weight:800;letter-spacing:2px">WRLDCHAT</div></div><main class="shell">
    <section id="authScreen" class="auth-screen hidden">
      <div class="brand-lockup">
        <div class="brand-mark">W</div>
        <div><div class="brand-name">WRLD<span>CHAT</span></div><div class="brand-subtitle">Reste proche du monde.</div></div>
      </div>
      <div class="auth-card">
        <div class="eyebrow">BIENVENUE</div>
        <h1 id="authTitle">Connecte-toi</h1>
        <p class="muted" id="authSubtitle">Retrouve tes conversations en un seul endroit.</p>
        <form id="authForm">
          <div id="nameField" class="field hidden">
            <label for="displayName">Nom affiché</label>
            <input id="displayName" type="text" maxlength="40" autocomplete="name" placeholder="Ton nom">
          </div>
          <div class="field">
            <label for="email">Adresse e-mail</label>
            <input id="email" type="email" autocomplete="email" required placeholder="nom@exemple.com">
          </div>
          <div class="field">
            <label for="password">Mot de passe</label>
            <input id="password" type="password" minlength="6" autocomplete="current-password" required placeholder="6 caractères minimum">
          </div>
          <button id="authSubmit" class="btn btn-primary btn-full" type="submit">Se connecter</button>
        </form>
        <button id="forgotPassword" class="text-button" type="button">Mot de passe oublié ?</button>
        <div class="auth-switch"><span id="switchText">Tu n'as pas de compte ?</span> <button id="switchAuth" class="text-button strong" type="button">Créer un compte</button></div>
      </div>
      <p class="legal-note">En continuant, tu acceptes d'utiliser WRLDCHAT de manière respectueuse.</p>
    </section>

    <section id="appScreen" class="app-screen hidden">
      <header class="topbar">
        <div class="brand-lockup compact">
          <div class="brand-mark small">W</div>
          <div><div class="brand-name">WRLD<span>CHAT</span></div><div class="online-label"><i></i> Messagerie</div></div>
        </div>
        <button id="profileButton" class="avatar avatar-button" aria-label="Ouvrir le profil"><span id="topAvatarText">W</span><img id="topAvatar" class="hidden" alt=""></button>
      </header>

      <section id="homePanel" class="panel">
        <div class="welcome-row">
          <div><div class="eyebrow">TON ESPACE</div><h1>Messages</h1><p class="muted">Tes conversations, au même endroit.</p></div>
          <button id="newChatButton" class="icon-button accent" aria-label="Nouvelle conversation">＋</button>
        </div>
        <div class="search-wrap"><span>⌕</span><input id="conversationSearch" type="search" placeholder="Rechercher une conversation"></div>
        <div class="section-heading"><span>RÉCENTS</span><span id="conversationCount" class="count-pill">0</span></div>
        <div id="conversationList" class="conversation-list">
          <div class="empty-state"><div class="empty-icon">✉</div><strong>Aucune conversation</strong><p>Commence une nouvelle discussion.</p></div>
        </div>
      </section>

      <section id="discoverPanel" class="panel hidden">
        <div class="page-heading"><div class="eyebrow">COMMUNAUTÉ</div><h1>Découvrir</h1><p class="muted">Trouve une personne par son nom d'utilisateur.</p></div>
        <div class="search-wrap"><span>⌕</span><input id="userSearch" type="search" placeholder="Ex. : alex"></div>
        <div id="userResults" class="user-results"><div class="empty-state compact-empty"><strong>Recherche un utilisateur</strong><p>Entre au moins 2 caractères.</p></div></div>
      </section>

      <section id="profilePanel" class="panel hidden">
        <div class="page-heading"><div class="eyebrow">TON COMPTE</div><h1>Profil</h1></div>
        <div class="profile-card">
          <button type="button" id="changeAvatarButton" class="profile-avatar-wrap" aria-label="Modifier la photo de profil"><div id="profileAvatarFallback" class="profile-avatar">W</div><img id="profileAvatarImage" class="profile-avatar hidden" alt="Photo de profil"></button><p class="small-muted">Appuie sur la photo pour la modifier.</p>
          <h2 id="profileName">Utilisateur</h2>
          <p id="profileUsername" class="muted">@utilisateur</p>
          <p id="profileEmail" class="small-muted"></p>
        </div>
        <form id="profileForm" class="settings-card">
          <div class="field"><label for="profileNameInput">Nom affiché</label><input id="profileNameInput" maxlength="40" required></div>
          <div class="field"><label for="profileUsernameInput">Nom d'utilisateur</label><input id="profileUsernameInput" maxlength="20" minlength="3" pattern="[a-zA-Z0-9_]+" required><small>3 à 20 caractères : lettres, chiffres et _</small></div>
          <div class="field"><label for="avatarFile">Photo de profil</label><input id="avatarFile" type="file" accept="image/*"></div>
          <button class="btn btn-primary btn-full" type="submit">Enregistrer le profil</button>
        </form>
        <div class="settings-card notification-card"><strong>Notifications</strong><p class="muted">Reçois une alerte lorsqu’un nouveau message arrive, même lorsque WRLDCHAT est en arrière-plan.</p><button id="enableNotifications" type="button" aria-label="Activer les notifications" style="width:64px;height:64px;border-radius:50%;border:0;font-size:30px;background:linear-gradient(145deg,#8a7bff,#4a38c9);color:#fff;box-shadow:0 10px 24px rgba(90,70,220,.45);display:flex;align-items:center;justify-content:center;margin:10px auto 4px">🔔</button><div style="text-align:center;font-size:12px" class="muted">Appuie sur la cloche pour activer</div><small id="notificationStatus" aria-live="polite">Notifications non configurées.</small></div>
        <button id="signOutButton" class="btn btn-outline btn-full signout">Se déconnecter</button>
      </section>

      <nav class="bottom-nav" aria-label="Navigation principale">
        <button type="button" class="nav-item active" data-panel="homePanel" aria-label="Messages"><span class="nav-icon-wrap"><span>🗨️</span><b id="unreadBadge" class="unread-badge hidden">0</b></span><small>Messages</small></button>
        <button type="button" class="nav-item" data-panel="discoverPanel" aria-label="Découvrir"><span>🔍</span><small>Découvrir</small></button>
        <button type="button" class="nav-item" data-panel="profilePanel" aria-label="Profil"><span class="nav-profile-avatar"><span id="navAvatarText">W</span><img id="navAvatarImage" class="hidden" alt=""></span><small>Profil</small></button>
      </nav>
    </section>
  </main>

  <section id="chatScreen" class="chat-screen hidden">
    <header class="chat-header">
      <button id="backToHome" class="icon-button" aria-label="Retour">‹</button>
      <div id="chatAvatar" class="avatar">W</div>
      <div class="chat-heading"><strong id="chatTitle">Conversation</strong><small id="chatSubtitle">WRLDCHAT</small></div>
      <button id="chatInfoButton" class="icon-button" aria-label="Informations">⋯</button>
    </header>
    <div id="typingIndicator" class="typing hidden"><i></i><i></i><i></i><span>en train d'ecrire</span></div>
    <div id="chatMessages" class="chat-messages">
      <div class="empty-state"><div class="empty-icon">✦</div><strong>Votre conversation commence ici</strong><p>Envoie un premier message.</p></div>
    </div>
    <div id="uploadPreview" class="upload-preview hidden"></div>
    <form id="messageForm" class="composer">
      <label class="attach-button" for="mediaFile" aria-label="Joindre une image ou vidéo">＋</label>
      <input id="mediaFile" type="file" accept="image/*,video/*" class="hidden">
      <input id="messageInput" type="text" maxlength="4000" autocomplete="off" placeholder="Écris un message…" aria-label="Message">
      <button id="micButton" class="icon-button" type="button" aria-label="Message vocal">🎤</button><button id="sendButton" class="send-button" type="submit" aria-label="Envoyer">➤</button>
    </form>
    <div class="composer-hint">Protège tes informations personnelles. Ne partage pas de données sensibles.</div>
  </section>

  <div id="newChatModal" class="modal hidden">
    <div class="modal-backdrop" data-close="newChatModal"></div>
    <div class="modal-card">
      <div class="modal-head"><div><div class="eyebrow">NOUVELLE DISCUSSION</div><h2>Créer une conversation</h2></div><button class="icon-button" data-close="newChatModal">×</button></div>
      <div class="field"><div style="display:flex;gap:10px"><button type="button" id="typeDirect" class="btn btn-primary" style="flex:1">💬 Discussion</button><button type="button" id="typeGroup" class="btn btn-outline" style="flex:1">👥 Nouveau groupe</button></div><select id="newChatType" class="hidden"><option value="direct">Discussion privée</option><option value="group">Groupe</option></select></div>
      <div id="groupNameField" class="field hidden"><label for="newGroupName">Nom du groupe</label><input id="newGroupName" maxlength="50" placeholder="Ex. : Amis"></div>
      <div class="field"><label for="newChatSearch">Chercher des utilisateurs</label><input id="newChatSearch" type="search" placeholder="Nom d'utilisateur"></div>
      <div id="newChatResults" class="user-results modal-results"></div>
      <div id="selectedUsers" class="selected-users"></div>
      <button id="createConversation" class="btn btn-primary btn-full" type="button" disabled>Créer la conversation</button>
    </div>
  </div>

  <div id="infoModal" class="modal hidden">
    <div class="modal-backdrop" data-close="infoModal"></div>
    <div class="modal-card">
      <div class="modal-head"><h2>À propos</h2><button class="icon-button" data-close="infoModal">×</button></div>
      <p class="muted">Les messages et médias de cette conversation sont liés aux comptes qui en sont membres.</p>
      <div id="groupMemberTools" class="hidden"><p id="groupMemberSummary" class="muted" aria-live="polite">Chargement des membres…</p><div class="field"><label for="groupMemberSearch">Ajouter des membres</label><input id="groupMemberSearch" type="search" placeholder="Nom d’utilisateur"></div><div id="groupMemberResults" class="user-results"></div><div id="groupSelectedUsers" class="selected-users"></div><button id="addGroupMembers" class="btn btn-primary btn-full" type="button" disabled>Ajouter au groupe</button></div>
      <button id="leaveConversation" class="btn btn-outline btn-full">Quitter / masquer la conversation</button>
    </div>
  </div>
<script>window.addEventListener('load',()=>{

const $=id=>document.getElementById(id);let me=null,myProfile=null,currentChat=null,unsubs=[],chatUnsubs=[],isSignup=false,selected=new Map(),pendingFile=null,typingTimer=null,lastOnlineText='WRLDCHAT';
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000)}
if(window.FIREBASE_CONFIG.apiKey.startsWith('COLLE')){toast("⚠️ Colle ta config Firebase dans js/config.js");}
else{firebase.initializeApp(window.FIREBASE_CONFIG)}
const auth=firebase.apps.length?firebase.auth():null,db=firebase.apps.length?firebase.firestore():null;
checkCloudinary().then(ok=>console.log("Cloudinary tdsinf8y:",ok?"connecté":"à vérifier (preset tikworld Unsigned ?)"));
$('switchAuth').onclick=()=>{isSignup=!isSignup;$('nameField').classList.toggle('hidden',!isSignup);$('authTitle').textContent=isSignup?"Créer un compte":"Connecte-toi";$('authSubmit').textContent=isSignup?"Créer mon compte":"Se connecter";$('switchText').textContent=isSignup?"Tu as déjà un compte ?":"Tu n'as pas de compte ?";$('switchAuth').textContent=isSignup?"Se connecter":"Créer un compte"};
$('forgotPassword').onclick=async()=>{if(!$('email').value)return toast("Entre ton email d'abord");try{await auth.sendPasswordResetEmail($('email').value);toast("Email de réinitialisation envoyé")}catch(err){toast(err.message)}};
async function claimUsername(uid,username,profile){await db.runTransaction(async tx=>{const uref=db.collection('usernames').doc(username);const usnap=await tx.get(uref);if(usnap.exists&&usnap.data().uid!==uid)throw new Error('Ce pseudo est deja pris');if(!usnap.exists)tx.set(uref,{uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()});if(profile)tx.set(db.collection('users').doc(uid),profile);});}
let presenceTimer=null,presenceRef=null;
function presenceText(u){if(!u)return'⚪ hors ligne';const t=u.lastSeen&&u.lastSeen.toDate?u.lastSeen.toDate().getTime():0;const diff=Date.now()-t;if(u.online&&t&&diff<75000)return'en ligne';if(!t)return'⚪ hors ligne';const min=Math.floor(diff/60000);if(min<1)return'vu a l instant';if(min<60)return'vu il y a '+min+' min';const h=Math.floor(min/60);if(h<24)return'vu il y a '+h+' h';const d=new Date(t);const hier=new Date();hier.setDate(hier.getDate()-1);if(d.toDateString()===hier.toDateString())return'vu hier a '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});return'vu le '+d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' a '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});}
function startPresence(ref){stopPresence();presenceRef=ref;const beat=()=>{if(document.visibilityState==='visible')ref.update({online:true,lastSeen:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{})};beat();presenceTimer=setInterval(beat,30000);document.addEventListener('visibilitychange',presenceVisibility);window.addEventListener('pagehide',presenceLeave);}
function presenceVisibility(){if(!presenceRef)return;presenceRef.update({online:document.visibilityState==='visible',lastSeen:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{});}
function presenceLeave(){if(presenceRef)presenceRef.update({online:false,lastSeen:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{});}
function stopPresence(){if(presenceTimer)clearInterval(presenceTimer);presenceTimer=null;document.removeEventListener('visibilitychange',presenceVisibility);window.removeEventListener('pagehide',presenceLeave);}
$('authForm').onsubmit=async e=>{e.preventDefault();const btn=$('authSubmit');btn.disabled=true;try{const email=$('email').value.trim().toLowerCase();
 if(isSignup){const name=$('displayName').value.trim();if(name.length<2)throw new Error('Entre ton nom (2 caracteres minimum)');const c=await auth.createUserWithEmailAndPassword(email,$('password').value);const base=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9_]/g,'').slice(0,15)||'utilisateur';const username=base+Math.floor(Math.random()*9000+1000);
 await claimUsername(c.user.uid,username,{name,username,photoURL:"",online:true,createdAt:firebase.firestore.FieldValue.serverTimestamp(),lastSeen:firebase.firestore.FieldValue.serverTimestamp()});}
 else await auth.signInWithEmailAndPassword(email,$('password').value);
}catch(err){toast(err.message)}finally{btn.disabled=false}};
auth&&auth.onAuthStateChanged(async u=>{me=u;const _sp=$('splash');if(_sp)_sp.remove();$('authScreen').classList.toggle('hidden',!!u);$('appScreen').classList.toggle('hidden',!u);
 unsubs.forEach(stop=>stop());unsubs=[];if(!u){stopPresence();presenceRef=null;chatUnsubs.forEach(stop=>stop());chatUnsubs=[];myProfile=null;currentChat=null;return}
 try{const ref=db.collection('users').doc(u.uid),snap=await ref.get();
 if(!snap.exists){const base=(u.email||'utilisateur').split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g,'').slice(0,15)||'utilisateur';const uname=base+'_'+u.uid.slice(0,5).toLowerCase();await claimUsername(u.uid,uname,{name:base,username:uname,photoURL:"",online:true,createdAt:firebase.firestore.FieldValue.serverTimestamp(),lastSeen:firebase.firestore.FieldValue.serverTimestamp()});}else{try{await claimUsername(u.uid,snap.data().username)}catch(e){const uname=(snap.data().username+'_'+u.uid.slice(0,5).toLowerCase()).slice(0,32);await claimUsername(u.uid,uname);await ref.update({username:uname});toast('Ton pseudo etait deja pris, nouveau pseudo : @'+uname)}}
 startPresence(ref);
 unsubs.push(ref.onSnapshot(s=>{myProfile=s.data();renderProfile()},err=>toast("Profil : "+err.message)));loadConversations();
 }catch(err){toast("Initialisation du compte : "+(err.message||"erreur inconnue"))}});
function setAvatarImage(img, url, fallback){
 if(!img)return;
 if(img.dataset.currentSrc===(url||'')){if(url&&img.naturalWidth){img.classList.remove('hidden');if(fallback)fallback.classList.add('hidden')}return}
 img.dataset.currentSrc=url||'';
 img.onerror=()=>{img.classList.add('hidden');if(fallback)fallback.classList.remove('hidden')};
 img.onload=()=>{img.classList.remove('hidden');if(fallback)fallback.classList.add('hidden')};
 if(url){img.src=url}else{img.removeAttribute('src');img.classList.add('hidden');if(fallback)fallback.classList.remove('hidden')}
}
function makeAvatar(name,photoURL){const wrap=document.createElement('span');wrap.className='avatar';const fallback=document.createElement('span');fallback.className='avatar-fallback';fallback.textContent=(String(name||'?').trim()[0]||'?').toUpperCase();wrap.appendChild(fallback);if(photoURL){const img=document.createElement('img');img.alt='';img.loading='lazy';img.onerror=()=>img.remove();img.src=photoURL;wrap.appendChild(img)}return wrap}
function renderProfile(){if(!myProfile)return;const safeName=String(myProfile.name||'Utilisateur');$('profileName').textContent=safeName;$('profileUsername').textContent='@'+myProfile.username;$('profileEmail').textContent=me?.email||'';if(document.activeElement!==$('profileNameInput'))$('profileNameInput').value=myProfile.name||'';if(document.activeElement!==$('profileUsernameInput'))$('profileUsernameInput').value=myProfile.username||'';$('topAvatarText').textContent=safeName[0].toUpperCase();$('profileAvatarFallback').textContent=safeName[0].toUpperCase();
 $('navAvatarText').textContent=safeName[0].toUpperCase();const hasPhoto=!!myProfile.photoURL;
 if(hasPhoto){$('topAvatarText').classList.add('hidden');$('navAvatarText').classList.add('hidden');setAvatarImage($('topAvatar'),myProfile.photoURL,$('topAvatarText'));setAvatarImage($('profileAvatarImage'),myProfile.photoURL,$('profileAvatarFallback'));setAvatarImage($('navAvatarImage'),myProfile.photoURL,$('navAvatarText'))}
 else{$('topAvatarText').classList.remove('hidden');$('navAvatarText').classList.remove('hidden');setAvatarImage($('topAvatar'),'', $('topAvatarText'));setAvatarImage($('profileAvatarImage'),'', $('profileAvatarFallback'));setAvatarImage($('navAvatarImage'),'', $('navAvatarText'))}}

// Notifications push (Firebase Cloud Messaging). Nécessite HTTPS, VAPID et service worker déployé.
let messaging=null,foregroundListenerRegistered=false;
async function enablePushNotifications(){
 if(!('Notification'in window)||!('serviceWorker'in navigator))throw new Error('Les notifications push ne sont pas prises en charge par ce navigateur.');
 if(!window.FCM_VAPID_KEY||window.FCM_VAPID_KEY==='COLLE_TA_CLE_VAPID_ICI')throw new Error('Ajoute la clé VAPID Firebase dans window.FCM_VAPID_KEY avant activation.');
 const permission=await Notification.requestPermission();if(permission!=='granted')throw new Error('Autorisation de notification refusée.');
 if(!await firebase.messaging.isSupported())throw new Error('Firebase Messaging n’est pas compatible avec ce navigateur.');
 const registration=await navigator.serviceWorker.register('./firebase-messaging-sw.js');messaging=messaging||firebase.messaging();
 const token=await messaging.getToken({vapidKey:window.FCM_VAPID_KEY,serviceWorkerRegistration:registration});
 if(!token)throw new Error('Firebase n’a pas fourni de jeton de notification.');
 await db.collection('users').doc(me.uid).collection('private').doc('push').set({token,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
 $('notificationStatus').textContent='Notifications activées sur cet appareil.';$('enableNotifications').textContent='🔔';
 if(!foregroundListenerRegistered){messaging.onMessage(payload=>{const title=payload.notification?.title||'Nouveau message';const body=payload.notification?.body||'Tu as reçu un nouveau message.';if(document.visibilityState==='visible')toast(title+' — '+body);});foregroundListenerRegistered=true;}
}
$('enableNotifications').onclick=async()=>{const b=$('enableNotifications');b.disabled=true;try{await enablePushNotifications();toast('Notifications configurées sur cet appareil.')}catch(err){$('notificationStatus').textContent=err.message;toast(err.message)}finally{b.disabled=false}};
// Service worker enregistre seulement a l'activation des notifications (evite un 404 si le fichier est absent).
document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));b.classList.add('active');['homePanel','discoverPanel','profilePanel'].forEach(p=>$(p).classList.toggle('hidden',p!==b.dataset.panel))});
$('profileButton').onclick=()=>document.querySelector('[data-panel="profilePanel"]').click();
$('changeAvatarButton').onclick=()=>$('avatarFile').click();
$('avatarFile').onchange=e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith('image/')){toast('Choisis une image.');e.target.value='';return}if(f.size>10*1024*1024){toast('Photo trop lourde : 10 Mo maximum.');e.target.value='';return}const preview=URL.createObjectURL(f);$('profileAvatarImage').onload=()=>URL.revokeObjectURL(preview);$('profileAvatarImage').src=preview;$('profileAvatarImage').classList.remove('hidden');$('profileAvatarFallback').classList.add('hidden')};
$('signOutButton').onclick=async()=>{stopPresence();try{if(me)await db.collection('users').doc(me.uid).update({online:false,lastSeen:firebase.firestore.FieldValue.serverTimestamp()})}catch{} await auth.signOut()};
$('profileForm').onsubmit=async e=>{e.preventDefault();const submit=$('profileForm').querySelector('button');const original=submit.textContent;submit.disabled=true;try{
 const name=$('profileNameInput').value.trim(),username=$('profileUsernameInput').value.trim().toLowerCase();
 if(!name||!/^[a-zA-Z0-9_]{3,20}$/.test(username))throw new Error("Vérifie le nom et le nom d'utilisateur (3 à 20 caractères : lettres, chiffres ou _)");
 let photoURL=myProfile.photoURL||"";const f=$('avatarFile').files[0];
 if(f){submit.textContent="Envoi de la photo : 0%";const uploaded=await uploadToCloudinary(f,p=>submit.textContent=`Envoi de la photo : ${p}%`,{allowed:["image/"],maxMB:10});photoURL=uploaded.url;}
 await db.runTransaction(async tx=>{const newRef=db.collection('usernames').doc(username);const newSnap=await tx.get(newRef);if(newSnap.exists&&newSnap.data().uid!==me.uid)throw new Error('Ce pseudo est deja pris');const oldRef=db.collection('usernames').doc(myProfile.username);const oldSnap=username!==myProfile.username?await tx.get(oldRef):null;if(!newSnap.exists)tx.set(newRef,{uid:me.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()});if(oldSnap&&oldSnap.exists&&oldSnap.data().uid===me.uid)tx.delete(oldRef);tx.update(db.collection('users').doc(me.uid),{name,username,photoURL});});
 $('avatarFile').value='';toast("Profil enregistré ✅");try{const convs=await db.collection('conversations').where('members','array-contains',me.uid).get();const b=db.batch();convs.forEach(d=>b.update(d.ref,{['memberNames.'+me.uid]:name,['memberPhotos.'+me.uid]:photoURL,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}));await b.commit()}catch(e){}
 }catch(err){toast(err.message||"Impossible d'enregistrer le profil")}finally{submit.disabled=false;submit.textContent=original}};
const searchTokens=new WeakMap();async function searchUsers(q,box,onPick){const token=(searchTokens.get(box)||0)+1;searchTokens.set(box,token);box.innerHTML='';q=q.trim().toLowerCase().replace(/^@/,'');if(q.length<2)return;await new Promise(r=>setTimeout(r,250));if(searchTokens.get(box)!==token)return;let s;try{s=await db.collection('users').where('username','>=',q).where('username','<=',q+'\uf8ff').limit(20).get()}catch(err){if(searchTokens.get(box)===token)toast('Recherche: '+err.message);return}if(searchTokens.get(box)!==token)return;
 if(s.empty)box.innerHTML='<div class="empty-state">Aucun utilisateur trouvé</div>';
 s.forEach(d=>{if(d.id===me.uid)return;const u=d.data();const b=document.createElement('button');b.className='user-row';const avatar=makeAvatar(u.name,u.photoURL);const details=document.createElement('span');const name=document.createElement('b');name.textContent=u.name||'Utilisateur';const meta=document.createElement('small');meta.textContent='@'+(u.username||'sans-nom')+' '+presenceText(u);details.append(name,document.createElement('br'),meta);b.append(avatar,details);b.onclick=()=>onPick(d.id,u);box.appendChild(b)})}
$('userSearch').oninput=e=>searchUsers(e.target.value,$('userResults'),(id,u)=>startDirect(id,u));
async function startDirect(id,u){const ids=[me.uid,id].sort();const cid=ids.join('_');openChat(cid,u.name||'Conversation',id);try{const ref=db.collection('conversations').doc(cid);const snap=await ref.get();if(!snap.exists)await ref.set({type:'direct',createdBy:me.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp(),members:ids,memberNames:{[me.uid]:myProfile.name,[id]:u.name},memberPhotos:{[me.uid]:myProfile.photoURL||'', [id]:u.photoURL||''},unreadCounts:{[me.uid]:0,[id]:0},lastMessage:'',updatedAt:firebase.firestore.FieldValue.serverTimestamp()})}catch(e){toast('Discussion : '+e.message)}}
let unreadTotal=0;function paintUnread(){const b=$('unreadBadge');b.textContent=unreadTotal>99?'99+':String(unreadTotal);b.classList.toggle('hidden',unreadTotal<=0)}
function loadConversations(){unreadTotal=0;unsubs.push(db.collection('conversations').where('members','array-contains',me.uid).onSnapshot(s=>{unreadTotal=0;const list=$('conversationList');list.innerHTML='';$('conversationCount').textContent=s.size;const docs=[...s.docs].sort((a,b)=>((b.data().updatedAt?.toMillis?.()||0)-(a.data().updatedAt?.toMillis?.()||0)));
 if(s.empty)list.innerHTML='<div class="empty-state"><strong>Aucune conversation</strong><p>Commence une nouvelle discussion.</p></div>';
 docs.forEach(d=>{const c=d.data();const other=(c.members||[]).find(x=>x!==me.uid);const unread=Number(c.unreadCounts?.[me.uid]||0);unreadTotal+=unread;const title=c.type==='group'?(c.name||'Groupe'):(c.memberNames?.[other]||'Conversation');const b=document.createElement('button');b.className='conv';const avatar=makeAvatar(title,c.type==='direct'?c.memberPhotos?.[other]:c.photoURL);const details=document.createElement('span');const name=document.createElement('b');name.textContent=title;const preview=document.createElement('small');preview.textContent=c.lastMessage||'';details.append(name,document.createElement('br'),preview);b.append(avatar,details);if(unread>0){const badge=document.createElement('b');badge.className='conv-unread';badge.textContent=unread>99?'99+':String(unread);b.appendChild(badge)}b.onclick=()=>openChat(d.id,title,c.type==='direct'?other:null);list.appendChild(b)});paintUnread()},e=>toast(e.message)))}
$('conversationSearch').oninput=e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('.conv').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?'':'none')};
function openChat(cid,title,otherId){window._chatSig='';try{const _now=Date.now();db.collection('conversations').doc(cid).collection('messages').where('createdAt','<',new Date(_now-21*24*3600*1000)).limit(50).get().then(sn=>{sn.forEach(d=>{const m=d.data();const age=m.createdAt&&m.createdAt.toDate?_now-m.createdAt.toDate().getTime():0;if(age>60*24*3600*1000)d.ref.delete().catch(()=>{});else if(m.mediaUrl&&m.mediaType==='audio'){fetch('/api/delete-media',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:m.mediaUrl,mediaType:m.mediaType})}).catch(()=>{});d.ref.update({mediaUrl:firebase.firestore.FieldValue.delete(),mediaType:firebase.firestore.FieldValue.delete(),text:m.text||'🎤 Vocal expiré (plus de 3 semaines)'}).catch(()=>{})}})}).catch(()=>{})}catch(e){}lastOnlineText=otherId?'WRLDCHAT':'Groupe';if(!otherId)db.collection('conversations').doc(cid).get().then(d=>{const p=d.data()?.participants||[];if(currentChat&&currentChat.cid===cid)$('chatSubtitle').textContent=p.length+' membres'}).catch(()=>{});$('chatSubtitle').textContent=lastOnlineText;currentChat={cid,title,otherId,type:otherId?'direct':'group'};db.collection('conversations').doc(cid).update({['unreadCounts.'+me.uid]:0}).catch(()=>{});$('appScreen').classList.add('hidden');$('chatScreen').classList.remove('hidden');$('chatTitle').textContent=title;$('chatAvatar').textContent=(title||'?')[0];$('chatAvatar').innerHTML='';const chatFallback=document.createElement('span');chatFallback.textContent=(title||'?')[0].toUpperCase();$('chatAvatar').appendChild(chatFallback);if(otherId){db.collection('users').doc(otherId).get().then(us=>{const photo=us.data()?.photoURL;if(photo){const im=document.createElement('img');im.alt='';im.src=photo;im.onerror=()=>im.remove();$('chatAvatar').innerHTML='';$('chatAvatar').appendChild(im)}}).catch(()=>{})}
 chatUnsubs.forEach(u=>u());chatUnsubs=[];
 if(otherId)chatUnsubs.push(db.collection('users').doc(otherId).onSnapshot(s=>{const u=s.data();lastOnlineText=presenceText(u);if($('typingIndicator').classList.contains('hidden'))$('chatSubtitle').textContent=lastOnlineText}));
 // indicateur en train d'écrire
 chatUnsubs.push(db.collection('conversations').doc(cid).collection('typing').onSnapshot(s=>{let typing=false;s.forEach(d=>{if(d.id!==me.uid&&d.data().typing)typing=true});$('typingIndicator').classList.toggle('hidden',!typing);$('chatSubtitle').textContent=typing?"en train d'écrire…":lastOnlineText}));
 chatUnsubs.push(db.collection('conversations').doc(cid).collection('messages').orderBy('createdAt').limitToLast(100).onSnapshot(async s=>{const sig=s.docs.map(d=>d.id+(d.data().readBy?Object.keys(d.data().readBy).length:0)).join('|');if(window._chatSig===sig&&$('chatMessages').children.length)return;window._chatSig=sig;const box=$('chatMessages');box.innerHTML='';
  for(const d of s.docs){const m=d.data();const div=document.createElement('div');div.className='msg'+(m.senderId===me.uid?' mine':'');
   if(typeof m.mediaUrl==='string'&&m.mediaUrl.startsWith('https://')){const age=m.createdAt&&m.createdAt.toDate?Date.now()-m.createdAt.toDate().getTime():0;const expire=age>14*24*3600*1000;if(expire){const ex=document.createElement('div');ex.className='expired';ex.textContent=(m.mediaType==='audio'?'🎤 Message vocal expire':'🎥 Video expiree')+' (plus de 2 semaines)';div.appendChild(ex)}else{const media=m.mediaType==='video'?document.createElement('video'):m.mediaType==='audio'?document.createElement('audio'):document.createElement('img');media.src=m.mediaType==='audio'?m.mediaUrl+(m.mediaUrl.includes('?')?'&':'?')+'t='+encodeURIComponent(m.mediaUrl.split('/').pop()):m.mediaType==='image'?m.mediaUrl.replace('/image/upload/','/image/upload/w_720,q_auto,f_auto/'):m.mediaUrl;if(m.mediaType==='audio'){media.controls=true;media.preload='metadata';media.onloadedmetadata=()=>{if(media.duration===Infinity){media.currentTime=100000;media.ontimeupdate=()=>{media.ontimeupdate=null;media.currentTime=0}}}}else media.alt='Media envoye';media.loading='lazy';media.addEventListener('error',()=>{media.remove();},{once:true});if(m.mediaType==='image'||m.mediaType==='video'){media.onclick=()=>openViewer(m.mediaUrl,m.mediaType);const wrap=document.createElement('div');wrap.className='media-wrap';wrap.onclick=()=>openViewer(m.mediaUrl,m.mediaType);wrap.appendChild(media);if(m.mediaType==='video'){const pb=document.createElement('div');pb.className='play-badge';pb.textContent='▶';wrap.appendChild(pb)}div.appendChild(wrap)}else div.appendChild(media)}}
    if(currentChat&&currentChat.type==='group'){const head=document.createElement('div');head.style.cssText='display:flex;align-items:center;gap:7px;margin-bottom:5px';const av=document.createElement('img');av.style.cssText='width:24px;height:24px;border-radius:50%;object-fit:cover;background:#5748dc;flex:0 0 auto';av.alt='';const sn=document.createElement('span');sn.style.cssText='font-size:13px;font-weight:800;color:#b3a8ff';sn.textContent=m.senderName||'…';head.appendChild(av);head.appendChild(sn);div.appendChild(head);window._userCache=window._userCache||{};
    const applyU=u=>{if(u){sn.textContent=u.name||m.senderName||'Membre';if(u.photoURL)av.src=u.photoURL}};
    if(_userCache[m.senderId])applyU(_userCache[m.senderId]);else db.collection('users').doc(m.senderId).get().then(us=>{const d=us.data()||{};_userCache[m.senderId]={name:d.name||d.username,photoURL:d.photoURL};applyU(_userCache[m.senderId])}).catch(()=>{})}
    const body=document.createElement('div');body.textContent=m.text||'';div.appendChild(body);const status=document.createElement('small');const heure=m.createdAt&&m.createdAt.toDate?m.createdAt.toDate().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'';const lu=m.readBy&&Object.keys(m.readBy).length>1;status.textContent=heure+(m.senderId===me.uid?(lu?' ✓✓':' ✓'):'');if(m.senderId===me.uid&&lu)status.className='read';div.appendChild(status);box.appendChild(div);
   if(m.senderId!==me.uid&&!m.readBy?.[me.uid])d.ref.update({['readBy.'+me.uid]:true});}
  db.collection('conversations').doc(cid).update({['unreadCounts.'+me.uid]:0}).catch(()=>{});if(box.scrollHeight-box.scrollTop-box.clientHeight<400)box.scrollTop=box.scrollHeight}))}
$('backToHome').onclick=()=>{$('chatScreen').classList.add('hidden');$('appScreen').classList.remove('hidden');chatUnsubs.forEach(u=>u());chatUnsubs=[];clearTimeout(typingTimer);if(currentChat&&me)db.collection('conversations').doc(currentChat.cid).collection('typing').doc(me.uid).set({typing:false,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{});currentChat=null};
$('messageInput').oninput=()=>{if(!currentChat||!me)return;const ref=db.collection('conversations').doc(currentChat.cid).collection('typing').doc(me.uid);ref.set({typing:true,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{});clearTimeout(typingTimer);typingTimer=setTimeout(()=>ref.set({typing:false,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{}),1500)};
$('mediaFile').onchange=e=>{pendingFile=e.target.files[0]||null;if(pendingFile&&(!pendingFile.type.startsWith('image/')&&!pendingFile.type.startsWith('video/'))){toast("Choisis une image ou une vidéo");pendingFile=null;e.target.value=''}if(pendingFile&&pendingFile.size>90*1024*1024){toast("Fichier trop lourd : 90 Mo maximum");pendingFile=null;e.target.value=''}$('uploadPreview').innerHTML='';if(pendingFile){const label=document.createElement('div');label.textContent=`📎 ${pendingFile.name} (${(pendingFile.size/1024/1024).toFixed(1)} Mo)`;const bar=document.createElement('div');bar.className='upload-progress';const fill=document.createElement('span');bar.appendChild(fill);$('uploadPreview').append(label,bar);$('uploadPreview').dataset.progress='0';} $('uploadPreview').classList.toggle('hidden',!pendingFile)};
$('messageForm').onsubmit=async e=>{e.preventDefault();const text=$('messageInput').value.trim(),file=pendingFile,chat=currentChat;if((!text&&!file)||!chat)return;
 $('sendButton').disabled=true;$('mediaFile').disabled=true;$('messageInput').disabled=true;
 try{
  let media={url:"",type:""};if(file){const bar=$('uploadPreview').querySelector('.upload-progress>span');const label=$('uploadPreview').querySelector('div');if(label)label.textContent=`Envoi vers Cloudinary : 0%`;media=await uploadToCloudinary(file,p=>{if(label)label.textContent=`Envoi vers Cloudinary : ${p}%`;if(bar)bar.style.width=p+'%'},{allowed:["image/","video/","audio/"],maxMB:90});}
  const conversationRef=db.collection('conversations').doc(chat.cid),messageRef=conversationRef.collection('messages').doc();
  const batch=db.batch();
  const msg={senderId:me.uid,senderName:(myProfile&&(myProfile.name||myProfile.username))||'Moi',readBy:{[me.uid]:true},createdAt:firebase.firestore.FieldValue.serverTimestamp()};if(text)msg.text=text;if(media.url){msg.mediaUrl=media.url;msg.mediaType=media.type;msg.mediaBytes=media.bytes||0}batch.set(messageRef,msg);
  const convSnap=await conversationRef.get();let members=convSnap.data()?.members||[];
  if(!convSnap.exists&&chat.otherId){members=[me.uid,chat.otherId].sort();await conversationRef.set({type:'direct',createdBy:me.uid,members,memberNames:{[me.uid]:(myProfile&&myProfile.name)||'Moi',[chat.otherId]:chat.title||'Conversation'},memberPhotos:{[me.uid]:(myProfile&&myProfile.photoURL)||'',[chat.otherId]:''},unreadCounts:{[me.uid]:0,[chat.otherId]:0},lastMessage:'',createdAt:firebase.firestore.FieldValue.serverTimestamp(),updatedAt:firebase.firestore.FieldValue.serverTimestamp()})}const convUpdate={lastMessage:text|| (media.type==='video'?'🎥 Vidéo':media.type==='audio'?'🎤 Message vocal':'📷 Photo'),updatedAt:firebase.firestore.FieldValue.serverTimestamp()};members.filter(uid=>uid!==me.uid).forEach(uid=>{convUpdate['unreadCounts.'+uid]=firebase.firestore.FieldValue.increment(1)});batch.set(conversationRef,convUpdate,{merge:true});
  await batch.commit();
  me.getIdToken().then(idToken=>fetch('/api/notify',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+idToken},body:JSON.stringify({conversationId:chat.cid,messageId:messageRef.id})})).catch(()=>{});
  $('messageInput').value='';pendingFile=null;$('mediaFile').value='';$('uploadPreview').innerHTML='';$('uploadPreview').classList.add('hidden');
 }catch(err){toast(err.message||"Le message n'a pas pu être envoyé")}finally{$('sendButton').disabled=false;$('mediaFile').disabled=false;$('messageInput').disabled=false}};
let recorder=null,recChunks=[],recStream=null;
$('micButton').onclick=async()=>{if(recorder&&recorder.state==='recording'){recorder.stop();return}
 if(!window.MediaRecorder||!navigator.mediaDevices){toast('Message vocal non pris en charge sur ce navigateur');return}
 try{recStream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Micro refuse : autorise le micro dans le navigateur');return}
 const mime=['audio/mp4','audio/aac','audio/webm;codecs=opus','audio/webm','audio/ogg'].find(m=>MediaRecorder.isTypeSupported(m))||'';
 recorder=new MediaRecorder(recStream,mime?{mimeType:mime}:undefined);recChunks=[];
 recorder.ondataavailable=e=>{if(e.data.size)recChunks.push(e.data)};
 recorder.onstop=()=>{recStream.getTracks().forEach(t=>t.stop());$('micButton').classList.remove('recording');$('micButton').textContent='🎤';
  const type=recorder.mimeType||'audio/webm';const ext=type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm';
  pendingFile=new File(recChunks,'vocal-'+Date.now()+'.'+ext,{type});$('messageForm').requestSubmit();};
 recorder.start(200);$('micButton').classList.add('recording');$('micButton').textContent='⏹';toast('Enregistrement... appuie encore pour envoyer');};
function setChatType(t){$('newChatType').value=t;$('groupNameField').classList.toggle('hidden',t!=='group');$('typeDirect').className='btn '+(t==='direct'?'btn-primary':'btn-outline');$('typeGroup').className='btn '+(t==='group'?'btn-primary':'btn-outline');$('typeDirect').style.flex='1';$('typeGroup').style.flex='1';$('createConversation').textContent=t==='group'?'Créer le groupe':'Créer la conversation';}
$('typeDirect').onclick=()=>setChatType('direct');$('typeGroup').onclick=()=>setChatType('group');
$('newChatButton').onclick=()=>{selected.clear();renderSelectedUsers();$('newChatResults').innerHTML='';$('newChatSearch').value='';$('createConversation').disabled=true;setChatType('direct');$('newGroupName').value='';$('groupNameField').classList.add('hidden');$('newChatModal').classList.remove('hidden')};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).classList.add('hidden'));
$('newChatType').onchange=e=>$('groupNameField').classList.toggle('hidden',e.target.value!=='group');
function renderSelectedUsers(){const box=$('selectedUsers');box.innerHTML='';for(const [id,u] of selected){const chip=document.createElement('span');chip.className='selected-chip';chip.textContent='@'+(u.username||u.name||'membre');const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Retirer '+(u.username||u.name));remove.onclick=()=>{selected.delete(id);renderSelectedUsers()};chip.appendChild(remove);box.appendChild(chip)}$('createConversation').disabled=selected.size===0;$('createConversation').textContent=selected.size?`Créer avec ${selected.size} membre${selected.size>1?'s':''}`:'Créer la conversation'}
$('newChatSearch').oninput=e=>searchUsers(e.target.value,$('newChatResults'),(id,u)=>{if(id===me.uid||selected.has(id))return;selected.set(id,u);renderSelectedUsers();$('newChatSearch').value='';$('newChatResults').innerHTML=''});
$('createConversation').onclick=async()=>{try{if(selected.size<1)throw new Error("Choisis au moins une personne");if(selected.size>99)throw new Error('Un groupe ne peut pas dépasser 100 membres, toi compris.');const ids=[me.uid,...selected.keys()];const type=$('newChatType').value;
 if(type==='direct'&&selected.size===1){const [id,u]=[...selected][0];$('newChatModal').classList.add('hidden');return await startDirect(id,u)}
 if(type==='direct')throw new Error("Une discussion privée doit avoir un seul destinataire");
 const groupName=$('newGroupName').value.trim()||'Groupe',memberNames={[me.uid]:myProfile.name};for(const [id,u] of selected)memberNames[id]=u.name;
 const ref=await db.collection('conversations').add({type:'group',name:groupName,createdBy:me.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp(),members:ids,memberNames,memberPhotos:Object.fromEntries([...selected].map(([uid,u])=>[uid,u.photoURL||'']).concat([[me.uid,myProfile.photoURL||'']])),unreadCounts:Object.fromEntries(ids.map(uid=>[uid,0])),updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
 $('newChatModal').classList.add('hidden');openChat(ref.id,groupName,null);
 }catch(err){toast(err.message||"Impossible de créer la conversation")}};
let pendingGroupMembers=new Map();
function renderPendingGroupMembers(){const box=$('groupSelectedUsers');box.innerHTML='';for(const [id,u] of pendingGroupMembers){const chip=document.createElement('span');chip.className='selected-chip';chip.textContent='@'+(u.username||u.name||'membre');const rm=document.createElement('button');rm.type='button';rm.textContent='×';rm.onclick=()=>{pendingGroupMembers.delete(id);renderPendingGroupMembers()};chip.appendChild(rm);box.appendChild(chip)}$('addGroupMembers').disabled=!pendingGroupMembers.size;$('addGroupMembers').textContent=pendingGroupMembers.size?`Ajouter ${pendingGroupMembers.size} membre${pendingGroupMembers.size>1?'s':''}`:'Ajouter au groupe'}
$('chatInfoButton').onclick=async()=>{const isGroup=currentChat?.type==='group';$('groupMemberTools').classList.toggle('hidden',!isGroup);pendingGroupMembers.clear();renderPendingGroupMembers();$('groupMemberSearch').value='';$('groupMemberResults').innerHTML='';$('infoModal').classList.remove('hidden');if(isGroup){$('groupMemberSummary').textContent='Chargement des membres…';try{const snap=await db.collection('conversations').doc(currentChat.cid).get(),data=snap.data()||{},members=data.members||[];const isCreator=data.createdBy===me.uid;$('groupMemberSummary').textContent=`${members.length} membre${members.length>1?'s':''} · ${isCreator?'Tu peux ajouter plusieurs personnes.':'Seul le créateur du groupe peut ajouter des membres.'}`;$('groupMemberSearch').disabled=!isCreator;$('addGroupMembers').classList.toggle('hidden',!isCreator)}catch(err){$('groupMemberSummary').textContent='Impossible de charger les informations du groupe.';toast(err.message)}}};
$('groupMemberSearch').oninput=e=>searchUsers(e.target.value,$('groupMemberResults'),(id,u)=>{if(id===me.uid||pendingGroupMembers.has(id))return;pendingGroupMembers.set(id,u);renderPendingGroupMembers();$('groupMemberSearch').value='';$('groupMemberResults').innerHTML=''});
$('addGroupMembers').onclick=async()=>{if(!currentChat||!pendingGroupMembers.size)return;const btn=$('addGroupMembers');btn.disabled=true;try{const ref=db.collection('conversations').doc(currentChat.cid),snap=await ref.get(),data=snap.data()||{};if(data.type!=='group'||data.createdBy!==me.uid)throw new Error('Seul le créateur du groupe peut ajouter des membres.');const existing=new Set(data.members||[]);const additions=[...pendingGroupMembers].filter(([id])=>!existing.has(id));if(!additions.length)throw new Error('Ces personnes sont déjà dans le groupe.');const members=[...existing,...additions.map(([id])=>id)];if(members.length>100)throw new Error('Un groupe ne peut pas dépasser 100 membres.');const memberNames={...(data.memberNames||{})},memberPhotos={...(data.memberPhotos||{})},unreadCounts={...(data.unreadCounts||{})};for(const [id,u] of additions){memberNames[id]=u.name||u.username||'Membre';memberPhotos[id]=u.photoURL||'';unreadCounts[id]=0}await ref.update({members,memberNames,memberPhotos,unreadCounts,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});toast(`${additions.length} membre(s) ajouté(s).`);$('groupMemberSummary').textContent=`${members.length} membres · Membres ajoutés avec succès.`;$('infoModal').classList.add('hidden')}catch(err){toast(err.message||'Impossible d’ajouter les membres')}finally{btn.disabled=false}};

$('leaveConversation').onclick=async()=>{if(!currentChat||!me)return;try{await db.collection('conversations').doc(currentChat.cid).update({members:firebase.firestore.FieldValue.arrayRemove(me.uid),updatedAt:firebase.firestore.FieldValue.serverTimestamp()});$('infoModal').classList.add('hidden');$('backToHome').click()}catch(err){toast(err.message||'Impossible de quitter')}};

});
function openViewer(url,type){const box=$('viewerMedia');box.innerHTML='';const el=document.createElement(type==='video'?'video':'img');el.src=type==='image'?url.replace('/image/upload/','/image/upload/w_1400,q_auto,f_auto/'):url;if(type==='video'){el.controls=true;el.autoplay=true;el.playsInline=true}box.appendChild(el);$('viewerDownload').href=url.replace('/upload/','/upload/fl_attachment/');$('viewer').classList.remove('hidden')}
$('viewerClose').onclick=()=>{$('viewer').classList.add('hidden');$('viewerMedia').innerHTML=''};
$('viewer').addEventListener('click',e=>{if(e.target.id==='viewer')$('viewerClose').click()});
</script>

<script>
(function(){function retour(){var v=document.getElementById('viewer');if(v&&!v.classList.contains('hidden')){document.getElementById('viewerClose').click();return true}
var c=document.getElementById('chatScreen');if(c&&!c.classList.contains('hidden')){document.getElementById('backToHome').click();return true}
var panels=['discoverPanel','profilePanel'];for(var i=0;i<panels.length;i++){var el=document.getElementById(panels[i]);if(el&&!el.classList.contains('hidden')){document.querySelector('[data-panel="homePanel"]').click();return true}}
return false}
if(window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App){Capacitor.Plugins.App.addListener('backButton',function(){if(!retour())Capacitor.Plugins.App.exitApp()})}})();
</script>
</body>
</html>
