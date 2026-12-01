(function () {
  const sideNav = document.querySelector('.side-nav');
  if (!sideNav) return;

  const navLinks = Array.from(sideNav.querySelectorAll('a[href^="#"]'));
  const sections = navLinks.flatMap((link) => {
    const href = link.getAttribute('href');
    const el = document.getElementById(href.slice(1));
    return el ? [{ href, el }] : [];
  });

  if (!sections.length) return;

  const list = sideNav.querySelector('ul');
  const track = sideNav.querySelector('.side-nav-track');
  const indicator = sideNav.querySelector('.side-nav-indicator');

  const topNavHeight = 56;

  function getActiveHref() {
    const scrollY = window.scrollY + topNavHeight + 40;
    let active = sections[0];
    for (const section of sections) {
      if (section.el.offsetTop <= scrollY) active = section;
    }
    return active.href;
  }

  const indicatorRadius = 6;

  function layoutTrack() {
    if (!track || !navLinks.length) return;
    const first = navLinks[0];
    const last = navLinks[navLinks.length - 1];
    const top = first.offsetTop + first.offsetHeight / 2 - indicatorRadius;
    const bottom = last.offsetTop + last.offsetHeight / 2 + indicatorRadius;
    track.style.top = top + 'px';
    track.style.height = (bottom - top) + 'px';
  }

  function positionIndicator(activeHref) {
    if (!indicator || !list) return;
    const activeLink = navLinks.find((link) => link.getAttribute('href') === activeHref);
    if (!activeLink) return;
    const top = activeLink.offsetTop + activeLink.offsetHeight / 2 - indicatorRadius;
    indicator.style.top = top + 'px';
    indicator.classList.add('is-visible');
  }

  function updateNav() {
    const activeHref = getActiveHref();
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === activeHref);
    });
    positionIndicator(activeHref);
  }

  const overviewLink = navLinks.find((link) => link.getAttribute('href') === '#overview');
  if (overviewLink) {
    overviewLink.addEventListener('click', (event) => {
      event.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (location.hash !== '#overview') {
        history.pushState(null, '', '#overview');
      }
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', () => {
    layoutTrack();
    updateNav();
  }, { passive: true });

  layoutTrack();
  updateNav();
})();
