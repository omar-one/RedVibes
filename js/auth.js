(function () {
  const btn = document.getElementById("btn")
  const email = document.getElementById("email")
  const password = document.getElementById("password")

  btn.addEventListener('click', function (e) {
    e.preventDefault();

    if (email.value && password.value) {
      const key = email.value.trim() === 'admin' && password.value === 'admin';
      if (key)
      {

        localStorage.setItem('rv_isAdmin', 'true');
        localStorage.setItem('rv_isAuthed', 'true');
        window.location.href = 'admin.html';
      }
      else {
        localStorage.setItem('rv_isAdmin', 'false');
        localStorage.setItem('rv_isAuthed', 'true');
        window.location.href = 'index.html';
      }
    }



  });

})();



