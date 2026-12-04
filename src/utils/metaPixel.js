let initializedPixelId = null;

/**
 * Dynamically injects Facebook/Meta Pixel SDK and tracks initial PageView.
 */
export function initMetaPixel(pixelId) {
  const cleanId = String(pixelId || '').trim();
  if (!cleanId || !/^\d{8,22}$/.test(cleanId)) return;
  if (typeof window === 'undefined' || initializedPixelId === cleanId) return;

  if (!window.fbq) {
    /* eslint-disable */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
  }

  window.fbq('init', cleanId);
  window.fbq('track', 'PageView');
  initializedPixelId = cleanId;
}

/**
 * Safely fires standard Meta Pixel conversion events when Pixel is active.
 */
export function trackMetaEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function' || !initializedPixelId) {
    return;
  }
  window.fbq('track', eventName, params);
}
