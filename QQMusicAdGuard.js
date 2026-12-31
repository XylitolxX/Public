// QQMusic AdGuard - splash/advert/topbanner purification (self-written)
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  try {
    var obj = JSON.parse(body);
    var ADKEY = /(splash|advert|topbanner|banner_ad|ad_info|adlist|ad_list|popup_ad|float_ad)/i;
    function clean(o) {
      if (Array.isArray(o)) return o.filter(function (v) {
        return !(v && typeof v === 'object' && (v.ad_type !== undefined || v.is_ad === 1 || v.is_ad === true));
      }).map(clean);
      if (o && typeof o === 'object') {
        Object.keys(o).forEach(function (k) {
          if (ADKEY.test(k)) { o[k] = Array.isArray(o[k]) ? [] : (typeof o[k] === 'object' && o[k] !== null ? {} : 0); }
          else o[k] = clean(o[k]);
        });
      }
      return o;
    }
    // fcg_get_advert / topbanner: return empty advert payload
    if (/fcg_get_advert|topbanner/.test($request.url)) {
      $done({ body: JSON.stringify({ code: 0, data: {}, advert: [], topbanner: [] }) });
      return;
    }
    $done({ body: JSON.stringify(clean(obj)) });
  } catch (e) { $done({}); }
})();
