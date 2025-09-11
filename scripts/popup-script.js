document.addEventListener('DOMContentLoaded', function() {
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('popup-overlay')) {
      const popup = e.target;
      const type = popup.id.replace('-popup', '');
      closePopup(type);
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const visiblePopup = document.querySelector('.popup-overlay:not(.hidden)');
      if (visiblePopup) {
        const type = visiblePopup.id.replace('-popup', '');
        closePopup(type);
      }
    }
  });
});

window.openPopup = function(type) {
  const popup = document.getElementById(`${type}-popup`);
  if (!popup) return;
  
  popup.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closePopup = function(type) {
  const popup = document.getElementById(`${type}-popup`);
  if (popup) {
    popup.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
};

