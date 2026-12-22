// ===== Menu mobile : ouvrir / fermer =====
    var burger = document.getElementById('burger');
    var menu = document.getElementById('menu');
    burger.addEventListener('click', function () {
      var ouvert = menu.classList.toggle('ouvert');
      burger.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
      burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
      burger.textContent = ouvert ? '✕' : '☰';
    });
    // Fermer le menu après un clic sur un lien
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('ouvert');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Ouvrir le menu');
        burger.textContent = '☰';
      }
    });

    // ===== Lien de navigation actif selon la section visible =====
    var liens = menu.querySelectorAll('a[href^="#"]:not(.nav-cta)');
    var sections = [];
    liens.forEach(function (lien) {
      var cible = document.querySelector(lien.getAttribute('href'));
      if (cible) sections.push({ lien: lien, cible: cible });
    });
    if ('IntersectionObserver' in window && sections.length) {
      var observateurNav = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
          if (entree.isIntersecting) {
            sections.forEach(function (s) {
              s.lien.classList.toggle('actif', s.cible === entree.target);
            });
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach(function (s) { observateurNav.observe(s.cible); });
    }

    // ===== Bouton "Copier mon adresse e-mail" =====
    var boutonCopier = document.getElementById('copier-email');
    boutonCopier.addEventListener('click', function () {
      var email = 'boukioudhamza05@gmail.com';
      function confirmer() {
        boutonCopier.textContent = 'Adresse copiée ✓';
        setTimeout(function () { boutonCopier.textContent = 'Copier mon adresse e-mail'; }, 2500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(confirmer, function () {
          boutonCopier.textContent = email;
        });
      } else {
        boutonCopier.textContent = email;
      }
    });

    // ===== Année automatique dans le pied de page =====
    document.getElementById('annee').textContent = new Date().getFullYear();
