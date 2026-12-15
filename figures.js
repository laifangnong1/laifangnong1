// Keep the original image links available for downloads and browsers without dialog support.
(() => {
  const viewer = document.getElementById('figure-viewer');
  if (!viewer?.showModal) return;
  const pane = viewer.querySelector('.viewer-scroll');
  const image = pane.querySelector('img');
  const zoom = viewer.querySelector('#zoom');

  function setSize(actual, x = 0.5, y = 0.5) {
    pane.classList.toggle('actual', actual);
    zoom.textContent = actual ? 'Fit to window' : 'Actual size';
    pane.scrollTo(image.clientWidth * x - pane.clientWidth / 2,
                  image.clientHeight * y - pane.clientHeight / 2);
  }

  for (const link of document.querySelectorAll('figure a')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      viewer.showModal();
      setSize(false);
    });
  }

  zoom.addEventListener('click', () => setSize(!pane.classList.contains('actual')));
  image.addEventListener('click', event => {
    const rect = image.getBoundingClientRect();
    setSize(!pane.classList.contains('actual'),
            (event.clientX - rect.left) / rect.width,
            (event.clientY - rect.top) / rect.height);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
