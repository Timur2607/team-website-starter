
(() => {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const gallery = document.getElementById('gallery');
  if (!lightbox || !img || !gallery) return;

  gallery.addEventListener('click', (e) => {
    const btn = e.target.closest('.thumb');
    if (!btn) return;
    const full = btn.dataset.full;
    img.src = full;
    img.alt = btn.querySelector('img')?.alt || 'Изображение';
    lightbox.showModal();
  });

  // Закрытие по ESC
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.open) lightbox.close();
  });
})();
