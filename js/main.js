document.addEventListener('DOMContentLoaded', function () {
  var navigation = document.querySelector('.navigation-wrapper');
  var menuButton = document.querySelector('.btn-mobile-menu');
  var menuIcon = document.querySelector('.btn-mobile-menu__icon');

  function toggleMenuIcon() {
    if (!menuIcon) return;
    menuIcon.classList.toggle('icon-list');
    menuIcon.classList.toggle('icon-x-circle');
    menuIcon.classList.toggle('animated');
    menuIcon.classList.toggle('fadeIn');
  }

  if (menuButton) {
    menuButton.addEventListener('click', function () {
      if (navigation) {
        navigation.classList.toggle('visible');
        navigation.classList.toggle('animated');
        navigation.classList.toggle('bounceInDown');
      }
      toggleMenuIcon();
    });
  }

  document.querySelectorAll('.navigation-wrapper .blog-button').forEach(function (button) {
    button.addEventListener('click', function () {
      if (navigation) navigation.classList.toggle('visible');
      toggleMenuIcon();
    });
  });
});
