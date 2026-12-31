// QQZone AdGuard - 自写信息流广告净化
// 递归清除广告字段与广告卡片对象，保留正常动态
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  var text = body.trim();
  // JSONP 包裹处理
  var prefix = "", suffix = "";
  var m = text.match(/^([\w$.]+\()([\s\S]*)(\);?)$/);
  if (m && text[0] !== "{" && text[0] !== "[") { prefix = m[1]; text = m[2]; suffix = m[3]; }
  var data;
  try { data = JSON.parse(text); } catch (e) { $done({}); return; }

  var AD_KEYS = ["ads","ad_info","adinfo","ad_list","adlist","advertisement","advertisements","promoted","promotion","splash_ad","splash","banner_ad","feed_ad","commercial","marketing"];
  function isAdObj(o) {
    if (!o || typeof o !== "object" || Array.isArray(o)) return false;
    if (o.is_ad === 1 || o.is_ad === true || o.isAd === true) return true;
    if (o.ad_type !== undefined && o.ad_id) return true;
    if (o.type === "ad" || o.type === "advertisement" || o.card_type === "ad") return true;
    if (o.promoted === true) return true;
    return false;
  }
  function clean(node) {
    if (Array.isArray(node)) {
      var out = [];
      for (var i = 0; i < node.length; i++) {
        if (isAdObj(node[i])) continue;
        out.push(clean(node[i]));
      }
      return out;
    }
    if (node && typeof node === "object") {
      var o = {};
      for (var k in node) {
        var lk = k.toLowerCase();
        if (AD_KEYS.indexOf(lk) !== -1) { o[k] = Array.isArray(node[k]) ? [] : (typeof node[k] === "object" && node[k] !== null ? {} : node[k]); continue; }
        o[k] = clean(node[k]);
      }
      return o;
    }
    return node;
  }
  data = clean(data);
  $done({ body: prefix + JSON.stringify(data) + suffix });
})();
