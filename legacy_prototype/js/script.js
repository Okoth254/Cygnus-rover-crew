// Navigation toggle
const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
  
 document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('open');
        });
    }

    // Ripple effect on all buttons with .btn
    const buttons = document.querySelectorAll('.btn');
    if (buttons.length > 0) {
        buttons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                this.appendChild(ripple);

                const maxDim = Math.max(this.clientWidth, this.clientHeight);
                ripple.style.width = ripple.style.height = maxDim + 'px';
                ripple.style.left = e.clientX - this.getBoundingClientRect().left - maxDim / 2 + 'px';
                ripple.style.top = e.clientY - this.getBoundingClientRect().top - maxDim / 2 + 'px';

                ripple.addEventListener('animationend', () => {
                    ripple.remove();
                });
            });
        });
    }
});


// JS Cart integration compatible with Netlify


const cart = JSON.parse(localStorage.getItem('scoutCart')) || [];

function addToCart(item) {
  cart.push(item);
  localStorage.setItem('scoutCart', JSON.stringify(cart));
  alert(`${item.name} has been added to your cart.`);
}
//Open gallery image in fullscreen upon clicking

document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            if (img.requestFullscreen) {
                img.requestFullscreen();
            } else if (img.webkitRequestFullscreen) { /* Safari */
                img.webkitRequestFullscreen();
            } else if (img.msRequestFullscreen) { /* IE11 */
                img.msRequestFullscreen();
            }
        }
    });
});
// navigation button dropdown close
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Toggle menu open/close
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close menu when the page is scrolled
  window.addEventListener("scroll", () => {
    if (navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
    }
  });
});
// nav.js
document.addEventListener("DOMContentLoaded", () => {
  const MOBILE_BREAKPOINT = 768; // px
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!menuToggle || !navLinks) return;

  // Track menu state
  let menuOpen = false;

  // Initialize inline styles for animation (without touching parent CSS)
  const initMobileStyles = () => {
    navLinks.style.overflow = "hidden";
    navLinks.style.maxHeight = "0px";
    navLinks.style.opacity = "0";
    navLinks.style.transform = "translateY(-10px)";
    navLinks.style.transition = "max-height 0.4s ease, opacity 0.3s ease, transform 0.3s ease";
    navLinks.style.pointerEvents = "none";
  };

  const openMenu = () => {
    navLinks.style.maxHeight = navLinks.scrollHeight + "px";
    navLinks.style.opacity = "1";
    navLinks.style.transform = "translateY(0)";
    navLinks.style.pointerEvents = "auto";
    menuOpen = true;
  };

  const closeMenu = () => {
    navLinks.style.maxHeight = "0px";
    navLinks.style.opacity = "0";
    navLinks.style.transform = "translateY(-10px)";
    navLinks.style.pointerEvents = "none";
    menuOpen = false;
  };

  const isMobile = () => window.innerWidth < MOBILE_BREAKPOINT;

  // Toggle menu on button click
  menuToggle.addEventListener("click", () => {
    if (!isMobile()) return;
    if (!menuOpen) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  // Close menu when scrolling
  window.addEventListener("scroll", () => {
    if (isMobile() && menuOpen) {
      closeMenu();
    }
  }, { passive: true });

  // Recalculate height on resize
  window.addEventListener("resize", () => {
    if (isMobile() && menuOpen) {
      navLinks.style.maxHeight = navLinks.scrollHeight + "px";
    } else if (!isMobile()) {
      // Clear inline styles on desktop so parent CSS controls layout
      navLinks.removeAttribute("style");
      menuOpen = false;
    }
  });

  // Run once on load
  if (isMobile()) {
    initMobileStyles();
  }
});

