(() => {
  const pixelId = document
    .querySelector('meta[name="facebook-pixel-id"]')
    ?.getAttribute("content")
    ?.trim();

  if (!pixelId || !/^\d{5,}$/.test(pixelId)) return;

  const fallbackDelay = 8000;
  let started = false;
  let timer;

  function cleanup() {
    window.clearTimeout(timer);
    window.removeEventListener("pointerdown", loadPixel);
    window.removeEventListener("scroll", loadPixel);
    window.removeEventListener("keydown", loadPixel);
  }

  function loadPixel() {
    if (started) return;
    started = true;
    cleanup();

    const pixelQueue = function () {
      if (pixelQueue.callMethod) {
        pixelQueue.callMethod.apply(pixelQueue, arguments);
        return;
      }

      pixelQueue.queue.push(arguments);
    };

    window.fbq = pixelQueue;
    window._fbq = window._fbq || pixelQueue;
    pixelQueue.push = pixelQueue;
    pixelQueue.loaded = true;
    pixelQueue.version = "2.0";
    pixelQueue.queue = [];

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);

    window.fbq("init", pixelId);
    window.fbq("trackSingle", pixelId, "PageView");
  }

  timer = window.setTimeout(loadPixel, fallbackDelay);
  window.addEventListener("pointerdown", loadPixel, { passive: true, once: true });
  window.addEventListener("scroll", loadPixel, { passive: true, once: true });
  window.addEventListener("keydown", loadPixel, { once: true });
})();
