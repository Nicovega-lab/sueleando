/* Cabecera y pie comunes de los programas de Aprende (páginas .html aparte).
   Se cargan justo después de <body>. Van aislados (shadow DOM) para que los estilos
   de cada programa no los cambien, ni al revés. Si cambia el menú o el pie de
   index.html, hay que cambiarlo también aquí. */
(() => {
  const HOME = './';
  const base = `
    *,*::before,*::after{box-sizing:border-box}
    :host{display:block;font:400 16px/1.6 Inter,system-ui,sans-serif;color:#183329}
    a{color:inherit;text-decoration:none}
    :focus-visible{outline:2px solid #138696;outline-offset:3px}
    .wrap{width:min(1360px,100% - 88px);margin:0 auto}
    .brand{display:inline-flex;align-items:center;gap:7px;font:800 1.67rem/1 "Bricolage Grotesque",Arial,sans-serif;letter-spacing:-.07em}
    .brand img{width:31px;height:31px}.dot{color:#ff6a3d}
    @media(max-width:1120px){.wrap{width:calc(100% - 52px)}}`;
  const brand = `<a class="brand" href="${HOME}#inicio" aria-label="Sueleando, inicio"><img src="icon.svg" alt="" width="31" height="31"><span>sueleando<span class="dot">.</span></span></a>`;

  const top = document.createElement('div');
  top.id = 'cabecera';
  top.attachShadow({mode:'open'}).innerHTML = `<style>${base}
    header{background:#f4f4eb;border-bottom:1px solid #d6dcd0}
    .in{display:flex;flex-wrap:wrap;align-items:center;gap:12px;min-height:64px}
    nav{order:2;margin-inline:auto;display:flex;align-items:center;gap:clamp(7px,1vw,15px)}
    nav a{font-size:.875rem;font-weight:700;line-height:1.25;white-space:nowrap;padding:10px 4px;color:#4b5c53}
    nav a:hover,nav a[aria-current]{color:#183329}
    nav a[aria-current]{box-shadow:0 2px #577b44}
    .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:42px;min-height:42px;padding:8px 10px;border:1px solid #d6dcd0;border-radius:5px;background:transparent;color:#183329;font:700 .875rem/1.2 Inter,system-ui,sans-serif;cursor:pointer}
    .btn:hover{border-color:#577b44}
    .btn svg{width:21px;height:21px}
    .find{order:4;padding:8px}.me{order:5}.menu{order:6;display:none}
    .me svg{display:none}
    .skip{position:absolute;left:-9999px;z-index:30;padding:10px 14px;background:#193e2f;color:#fff;font-size:.875rem;font-weight:700}
    .skip:focus{left:8px;top:8px}
    @media(min-width:800px) and (max-width:980px){.wrap{width:calc(100% - 30px)}.in{gap:7px;flex-wrap:nowrap}.brand{font-size:1.43rem}nav{gap:4px}nav a{padding-inline:3px}}
    @media(max-width:980px){.me svg{display:block}.me span{display:none}}
    @media(max-width:799px){
      .wrap{width:calc(100% - 24px)}.in{min-height:55px;gap:6px}
      .brand{font-size:1.43rem;margin-right:auto}.brand img{width:28px;height:28px}
      .btn{width:44px;min-width:44px;min-height:44px;padding:0}.menu{display:inline-flex;font-size:1.1rem}
      nav{display:none;order:7;flex-basis:100%;flex-direction:column;align-items:stretch;gap:0;padding-bottom:10px}
      nav.open{display:flex}nav a{display:flex;align-items:center;min-height:44px;padding:0 4px;border-top:1px solid #d6dcd0}
      nav a[aria-current]{box-shadow:none}
    }
    @media(max-width:350px){.brand{font-size:1.3rem;gap:5px}.brand img{width:26px;height:26px}}
    </style>
    <a class="skip" href="#">Saltar al contenido</a>
    <header><div class="wrap in">${brand}
      <a class="btn find" href="${HOME}#modelos" aria-label="Buscar zapatilla"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.9"/><path d="m15 15 5 5"/></svg></a>
      <a class="btn me" href="${HOME}#mi-espacio" aria-label="Mi espacio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>Mi espacio</span></a>
      <button class="btn menu" type="button" aria-label="Menú" aria-controls="nav" aria-expanded="false">☰</button>
      <nav id="nav" aria-label="Principal"><a href="${HOME}#inicio">Inicio</a><a href="${HOME}#novedades">Novedades</a><a href="${HOME}#calendario">Calendario</a><a href="${HOME}#modelos">Modelos</a><a href="${HOME}#aprende" aria-current="true">Aprende de Running</a><a href="${HOME}#comunidad">Comunidad</a></nav>
    </div></header>`;
  document.currentScript.before(top);

  const $ = s => top.shadowRoot.querySelector(s);
  const menu = $('.menu'), nav = $('nav');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  top.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  $('.skip').addEventListener('click', e => {
    e.preventDefault();
    const h1 = document.querySelector('h1');
    h1.tabIndex = -1; h1.style.outline = 'none'; h1.focus(); h1.scrollIntoView();
  });

  document.addEventListener('DOMContentLoaded', () => {
    const foot = document.createElement('div');
    foot.id = 'pie';
    foot.attachShadow({mode:'open'}).innerHTML = `<style>${base}
      footer{background:#e8eee1;border-top:1px solid #d6dcd0;padding:22px 0;margin-top:32px}
      .in{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px 32px}
      p{margin:8px 0 0;font-size:.875rem;color:#4b5c53}
      .links{display:flex;flex-wrap:wrap;gap:0 18px;font-size:.875rem;font-weight:600}
      .links a{padding:8px 0}.links a:hover{text-decoration:underline}
      @media(max-width:799px){.wrap{width:calc(100% - 24px)}.links a{padding:11px 0}}
      </style>
      <footer><div class="wrap in"><div>${brand}<p>Zapatillas de running, explicadas para quien las usa.</p></div>
      <div class="links"><a href="${HOME}#espumas/metodo">Metodología</a><a href="${HOME}#legal/aviso-salud">Aviso de salud</a><a href="${HOME}#legal/afiliados">Cómo nos financiamos</a><a href="${HOME}#legal/normas">Normas de la Comunidad</a><a href="${HOME}#legal/privacidad">Privacidad</a></div></div></footer>`;
    document.body.append(foot);
  });
})();
