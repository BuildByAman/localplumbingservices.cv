const fs = require('fs'); let content = fs.readFileSync('src/_includes/layout.njk', 'utf8');

const oldMenuRegex = /\{\# Mobile Menu Drawer \#\}[\s\S]*?<\/div>/;
content = content.replace(oldMenuRegex, '');

const drawerHtml = `
{# Mobile Navigation Drawer #}
<div class="mobile-overlay" id="mobileOverlay"></div>
<div class="mobile-drawer" id="mobileDrawer">
  <div class="drawer-header">
    <div class="logo-icon" style="background:#38bdf8;padding:6px;border-radius:6px;display:inline-flex;">
      <i class="ph ph-waves" style="font-size:24px;color:#fff"></i>
    </div>
    <button class="close-menu-btn" id="closeMenuBtn" aria-label="Close Menu">
      <i class="ph ph-x" style="font-size:24px;color:var(--navy);"></i>
    </button>
  </div>
  <ul class="mobile-nav-links">
    <li><a href="/"><i class="ph ph-house"></i> Home</a></li>
    <li><a href="{{ servicesLink }}"><i class="ph ph-wrench"></i> Our Services</a></li>
    <li><a href="/about/"><i class="ph ph-info"></i> About Us</a></li>
    <li><a href="/contact/"><i class="ph ph-envelope-simple"></i> Contact</a></li>
  </ul>
  <div class="drawer-footer">
    <a href="{{ site.PHONE_HREF }}" class="drawer-cta">
      <i class="ph ph-phone-call" style="font-size:20px"></i>
      <span>Call Now<br><strong>{{ site.PHONE }}</strong></span>
    </a>
    <p class="drawer-text">24/7 Emergency Dispatch</p>
  </div>
</div>
`;

content = content.replace('</body>', drawerHtml + '\n</body>');

const jsRegex = /<script>\s*\(\s*function\s*\(\)\s*\{\s*var\s*btn\s*=\s*document\.getElementById\('mobileMenuBtn'\);[\s\S]*?\}\)\(\);\s*<\/script>/;

const newJs = `<script>
(function () {
  var btn = document.getElementById('mobileMenuBtn');
  var closeBtn = document.getElementById('closeMenuBtn');
  var drawer = document.getElementById('mobileDrawer');
  var overlay = document.getElementById('mobileOverlay');
  if (!btn || !drawer || !overlay) return;
  
  function openMenu() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', openMenu);
  if(closeBtn) closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);

  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
})();
</script>`;

content = content.replace(jsRegex, newJs);

fs.writeFileSync('src/_includes/layout.njk', content, 'utf8');
