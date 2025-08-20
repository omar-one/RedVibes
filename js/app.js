(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  // Simple nav auth state toggle
  const isAdmin = localStorage.getItem('rv_isAdmin') === 'true';
  const isAuthed = localStorage.getItem('rv_isAuthed') === 'true';
  const navLogin = document.getElementById('nav-login');
  const navAdmin = document.getElementById('nav-admin');
  const navLogout = document.getElementById('nav-logout');

  if (navLogin) { navLogin.hidden = isAuthed; }
  if (navAdmin) {

    navAdmin.hidden = !(isAuthed && isAdmin);
  }
  if (navLogout) {
    navLogout.hidden = !isAuthed;
    navLogout.addEventListener('click', function () {
      navAdmin.hidden = !isAuthed;
      localStorage.setItem('rv_isAdmin','false');
      localStorage.setItem('rv_isAuthed', 'false');
      window.location.href = 'index.html';
    });
  }
})();



