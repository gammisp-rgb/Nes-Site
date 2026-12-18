(() => {
  // Never paint a partial scan of a photograph. Keep native lazy loading intact.
  for (const photo of document.querySelectorAll('main img.pending')) {
    const reveal = () => photo.classList.remove('pending');
    const loaded = () => photo.decode ? photo.decode().then(reveal, reveal) : reveal();
    if (photo.complete) loaded();
    else {
      photo.addEventListener('load', loaded, { once: true });
      photo.addEventListener('error', reveal, { once: true });
    }
  }

  const background = image => 'url("' + image.src + '")';
  async function upgrade(src, apply, priority = 'low') {
    const image = new Image();
    image.fetchPriority = priority;
    image.src = src;
    try {
      await image.decode();
    } catch {
      return; // Keep the embedded image when offline.
    }
    apply(image);
  }

  const bottles = document.querySelectorAll('.bottle img');
  for (const bottle of bottles) {
    bottle.parentElement.style.setProperty('--bottle-image', background(bottle));
  }
  function sharpen() {
    for (const bottle of bottles) {
      if (!bottle.dataset.full || bottle.height * devicePixelRatio <= bottle.naturalHeight) continue;
      const src = bottle.dataset.full;
      delete bottle.dataset.full;
      upgrade(src, image => {
        bottle.src = image.src;
        bottle.parentElement.style.setProperty('--bottle-image', background(image));
      }, 'high');
    }
  }
  sharpen();
  window.addEventListener('resize', sharpen);

  for (const layer of document.querySelectorAll('.wave-glint')) {
    upgrade(layer.dataset.src, image => { layer.style.backgroundImage = background(image); });
  }
  const root = document.documentElement;
  const scene = document.querySelector('.wave-scene');
  upgrade(scene.dataset.src, image => root.style.setProperty('--wave-mask', background(image)));
  if (scene.clientWidth * devicePixelRatio > 1008 || scene.clientHeight * devicePixelRatio > 630) {
    upgrade(scene.dataset.full, image => root.style.setProperty('--wave-image', background(image)));
  }
})();
