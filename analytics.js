(() => {
  const id = 'G-62N6SS21TC';
  const key = 'stepopen.web.analytics';
  const root = '/stepopen-web/';
  if (location.hostname !== 'rai-prs.github.io' || !location.pathname.startsWith(root)) return;
  const panel = document.createElement('section');
  panel.className = 'analytics-prompt';
  panel.setAttribute('aria-label', 'アクセス解析の設定');
  panel.innerHTML = '<strong>サイトの改善にご協力ください</strong><p>許可すると、Google アナリティクスがCookieを使って閲覧ページ、参照元、App Storeへの移動を計測します。歩数やロック設定は取得しません。選択はページ下部で変更できます。<a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener noreferrer">Googleのデータ利用</a></p><button type="button">許可しない</button><button type="button">許可する</button>';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'アクセス解析設定';
  document.querySelector('.site-footer div').append(settings);
  document.body.append(panel);
  let enabled = false;
  function start() {
    if (enabled) return;
    enabled = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', id, {
      send_page_view:true,
      cookie_domain:'none', cookie_path:root, cookie_prefix:'stepopen',
      allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:location.origin + location.pathname,
      page_referrer:document.referrer ? new URL(document.referrer).origin : ''
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click', e => {
      const link = e.target.closest('a');
      if (enabled && link?.hostname === 'apps.apple.com' && link.pathname.endsWith('/id6782597415')) {
        gtag('event', 'app_store_click', {placement:link.closest('header,section,article')?.classList[0] || 'other'});
      }
    });
  }
  const [no, yes] = panel.querySelectorAll('button');
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  panel.hidden = ['yes','no'].includes(choice);
  if (choice === 'yes') start();
  settings.onclick = () => { panel.hidden = false; no.focus(); };
  function choose(value) {
    try { localStorage.setItem(key, value); } catch {}
    panel.hidden = true;
    if (value === 'yes') return start();
    if (enabled) {
      enabled = false;
      window['ga-disable-' + id] = true;
      for (const entry of document.cookie.split(';')) {
        const name = entry.trim().split('=')[0];
        if (name.startsWith('stepopen_')) document.cookie = name + '=; Max-Age=0; Path=' + root;
      }
      location.reload();
    }
  }
  window.addEventListener('storage', event => {
    if ((event.key === key || event.key === null) && enabled && event.newValue !== 'yes') {
      window['ga-disable-' + id] = true;
      location.reload();
    }
  });
  no.onclick = () => choose('no');
  yes.onclick = () => choose('yes');
})();
