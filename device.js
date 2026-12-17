// device.js: tells the page which kind of device it is on (phone, tablet or computer)
// and how it is held, so the layout and the 3D quality adapt by themselves.
// Sets data-device, data-orient and data-touch on <html>, and window.__dev.
(function () {
  var root = document.documentElement;
  function mq(q) { return !!(window.matchMedia && window.matchMedia(q).matches); }
  function detect() {
    var ua = navigator.userAgent || '';
    var tp = navigator.maxTouchPoints || 0;
    var ipadOS = /Macintosh/.test(ua) && tp > 1;            // iPad that reports itself as a Mac
    var touch = mq('(pointer:coarse)') || mq('(any-pointer:coarse)') || tp > 0;
    var shortSide = Math.min(screen.width || innerWidth, screen.height || innerHeight);
    var dev;
    if (/iPad|Tablet|PlayBook|Silk|Kindle/i.test(ua) || ipadOS || (/Android/i.test(ua) && !/Mobile/i.test(ua))) dev = 'tablet';
    else if (/iPhone|iPod|Windows Phone|Mobile/i.test(ua)) dev = 'phone';
    else if (touch && !mq('(pointer:fine)')) dev = shortSide < 600 ? 'phone' : 'tablet';
    else dev = 'desktop';
    if (dev === 'tablet' && shortSide < 520) dev = 'phone';   // small "tablets" behave like phones
    var orient = innerWidth > innerHeight ? 'landscape' : 'portrait';
    if (root.getAttribute('data-device') !== dev) root.setAttribute('data-device', dev);
    if (root.getAttribute('data-orient') !== orient) root.setAttribute('data-orient', orient);
    root.setAttribute('data-touch', dev !== 'desktop' || mq('(pointer:coarse)') ? '1' : '0');
    window.__dev = dev;
  }
  detect();
  addEventListener('resize', detect);
  addEventListener('orientationchange', function () { setTimeout(detect, 120); });
})();
