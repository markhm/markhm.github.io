// The tabs with the levels, and the button for light or dark, on the homepages of all our sites

// Shows one level at a time. Without JavaScript, all levels are simply below each other
const tabs = [...document.querySelectorAll('[role=tab]')];

function show(tab) {
  for (const other of tabs) {
    const chosen = other === tab;
    other.setAttribute('aria-selected', chosen);
    other.tabIndex = chosen ? 0 : -1;
    document.getElementById(other.getAttribute('aria-controls')).hidden = !chosen;
  }
}

// A link to #level-2 opens that tab
function showFromAddress() {
  const tab = tabs.find(t => '#' + t.getAttribute('aria-controls') === location.hash);
  if (tab) {
    show(tab);
    document.querySelector(location.hash).scrollIntoView();
  }
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => show(tab));
  tab.addEventListener('keydown', event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (step) {
      const next = tabs[(i + step + tabs.length) % tabs.length];
      show(next);
      next.focus();
    }
  });
});

document.querySelector('.tabs').hidden = false;
show(tabs[0]);
showFromAddress();
addEventListener('hashchange', showFromAddress);

// The button for light or dark. If you choose what your computer uses already, the page follows the computer again
const themeButton = document.querySelector('.theme');
const computerIsDark = matchMedia('(prefers-color-scheme: dark)');

function isDark() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === 'dark' : computerIsDark.matches;
}

function showThemeButton() {
  themeButton.textContent = isDark() ? '☀ Light' : '☾ Dark';
  themeButton.setAttribute('aria-label', 'Switch to ' + (isDark() ? 'light' : 'dark') + ' colors');
}

themeButton.addEventListener('click', () => {
  const dark = !isDark();
  const theme = dark === computerIsDark.matches ? '' : dark ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch { /* then only this page changes */ }
  showThemeButton();
});
computerIsDark.addEventListener('change', showThemeButton);
themeButton.hidden = false;
showThemeButton();
