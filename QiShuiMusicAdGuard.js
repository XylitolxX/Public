// QiShui Music: strip video entries from playback media list
(function () {
  var raw = typeof $response !== "undefined" ? $response.body : null;
  if (!raw) return $done({});
  var data;
  try { data = JSON.parse(raw); } catch (e) { return $done({}); }
  if (!data || !Array.isArray(data.media)) return $done({});
  var kept = data.media.filter(function (item) {
    return !(item && typeof item === "object" && item.type === "video");
  });
  if (kept.length === data.media.length) return $done({});
  data.media = kept;
  $done({ body: JSON.stringify(data) });
})();
