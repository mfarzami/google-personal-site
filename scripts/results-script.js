document.addEventListener('DOMContentLoaded', () => {
  const resultsSearchBar = document.getElementById('results-search-bar');
  const resultsSearchBtn = document.getElementById('results-search-btn');
  const resultsSearchSuggestions = document.getElementById('results-search-suggestions');
  const resultsSearchForm = document.getElementById('results-search-form');
  const resultsPage = document.getElementById('results-page');

  function showResultsSuggestionDropdown() {
    if (resultsSearchBar && document.activeElement === resultsSearchBar) {
      resultsSearchSuggestions.innerHTML = '<div class="suggestion" tabindex="0">do a barrel roll</div>';
      resultsSearchSuggestions.classList.remove('hidden');
      const suggestion = resultsSearchSuggestions.querySelector('.suggestion');
      suggestion.addEventListener('click', (e) => {
        e.preventDefault();
        resultsSearchBar.value = 'do a barrel roll';
        hideResultsSuggestionDropdown();
        resultsSearchBar.focus();
        setTimeout(() => triggerBarrelRoll(), 10);
      });
      suggestion.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          resultsSearchBar.value = 'do a barrel roll';
          hideResultsSuggestionDropdown();
          resultsSearchBar.focus();
          setTimeout(() => triggerBarrelRoll(), 10);
        }
      });
    }
  }
  
  function hideResultsSuggestionDropdown() {
    resultsSearchSuggestions.classList.add('hidden');
    resultsSearchSuggestions.innerHTML = '';
  }
  
  if (resultsSearchBar) {
    resultsSearchBar.addEventListener('focus', showResultsSuggestionDropdown);
    resultsSearchBar.addEventListener('input', showResultsSuggestionDropdown);
    resultsSearchBar.addEventListener('blur', () => {
      setTimeout(hideResultsSuggestionDropdown, 120);
    });
  }

  if (resultsSearchForm) {
    resultsSearchForm.addEventListener('submit', e => {
      e.preventDefault();
    });
  }

  function triggerBarrelRoll() {
    if (resultsPage) {
      resultsPage.classList.remove('barrel-roll');
      void resultsPage.offsetWidth;
      resultsPage.classList.add('barrel-roll');
    } else {
      document.body.classList.remove('barrel-roll');
      void document.body.offsetWidth;
      document.body.classList.add('barrel-roll');
    }
  }

  resultsSearchBtn && resultsSearchBtn.addEventListener('click', () => {
    if (resultsSearchBar.value.trim().toLowerCase() === 'do a barrel roll') {
      triggerBarrelRoll();
    }
  });
  
  resultsSearchBar && resultsSearchBar.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (resultsSearchBar.value.trim().toLowerCase() === 'do a barrel roll') {
        triggerBarrelRoll();
      }
    }
  });

  const resultsLogo = document.querySelector('.google-logo-img.small');
  if (resultsLogo) {
    resultsLogo.style.cursor = 'pointer';
    resultsLogo.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});
