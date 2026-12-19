/* OriousQuake homepage — latest release data helpers (browser + Node tests) */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.OQReleaseCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var REPO = "OfkoloBai/OriousQuake";
  var REPO_URL_PREFIX = "https://github.com/" + REPO + "/";
  var VERSION_RE = /^\d+(?:\.\d+)+$/;
  var SHA256_RE = /^[0-9a-f]{64}$/;

  function cleanVersion(raw) {
    var v = raw == null ? "" : String(raw).trim();
    if (v.charAt(0) === "v" || v.charAt(0) === "V") v = v.slice(1);
    return VERSION_RE.test(v) ? v : "";
  }

  function compareVersions(a, b) {
    var x = String(a).split(".").map(function (part) { return parseInt(part, 10) || 0; });
    var y = String(b).split(".").map(function (part) { return parseInt(part, 10) || 0; });
    var len = Math.max(x.length, y.length);
    for (var i = 0; i < len; i++) {
      var d = (x[i] || 0) - (y[i] || 0);
      if (d !== 0) return d > 0 ? 1 : -1;
    }
    return 0;
  }

  function formatSize(bytes) {
    if (typeof bytes !== "number" || !isFinite(bytes) || bytes <= 0) return "—";
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  function isRepoUrl(url) {
    return typeof url === "string" && url.indexOf(REPO_URL_PREFIX) === 0;
  }

  function shaFromDigest(digest) {
    if (typeof digest !== "string") return "";
    var match = /^sha256:([0-9a-fA-F]{64})$/.exec(digest.trim());
    return match ? match[1].toLowerCase() : "";
  }

  function shaFromBody(body, assetName) {
    if (!body || !assetName) return "";
    var escaped = String(assetName).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var match = new RegExp(escaped + "[\\s\\uFF1A:]+([0-9a-fA-F]{64})").exec(String(body));
    return match ? match[1].toLowerCase() : "";
  }

  function pickAsset(assets, ext) {
    var matches = [];
    for (var i = 0; i < assets.length; i++) {
      var asset = assets[i];
      if (!asset || typeof asset.name !== "string") continue;
      if (asset.name.toLowerCase().slice(-ext.length) !== ext) continue;
      if (typeof asset.browser_download_url !== "string") continue;
      matches.push(asset);
    }
    for (var j = 0; j < matches.length; j++) {
      if (/release/i.test(matches[j].name)) return matches[j];
    }
    return matches[0] || null;
  }

  function normalizeAsset(raw, sha) {
    if (!raw || typeof raw !== "object") return null;
    var url = raw.url || raw.browser_download_url;
    if (!isRepoUrl(url)) return null;
    var name = typeof raw.name === "string" ? raw.name : "";
    var size = typeof raw.size === "number" && isFinite(raw.size) && raw.size > 0 ? raw.size : 0;
    var asset = { name: name, url: url, size: size };
    var hash = typeof sha === "string" ? sha.toLowerCase() : "";
    if (!SHA256_RE.test(hash) && typeof raw.sha256 === "string" && SHA256_RE.test(raw.sha256.toLowerCase())) {
      hash = raw.sha256.toLowerCase();
    }
    if (SHA256_RE.test(hash)) asset.sha256 = hash;
    return asset;
  }

  function finalize(input) {
    if (!input) return null;
    var version = cleanVersion(input.version);
    if (!version) return null;
    var htmlUrl = isRepoUrl(input.html_url)
      ? input.html_url
      : "https://github.com/" + REPO + "/releases/tag/v" + version;
    var apk = normalizeAsset(input.apk, input.apkSha || "");
    if (!apk) return null;
    apk.sha256 = apk.sha256 || "";
    var zip = normalizeAsset(input.zip, "");
    return {
      tag_name: typeof input.tag_name === "string" && input.tag_name ? input.tag_name : "v" + version,
      version: version,
      published_at: typeof input.published_at === "string" ? input.published_at : "",
      html_url: htmlUrl,
      apk: apk,
      zip: zip || null
    };
  }

  function extractFromApi(raw) {
    if (!raw || typeof raw !== "object" || raw.draft || raw.prerelease) return null;
    var version = cleanVersion(raw.tag_name);
    if (!version) return null;
    var assets = Array.isArray(raw.assets) ? raw.assets : [];
    var apk = pickAsset(assets, ".apk");
    if (!apk) return null;
    var zip = pickAsset(assets, ".zip");
    return finalize({
      version: version,
      tag_name: typeof raw.tag_name === "string" ? raw.tag_name.trim() : "v" + version,
      published_at: raw.published_at,
      html_url: raw.html_url,
      apkSha: shaFromDigest(apk.digest) || shaFromBody(raw.body, apk.name),
      apk: apk,
      zip: zip
    });
  }

  function extractFromSnapshot(raw) {
    if (!raw || typeof raw !== "object") return null;
    var version = cleanVersion(raw.version || raw.tag_name);
    if (!version) return null;
    return finalize({
      version: version,
      tag_name: raw.tag_name,
      published_at: raw.published_at,
      html_url: raw.html_url,
      apkSha: raw.apk && typeof raw.apk.sha256 === "string" ? raw.apk.sha256 : "",
      apk: raw.apk,
      zip: raw.zip
    });
  }

  return {
    cleanVersion: cleanVersion,
    compareVersions: compareVersions,
    formatSize: formatSize,
    extractFromApi: extractFromApi,
    extractFromSnapshot: extractFromSnapshot
  };
});
