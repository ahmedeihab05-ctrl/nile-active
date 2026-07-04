// ==================================================================
// Nile Active — shared shell: injects topbar + footer + reveal-on-scroll
// Usage in every page: place these at the top of <body>
//   <div data-shell="topbar" data-page="impact" data-theme="dark"></div>
// and at the bottom, before </body>:
//   <div data-shell="footer" data-theme="dark"></div>
//   <script src="/assets/nile-shell.js"></script>
// ==================================================================

(function(){
  const LOGO_CREAM = "/img/logo_cream_on_transparent.png";
  const LOGO_GREEN = "/img/logo_green_on_transparent.png";

  const NAV_ITEMS = [
    {key:'about',      label:'About',     href:'/about.html'},
    {key:'schedule',   label:'Schedule',  href:'/schedule.html'},
    {key:'chapters',   label:'Chapters',  href:'/chapters.html'},
    {key:'campaigns',  label:'Campaigns', href:'/campaigns.html'},
    {key:'impact',     label:'Impact',    href:'/impact.html'},
    {key:'media',      label:'Media',     href:'/media.html'},
    {key:'store',      label:'Store',     href:'/store.html'}
  ];

  function topbar(page, theme){
    const dark = theme === 'dark';
    const logo = dark ? LOGO_CREAM : LOGO_GREEN;
    const links = NAV_ITEMS.map(n=>{
      const cls = n.key === page ? ' class="active"' : '';
      return `<a href="${n.href}"${cls} data-testid="nav-${n.key}">${n.label}</a>`;
    }).join('');
    return `
      <header class="topbar${dark?' on-dark':''}" data-testid="topbar">
        <a class="brand" href="/nile.html" data-testid="brand-home-link" aria-label="Nile Active home">
          <img src="${logo}" alt="Nile Active"/>
        </a>
        <nav class="nav" aria-label="Main navigation" data-testid="main-nav">${links}</nav>
        <div class="nav-actions">
          <a class="nb" href="/contact.html" data-testid="nav-donate-btn">Donate</a>
          <a class="nb primary" href="/join.html" data-testid="nav-join-btn">Join</a>
        </div>
      </header>`;
  }

  function footer(theme){
    const dark = theme === 'dark';
    return `
      <footer class="${dark?'on-dark':'light-foot'}" data-testid="site-footer">
        <div class="l">
          <a href="mailto:active@thenilefest.com" data-testid="footer-email">active@thenilefest.com</a>
          <a href="https://instagram.com/nile.active" data-testid="footer-instagram">@nile.active</a>
          <a href="https://linktr.ee/RUNFORSUDAN2026" data-testid="footer-linktree">linktr.ee/RUNFORSUDAN2026</a>
          <a href="/press.html" data-testid="footer-press">Press</a>
          <a href="/contact.html" data-testid="footer-contact">Contact</a>
        </div>
        <div class="r">
          <span class="ar">الحركة بركة</span>
          <span>Movement is blessing</span>
        </div>
      </footer>`;
  }

  document.querySelectorAll('[data-shell="topbar"]').forEach(el=>{
    const page  = el.dataset.page  || '';
    const theme = el.dataset.theme || 'light';
    el.outerHTML = topbar(page, theme);
  });
  document.querySelectorAll('[data-shell="footer"]').forEach(el=>{
    const theme = el.dataset.theme || 'light';
    el.outerHTML = footer(theme);
  });

  // reveal-on-scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // animated counters
  const easeOutCubic = t => 1 - Math.pow(1-t, 3);
  function animateCount(el){
    const target = parseFloat(el.dataset.count || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const dur = 1800;
    const start = performance.now();
    function tick(now){
      const p = Math.min(1, (now - start) / dur);
      const val = target * easeOutCubic(p);
      el.textContent = val.toLocaleString(undefined, {minimumFractionDigits:decimals, maximumFractionDigits:decimals});
      if(p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const cIO = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.querySelectorAll('[data-count]').forEach(animateCount);
        cIO.unobserve(e.target);
      }
    });
  },{threshold:0.35});
  document.querySelectorAll('[data-animate="counters"]').forEach(t=>cIO.observe(t));
})();
