// Navidad 2026. A self-contained, in-flow decoration. No tracking or remote assets.
(() => {
  const script = document.currentScript;
  const theme = script?.dataset.fiestas || 'grafito';
  const zone = script?.dataset.zona === 'ar' ? '-03:00' : '+01:00';
  const start = Date.parse('2026-12-01T00:00:00' + zone);
  const end = Date.parse('2027-01-07T00:00:00' + zone);
  if (Date.now() < start || Date.now() >= end || document.getElementById('fiestas-2026')) return;

  const band = document.createElement('div');
  band.id = 'fiestas-2026';
  band.setAttribute('role','presentation');
  const root = band.attachShadow({mode:'open'});
  const twig = (x,y,a,s) => '<use href="#sprig" transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')"/>';
  const tree = [
    [0,5,11,1.3],[6,9,38,1.2],[32,9,16,1.4],[45,6,36,1.1],
    [59,5,2,1.25],[76,6,21,1.15],[88,3,7,1],[106,0,15,.9]
  ].map(v=>twig(...v)).join('');
  const needles = Array.from({length:11},(_,i)=>{
    const x=i*3, h=10-i*.65;
    return 'M'+x+' 0q5 -2 10 -'+h+'M'+(x+1)+' 0q5 3 10 '+h;
  }).join('');
  const glow = (x,y,r) => '<circle fill="url(#glow)" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const garland = '<g id="bough">'+tree+
    '<g fill="url(#berry)"><circle cx="23" cy="12" r="4.3"/><circle cx="30" cy="15" r="3.7"/><circle cx="24" cy="20" r="3.2"/><circle cx="98" cy="11" r="3.7"/><circle cx="104" cy="14" r="3"/><circle cx="102" cy="8" r="2.8"/></g>'+
    '<path d="M66 0v15M53 0v22M121 0v17" stroke="#f4d18c" stroke-width=".8"/>'+
    '<circle cx="53" cy="26" r="6.8" fill="url(#gold)"/><circle cx="121" cy="21" r="5.6" fill="url(#gold)"/>'+
    '<path d="M64 13h5v5h-5z" fill="#edc16f"/><circle cx="66.5" cy="26" r="10.6" fill="url(#berry)"/>'+
    '<path d="M56 25q10 8 21 0m-20 4q10 7 19 0" fill="none" stroke="#ffda91" stroke-width=".9"/>'+
    glow(12,21,10)+glow(41,9,8)+glow(83,15,12)+glow(112,6,9)+glow(142,9,6)+
    '<path d="M155 12l1.5 6 5.5 2-5.5 1.5-1.5 6-1.5-6-5.5-1.5 5.5-2z" fill="#ffdd9b"/></g>';
  root.innerHTML = `
    <style>
      :host{display:block;position:relative;pointer-events:none;overflow:hidden;isolation:isolate;flex:none;width:100%;margin:0;padding:0}
      .ribbon{--paper:#20201f;position:relative;display:flex;align-items:center;justify-content:center;gap:14px;min-height:42px;padding:0 6px;overflow:hidden;box-sizing:border-box;color:#fff4d8;background:radial-gradient(ellipse at 50% 160%,#ffce821f,transparent 70%),var(--paper);box-shadow:inset 0 -1px #e5bf7666}
      .pino{--paper:#163b30}.vino{--paper:#692638}.terra{--paper:#71261d}.noche{--paper:#0e1e34}.cacao{--paper:#402e24}
      svg{position:absolute;width:175px;height:44px;left:0;top:0}
      svg:last-child{left:auto;right:0;transform:scaleX(-1)}
      span{font:italic 500 21px/1.2 Georgia,'Times New Roman',serif;letter-spacing:.025em;white-space:nowrap;position:relative}
      i{display:flex;align-items:center;gap:12px;width:clamp(28px,calc(50vw - 280px),210px);color:#ffd988;font:normal 16px/1 Georgia,serif}
      i:before{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,#e9bd73)}
      i:last-of-type{transform:scaleX(-1)}
      @media(max-width:610px){svg{left:-36px}svg:last-child{right:-36px} .ribbon{gap:7px;min-height:38px}span{font-size:19px}i{width:auto;gap:0}}
      @media(max-width:480px){svg{left:-15px;width:calc(50% - 80px);height:auto;min-width:88px}svg:last-child{right:-15px}i{font-size:13px}.ribbon{min-height:35px}}
      @media(max-width:340px){span{font-size:17px}i{display:none}}
      @media(prefers-reduced-motion:no-preference){i{animation:light 1.8s ease-in-out 2} @keyframes light{50%{text-shadow:0 0 9px #ffcf6a;color:white}}}
      @container(max-width:580px){svg{width:calc(50% - 88px);height:auto;left:0}svg:last-child{right:0}i{width:auto;gap:0}span{font-size:18px}.ribbon{gap:7px;min-height:36px}}
      @container(max-width:350px){svg{width:calc(50% - 72px);min-width:0;left:-9px}svg:last-child{right:-9px}i{display:none}span{font-size:17px}}
      @media(max-width:480px){:host{margin-top:110px!important}}
      @media print{ :host{display:none} }
    </style>
    <div class="ribbon">
      <svg viewBox="0 0 175 44" aria-hidden="true">
        <defs>
          <linearGradient id="pine" x1="0" x2=".15" y1="0" y2="1"><stop stop-color="#aac187"/><stop offset=".46" stop-color="#397656"/><stop offset="1" stop-color="#89aa73"/></linearGradient>
          <radialGradient id="berry" cx=".28" cy=".2" r=".8"><stop stop-color="#ffae83"/><stop offset=".26" stop-color="#ea4b36"/><stop offset="1" stop-color="#850e21"/></radialGradient>
          <radialGradient id="gold" cx=".32" cy=".24" r=".8"><stop stop-color="#fffad1"/><stop offset=".48" stop-color="#ecc069"/><stop offset=".9" stop-color="#995323"/><stop offset="1" stop-color="#fedb85"/></radialGradient>
          <radialGradient id="glow"><stop stop-color="white"/><stop offset=".17" stop-color="#fff3ac"/><stop offset=".24" stop-color="#ffc54d" stop-opacity=".65"/><stop offset="1" stop-color="#ffc54d" stop-opacity="0"/></radialGradient>
          <g id="sprig" fill="none" stroke-linecap="round"><path d="M0 0h38" stroke="#b09a57"/><path d="${needles}" stroke="url(#pine)" stroke-width="1.25"/></g>
          ${garland}
        </defs><use href="#bough"/>
      </svg>
      <i aria-hidden="true">✦</i><span></span><i aria-hidden="true">✦</i>
      <svg viewBox="0 0 175 44" aria-hidden="true"><use href="#bough"/></svg>
    </div>`;
  if (['pino','vino','terra','noche','cacao'].includes(theme)) root.querySelector('.ribbon').classList.add(theme);
  const dates = ['2026-12-26','2027-01-01','2027-01-05','2027-01-07'].map(day=>Date.parse(day+'T00:00:00'+zone));
  const greetings = {
    es:['¡Feliz Navidad!','¡Felices fiestas!','¡Feliz 2027!','¡Felices Reyes!'],
    it:['Buon Natale!','Buone feste!','Buon 2027!','Buona Epifania!'],
    en:['Merry Christmas!','Happy holidays!','Happy 2027!','Happy holidays!'],
    fr:['Joyeux Noël !','Joyeuses fêtes !','Bonne année !','Bonne année !'],
    pt:['Feliz Natal!','Boas festas!','Feliz 2027!','Feliz Ano Novo!'],
    de:['Frohe Weihnachten!','Frohes Fest!','Frohes Neues!','Frohes Neues!']
  };
  let timer;
  function refresh(){
    clearTimeout(timer);
    const now=Date.now();
    const phase=dates.findIndex(d=>d>now);
    if(phase<0 || now<start){
      band.remove();
      window.removeEventListener('pageshow',refresh);
      return;
    }
    const lang = document.documentElement.lang.slice(0,2).toLowerCase();
    root.querySelector('span').textContent=(greetings[lang] || greetings.es)[phase];
    timer=setTimeout(refresh,Math.min(dates[phase]-now,86400000));
  }
  window.addEventListener('pageshow',refresh);
  refresh();
  const hero=document.querySelector('#inicio .hero-content');
  if(hero){
    band.style.cssText='max-width:640px;margin:16px 0 18px;border-radius:8px;container-type:inline-size';
    hero.prepend(band);
  }else document.body.prepend(band);
})();
