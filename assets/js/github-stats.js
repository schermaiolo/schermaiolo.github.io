/* Public GitHub REST API integration. No credentials or external libraries. */
(() => {
  'use strict';
  const TTL = 60 * 60 * 1000;
  const STALE_TTL = 24 * 60 * 60 * 1000;
  const prefix = 'github-stats:v1:';
  const number = new Intl.NumberFormat('en');
  const groups = new Map();

  function repository(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:' || url.host !== 'github.com' || url.username || url.password) return null;
      const parts = url.pathname.replace(/\/$/, '').split('/').slice(1);
      if (parts.length !== 2) return null;
      const [owner, name] = parts;
      const repo = name.replace(/\.git$/i, '');
      if (!/^[\w-]+$/.test(owner) || !/^[\w.-]+$/.test(repo) || repo === '.' || repo === '..') return null;
      return `${owner}/${repo}`.toLowerCase();
    } catch { return null; }
  }

  function readCache(key) {
    try {
      const entry = JSON.parse(localStorage.getItem(prefix + key));
      const age = Date.now() - entry.saved;
      return age >= 0 && age < STALE_TTL && entry.data && typeof entry.data === 'object' ? entry : null;
    } catch { return null; }
  }

  async function get(key, path, transform, allowMissing = false) {
    const cached = readCache(key);
    if (cached && Date.now() - cached.saved < TTL) return cached.data;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);
    try {
      const response = await fetch(`https://api.github.com/repos/${path}`, {
        headers: { Accept: 'application/vnd.github+json' },
        credentials: 'omit', signal: controller.signal,
      });
      let data;
      if (allowMissing && response.status === 404) data = {};
      else {
        if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
        data = transform(await response.json());
      }
      try { localStorage.setItem(prefix + key, JSON.stringify({ saved: Date.now(), data })); } catch { /* storage disabled */ }
      return data;
    } catch { return cached ? cached.data : {}; }
    finally { clearTimeout(timeout); }
  }

  const validCount = n => Number.isSafeInteger(n) && n >= 0;
  function repoData(data) {
    return { stars: data.stargazers_count, forks: data.forks_count };
  }
  function releaseData(data) {
    // Count only uploaded assets belonging to the latest published release.
    const assets = Array.isArray(data.assets) ? data.assets : [];
    const downloads = assets.length && assets.every(a => validCount(a.download_count))
      ? assets.reduce((sum, a) => sum + a.download_count, 0) : null;
    return { version: data.tag_name, downloads };
  }

  function metric(kind, icon, value, label) {
    const item = document.createElement('span');
    item.className = `github-stats-item github-stats-item--${kind}`;
    item.title = label;
    const symbol = document.createElement('span');
    symbol.className = 'github-stats-icon';
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = icon;
    item.append(symbol, document.createTextNode(value));
    // The visually hidden label also works inside linked project cards.
    const accessible = document.createElement('span');
    accessible.className = 'sr-only';
    accessible.textContent = ` ${label}`;
    item.append(accessible);
    return item;
  }

  function render(node, repo, release) {
    const items = [];
    if (validCount(repo.stars) && repo.stars > 0) items.push(metric('stars', '★', number.format(repo.stars), 'GitHub stars'));
    if (validCount(repo.forks) && repo.forks > 0) items.push(metric('forks', '⑂', number.format(repo.forks), 'GitHub forks'));
    if (typeof release.version === 'string' && release.version) items.push(metric('version', '◇', release.version, 'latest GitHub release'));
    if (validCount(release.downloads) && release.downloads > 0) items.push(metric('downloads', '↓', number.format(release.downloads), 'latest GitHub release asset downloads'));
    node.replaceChildren(...items);
    node.hidden = items.length === 0;
  }

  for (const node of document.querySelectorAll('[data-github-repo]')) {
    const key = repository(node.dataset.githubRepo);
    if (!key) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(node);
  }
  // Limit concurrent repository pairs; each unique repository is fetched once.
  const queue = [...groups];
  async function worker() {
    while (queue.length) {
      const [key, nodes] = queue.shift();
      const [repo, release] = await Promise.all([
        get(key + ':repo', key, repoData),
        get(key + ':release', key + '/releases/latest', releaseData, true),
      ]);
      for (const node of nodes) render(node, repo, release);
    }
  }
  for (let i = 0; i < Math.min(3, queue.length); i++) void worker();
})();
