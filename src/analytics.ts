// Public PostHog project settings. Empty values keep analytics disabled.
(() => {
  const projectToken = 'phc_ut6W4zDZHmmvRP82r98omWTSuQewGh9uxgwm7KnRkuR7';
  const ingestHost = 'https://us.i.posthog.com';
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!projectToken || !ingestHost || !canonical || new URL(canonical.href).origin !== location.origin || window.self !== window.top) return;
  if (document.documentElement.dataset.redirecting) return;

  const language = document.documentElement.lang;
  const path = location.pathname.replace(/\/index\.html$/, '/').replace(/^\/en(?=\/|$)/, '').replace(/\/$/, '');
  const skill = path.match(/^\/skills\/([a-z0-9-]+)$/);
  const page = {
    language,
    page_path: location.pathname,
    $pathname: location.pathname,
    $current_url: location.origin + location.pathname,
    ...(skill && { skill_slug: skill[1] }),
  };

  const visitorKey = 'skill.analytics.visitor';
  let visitorId: string;
  try {
    visitorId = localStorage.getItem(visitorKey) || crypto.randomUUID();
    localStorage.setItem(visitorKey, visitorId);
  } catch {
    visitorId = crypto.randomUUID();
  }

  function capture(event: string, properties: Record<string, unknown> = {}) {
    const payload = {
      api_key: projectToken,
      event,
      distinct_id: visitorId,
      properties: { ...page, $process_person_profile: false, ...properties },
    };
    fetch(new URL('/i/v0/e/', ingestHost), {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
    }).catch(() => {});
  }

  capture('$pageview');
  if (!path) capture('homepage_viewed');
  if (skill) capture('skill_viewed', { skill_slug: skill[1] });

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const download = event.target.closest<HTMLAnchorElement>('a[download][data-skill]');
    if (download) {
      capture('skill_downloaded', { skill_slug: download.dataset.skill });
      return;
    }
    if (event.target.closest('.github-link, .footer-links a[href*="github.com"]')) capture('github_clicked');
  });

  window.addEventListener('skill:copy', event => {
    const detail = (event as CustomEvent<{ kind?: string }>).detail;
    capture('command_copied', { copy_source: detail?.kind ?? 'page' });
  });
})();
