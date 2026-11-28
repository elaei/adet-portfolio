const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach(button => {
  button.addEventListener('click', function (e) {
    navButtons.forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');

    const section = this.textContent;
    if (section === 'RESUME') {
      e.preventDefault();
      alert('Resume section coming soon!');
    } else if (section === 'CONTACT') {
      e.preventDefault();
      alert('Let’s connect! Email: elaizamateo13@gmail.com');
    }
  });
});
