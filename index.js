// index.js
document.addEventListener('DOMContentLoaded', function(){
  var style = document.createElement('style');
  style.textContent = "\
  *{box-sizing:border-box;scroll-behavior:smooth}\
  html,body{height:100%;margin:0;padding:0}\
  body{display:flex;flex-direction:column;align-items:center;min-height:100vh;overflow-y:auto;background:linear-gradient(180deg,#f3a8f7 0%,#e27df5 100%);background-attachment:fixed;font-family:Georgia,'Times New Roman',Times,serif}\
  .page-title{margin:28px 0 18px 0;font-size:44px;color:#2b63d6;font-weight:700;letter-spacing:1px;text-transform:lowercase}\
  .projects-container{width:92%;max-width:1300px;display:grid;grid-template-columns:repeat(6,1fr);gap:26px;justify-items:center;align-items:start;padding-bottom:60px}\
  @media(max-width:1200px){.projects-container{grid-template-columns:repeat(4,1fr)}}\
  @media(max-width:880px){.projects-container{grid-template-columns:repeat(3,1fr)}}\
  @media(max-width:620px){.projects-container{grid-template-columns:repeat(2,1fr)}}\
  @media(max-width:360px){.projects-container{grid-template-columns:repeat(1,1fr)}}\
  .project-card{width:220px;height:120px;background:#fff;border-radius:8px;padding:18px 14px;box-shadow:0 10px 22px rgba(107,29,119,0.25);display:flex;flex-direction:column;justify-content:center;align-items:center;cursor:pointer;transition:transform .22s ease,box-shadow .22s ease}\
  .project-card:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 18px 32px rgba(107,29,119,0.32)}\
  .project-title{font-size:20px;font-weight:700;color:#6b12d1;margin-bottom:8px;text-transform:lowercase}\
  .project-owner{font-size:14px;color:#6b12d1;opacity:.95}\
  ::-webkit-scrollbar{width:10px}::-webkit-scrollbar-track{background:#f8d8ff;border-radius:10px}::-webkit-scrollbar-thumb{background:#b14ad9;border-radius:10px}::-webkit-scrollbar-thumb:hover{background:#8a2bb8}\
  ";
  document.head.appendChild(style);

  var root = document.getElementById('app-root');

  var title = document.createElement('h1');
  title.className = 'page-title';
  title.textContent = 'projects';
  root.appendChild(title);

  var container = document.createElement('div');
  container.className = 'projects-container';
  container.setAttribute('role','list');
  root.appendChild(container);

  var NUM = 18;
  for(var i=1;i<=NUM;i++){
    var card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('role','listitem');
    card.setAttribute('tabindex','0');
    card.dataset.index = i;

    var t = document.createElement('div');
    t.className = 'project-title';
    t.textContent = 'project ' + i;

    var o = document.createElement('div');
    o.className = 'project-owner';
    o.textContent = 'Mahmoud';

    if(i % 3 === 0){
      t.style.transform = 'translateY(-6px)';
    } else if(i % 3 === 1){
      t.style.transform = 'translateY(4px)';
    }

    card.appendChild(t);
    card.appendChild(o);
    container.appendChild(card);
  }
});