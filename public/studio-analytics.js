// Loaded once, after <body> opens. No remote code runs until a visitor opts in.
(() => {
  'use strict';
  const {domain, ga, clarity, accent, shop} = {"domain":"jtautobg.com","ga":"G-4ZX0MC6N1W","clarity":"zwqej5avm9","accent":"#e5f59d","shop":false};
  if (document.querySelector('[data-studio-analytics]')) return;
  const hostOK = location.protocol === 'https:' &&
    [domain, 'www.' + domain].includes(location.hostname);
  const privacySignal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const preview = !hostOK || new URLSearchParams(location.search).has('tcs_qa');
  const key = 'optional-analytics-v1-' + clarity;
  const readChoice = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const host = document.createElement('div');
  host.dataset.studioAnalytics = '';
  host.hidden = shop;
  document.body.prepend(host);
  document.addEventListener('DOMContentLoaded', () => {
    if (!shop && !host.hasAttribute('data-compact')) document.querySelector('a.skip')?.after(host);
    host.hidden = false;
  }, {once:true});
  const root = host.attachShadow({mode:'open'});
  const style = document.createElement('style');
  style.textContent = [
    ':host([hidden]){display:none}:host{display:block;position:relative;isolation:isolate;--accent:' + accent + '}',
    '*{box-sizing:border-box} [hidden]{display:none!important}',
    'section{font:normal 14px/1.45 system-ui,sans-serif;letter-spacing:normal;text-transform:none;background:' + (shop?'#211725':'#101713') + ';color:#faf9f4;padding:10px 18px;text-align:left;border-block:1px solid #ffffff30}',
    '.row,.choices{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}',
    '.copy{max-width:66ch} p{margin:0} a,summary{color:var(--accent);text-underline-offset:3px}',
    'button,summary{font:inherit;cursor:pointer} summary{padding:6px 0;text-decoration:underline;text-align:center}',
    'button{min-height:44px;border:1px solid var(--accent);color:var(--accent);background:transparent;border-radius:8px;font-weight:650;padding:7px 16px}',
    'button:hover{background:var(--accent);color:#121212} :focus-visible{outline:3px solid white;outline-offset:2px}',
    'details p{margin:8px auto;max-width:82ch} details{scroll-margin:120px 0 90px}',
    '@media(max-width:540px){section{font-size:13px;padding:10px 14px}.choices{width:100%;gap:8px}button{flex:1;max-width:160px}}'
  ].join('\n');
  // The fixed garage logo extends up to 33px below the navigation bar.
  if (!shop) style.textContent += '\n:host(:not([data-compact])) section{padding-top:48px}';
  root.append(style);
  const panel = document.createElement('section');
  panel.setAttribute('aria-label','Optional website analytics');
  panel.innerHTML = '<div class="row"><p class="copy">May we use Google Analytics and Microsoft Clarity cookies and session replays to improve this site?</p>' +
    '<div class="choices"><button type="button" data-allow>Allow</button><button type="button" data-decline>Decline</button></div></div>' +
    '<details><summary>Privacy &amp; analytics choices</summary>' +
    '<p role="status"></p><p>With your permission, Google Analytics measures visits, scrolling and link clicks. Microsoft Clarity records interactions such as clicks and scrolling to create heatmaps and session replays. ' +
    (shop ? 'We measure clicks to Palmstreet. Purchases take place on Palmstreet.' : 'We measure clicks to call or get directions. We do not record your calls.') +
    ' These features are optional. This browser remembers your choice on this site. You can change it here at any time.</p>' +
    '<p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a> · <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft privacy statement</a></p></details>';
  root.append(panel);
  const row = root.querySelector('.row');
  const controls = root.querySelector('.choices');
  const details = root.querySelector('details');
  const status = root.querySelector('[role="status"]');
  let running = false;
  let saved = readChoice();
  function positionAtEnd() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', positionAtEnd, {once:true});
    } else document.body.append(host);
  }
  function render() {
    const compact = privacySignal || saved === 'yes' || saved === 'no';
    host.toggleAttribute('data-compact', compact);
    row.hidden = compact;
    controls.hidden = privacySignal;
    if (compact) {
      details.append(controls);
      positionAtEnd();
    }
    status.textContent = privacySignal ? 'Analytics are off because of your browser privacy settings.' :
      preview ? 'Preview only. No analytics data is sent.' :
      saved === 'yes' ? 'Analytics allowed.' : 'Analytics off.';
  }
  function script(url) {
    const el = document.createElement('script');
    el.async = true;
    el.src = url;
    el.onerror = () => {status.textContent = 'Some analytics services are unavailable.';};
    document.head.append(el);
  }
  function sendAction(name, params = {}) {
    if (!running) return;
    window.gtag('event',name,{...params,send_to:ga});
    window.clarity('event',name);
  }
  function start() {
    if (preview || privacySignal || saved !== 'yes' || running) return;
    if (window.gtag || window.clarity || document.querySelector('script[src*="googletagmanager.com"],script[src*="clarity.ms/tag/"]')) {
      status.textContent = 'Another analytics installation was detected. These tags are paused.';
      return;
    }
    running = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.clarity = function () { (window.clarity.q ||= []).push(arguments); };
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    let referrer = '';
    try { referrer = new URL(document.referrer).origin; } catch { /* No usable referrer. */ }
    window.gtag('config',ga,{
      allow_google_signals:false,allow_ad_personalization_signals:false,
      page_location:location.origin + location.pathname, page_referrer:referrer
    });
    window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
    script('https://www.googletagmanager.com/gtag/js?id='+ga);
    script('https://www.clarity.ms/tag/'+clarity);
    document.addEventListener('click',event=>{
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      if (shop) {
        if (link.hostname !== 'palmstreet.app' && !link.hostname.endsWith('.palmstreet.app')) return;
        const placement = link.dataset.placement;
        const known = ['header','hero','gallery-all','gallery','photo-viewer','gallery-footer','show-card','follow-palmstreet','final'];
        sendAction('palmstreet_click',{placement:known.includes(placement)?placement:'other'});
      } else if (link.protocol === 'tel:') sendAction('call_click');
      else if (['www.google.com','maps.google.com'].includes(link.hostname) && link.pathname.startsWith('/maps')) sendAction('directions_click');
    },true);
  }
  function stop() {
    if (!running) return;
    running = false;
    window['ga-disable-'+ga] = true;
    window.gtag('consent','update',{analytics_storage:'denied'});
    window.clarity('consentv2',{analytics_Storage:'denied',ad_Storage:'denied'});
    for (const entry of document.cookie.split(';')) {
      const name = entry.split('=')[0].trim();
      if (!['_ga','_ga_'+ga.slice(2),'_clck','_clsk'].includes(name)) continue;
      for (const scope of ['', '; Domain='+domain,'; Domain='+location.hostname]) {
        document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax'+scope;
      }
    }
    location.reload();
  }
  function choose(choice) {
    try { localStorage.setItem(key,choice); }
    catch {
      status.textContent = 'Your browser could not save this preference. Analytics are off.';
      details.open = true;
      if (running) stop();
      return;
    }
    saved = choice;
    details.open = false;
    render();
    if (choice === 'yes') start(); else stop();
  }
  root.querySelector('[data-allow]').onclick = () => choose('yes');
  root.querySelector('[data-decline]').onclick = () => choose('no');
  window.addEventListener('storage',event=>{
    if (event.key !== key && event.key !== null) return;
    saved = readChoice();
    if (saved !== 'yes' && running) stop();
    else if (saved === 'yes') {render();start();}
    else location.reload();
  });
  window.addEventListener('pageshow',event=>{
    if (event.persisted && readChoice() !== saved) location.reload();
  });
  render();
  start();
})();
