/* In-page section bar (R03, 2026-12-25): the `nav.chip-nav` on /service/, /advising/, and /teaching/ stays under the
   sticky main menu while the page scrolls, and marks the section in view with .is-current and aria-current.
   Styles: .chip-nav in assets/css/custom.css. Links whose target is missing are left as they are. */
(function () {
  "use strict";

  function init() {
    var nav = document.querySelector("nav.chip-nav");
    if (!nav) return;
    var menu = document.querySelector("nav.site-navbar");
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var items = links
      .map(function (link) {
        var target = document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1)));
        return target ? { link: link, target: target } : null;
      })
      .filter(Boolean);
    if (!items.length) return;

    // Keep the bar just below the sticky menu, and land jumped-to headings below both.
    function place() {
      var menuHeight = menu && getComputedStyle(menu).position === "sticky" ? menu.offsetHeight : 0;
      nav.style.top = menuHeight + "px";
      document.documentElement.style.scrollPaddingTop = menuHeight + nav.offsetHeight + 12 + "px";
    }

    // The current section is the last one whose heading has reached the bottom of the bar (plus the heading's own
    // scroll-margin-top, so a heading a chip has just jumped to counts as reached).
    var ticking = false;
    function mark() {
      ticking = false;
      var line = nav.getBoundingClientRect().bottom + 16;
      var current = null;
      items.forEach(function (item) {
        var margin = parseFloat(getComputedStyle(item.target).scrollMarginTop) || 0;
        if (item.target.getBoundingClientRect().top <= line + margin) current = item;
      });
      var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd) current = items[items.length - 1];
      items.forEach(function (item) {
        var on = item === current;
        item.link.classList.toggle("is-current", on);
        if (on) item.link.setAttribute("aria-current", "location");
        else item.link.removeAttribute("aria-current");
      });
      // On phones the bar scrolls sideways: keep the current chip in view.
      if (current && nav.scrollWidth > nav.clientWidth) {
        var l = current.link.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
        if (l < nav.scrollLeft || l + current.link.offsetWidth > nav.scrollLeft + nav.clientWidth) {
          nav.scrollLeft = Math.max(0, l - 16);
        }
      }
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(mark);
      }
    }

    nav.classList.add("chip-nav--sticky");
    place();
    mark();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      place();
      onScroll();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
