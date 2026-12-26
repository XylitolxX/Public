// YouTube web (Surge Mac) ad removal: strip ad fields from youtubei JSON responses.
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  var obj;
  try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
  var dropKeys = {
    adPlacements: 1, playerAds: 1, adSlots: 1, adBreakHeartbeatParams: 1,
    adParams: 1, inStreamAdData: 1
  };
  var dropRenderers = {
    adSlotRenderer: 1, promotedSparklesWebRenderer: 1, displayAdRenderer: 1,
    inFeedAdLayoutRenderer: 1, bannerPromoRenderer: 1, searchPyvRenderer: 1,
    promotedVideoRenderer: 1, statementBannerRenderer: 1
  };
  function clean(node) {
    if (Array.isArray(node)) {
      var out = [];
      for (var i = 0; i < node.length; i++) {
        var item = node[i];
        if (item && typeof item === 'object') {
          var keys = Object.keys(item);
          if (keys.length === 1 && dropRenderers[keys[0]]) continue;
        }
        out.push(clean(item));
      }
      return out;
    }
    if (node && typeof node === 'object') {
      var res = {};
      for (var k in node) {
        if (dropKeys[k] || dropRenderers[k]) continue;
        res[k] = clean(node[k]);
      }
      return res;
    }
    return node;
  }
  $done({ body: JSON.stringify(clean(obj)) });
})();
