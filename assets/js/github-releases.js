(function () {
  var els = document.querySelectorAll('[data-gh-repo]');
  if (!els.length) return;

  var byRepo = {};
  els.forEach(function (el) {
    var repo = el.getAttribute('data-gh-repo');
    if (!repo) return;
    if (!byRepo[repo]) byRepo[repo] = [];
    byRepo[repo].push(el);
  });

  function applyTag(repo, tag) {
    if (!tag) return;
    (byRepo[repo] || []).forEach(function (el) {
      var prefix = el.getAttribute('data-gh-prefix') || '';
      var suffix = el.getAttribute('data-gh-suffix') || '';
      el.textContent = prefix + tag + suffix;
    });
  }

  Object.keys(byRepo).forEach(function (repo) {
    var cacheKey = 'gh_rel_' + repo;
    try {
      var cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        applyTag(repo, cached);
        return;
      }
    } catch (e) {}

    fetch('https://api.github.com/repos/DevLabStudy/' + encodeURIComponent(repo) + '/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data || !data.tag_name) return;
        try {
          sessionStorage.setItem(cacheKey, data.tag_name);
        } catch (e) {}
        applyTag(repo, data.tag_name);
      })
      .catch(function () {});
  });
})();
