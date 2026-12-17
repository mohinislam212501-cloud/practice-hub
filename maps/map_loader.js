/**
 * Central Map Universal Loader (/maps/map_loader.js)
 * Future-proof: Replace INTL_WORLD_BASE_MAP_V1_data.json anytime inside /maps/
 * without changing any other HTML file!
 */
window.loadCentralBaseMap = function (options) {
  const opts = options || {};
  const mapKey = opts.key || "INTL_WORLD_BASE_MAP_V1";
  const mountId = opts.mountId || "baseMapMount";
  const statusId = opts.statusId || "mapLoaderStatus";
  const jsonUrl = opts.jsonUrl || "../maps/INTL_WORLD_BASE_MAP_V1_data.json";
  const onReady = opts.onReady || function () {};
  const mountEl = document.getElementById(mountId);
  const statusEl = document.getElementById(statusId);
  const CACHE_KEY = "cached_central_map_v4_" + mapKey;

  let mounted = false;
  function mountPackage(pkgObj) {
    if (mounted || !pkgObj || !pkgObj.dom || !pkgObj.js) return false;
    mounted = true;
    if (pkgObj.css) {
      const st = document.createElement("style");
      st.textContent = pkgObj.css;
      document.head.appendChild(st);
    }
    if (mountEl) mountEl.innerHTML = pkgObj.dom;
    try {
      const runner = new Function(pkgObj.js);
      runner();
    } catch (err) {
      mounted = false;
      if (statusEl) statusEl.innerHTML = "⚠️ ম্যাপ ইঞ্জিন এরর: " + err.message;
      return false;
    }
    if (window.BaseMapEngine) onReady(window.BaseMapEngine);
    return true;
  }

  // Try local cache first for instant load
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.key === mapKey && parsed.dom && parsed.js) {
        mountPackage(parsed);
      }
    }
  } catch (e) {}

  // Fetch latest from /maps/ folder (so updates are picked up automatically!)
  fetch(jsonUrl + "?v=" + Date.now())
    .then(r => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(pkgObj => {
      if (pkgObj && pkgObj.key === mapKey && pkgObj.dom && pkgObj.js) {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(pkgObj)); } catch (e) {}
        if (!mounted) mountPackage(pkgObj);
      }
    })
    .catch(err => {
      if (!mounted && statusEl) {
        statusEl.innerHTML = "⚠️ সেন্ট্রাল ম্যাপ লোড করা যায়নি (" + jsonUrl + ")।";
      }
    });
};
