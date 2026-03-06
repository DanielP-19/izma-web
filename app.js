(function(){
  const toggle = document.getElementById('menuToggle');
  const dropdown = document.getElementById('menuDropdown');
  const navbar = document.querySelector('.navbar');
  const menuLinks = document.getElementById('menuLinks');

  if(!toggle || !dropdown || !navbar || !menuLinks) return;

  // abrir/cerrar
  toggle.addEventListener('click', () => {
    const open = dropdown.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // marcar activo
  const activeKey = navbar.getAttribute('data-active');
  if(activeKey){
    menuLinks.querySelectorAll('a[data-key]').forEach(a => {
      if(a.getAttribute('data-key') === activeKey){
        a.classList.add('active');
      }
    });
  }

  // cerrar al hacer click fuera
  document.addEventListener('click', (e) => {
    const inside = e.target.closest('.navbar');
    if(!inside){
      dropdown.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
    }
  });
})();