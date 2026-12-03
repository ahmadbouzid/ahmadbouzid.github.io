/**
 * Reference-counted page scroll lock, shared by the mobile menu and the case-study overlay.
 * Besides hiding overflow, it pins the page at its current position, because some input
 * (trackpad momentum, wheel events over fixed layers) can still move a hidden-overflow page.
 */
let locks = 0;
let savedY = 0;

function keepPosition() {
  if (window.scrollY !== savedY) window.scrollTo({ top: savedY, behavior: "instant" });
}

export function lockScroll() {
  if (locks === 0) {
    savedY = window.scrollY;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("scroll", keepPosition, { passive: true });
  }
  locks += 1;
}

export function unlockScroll() {
  if (locks === 0) return;
  locks -= 1;
  if (locks === 0) {
    window.removeEventListener("scroll", keepPosition);
    document.documentElement.style.overflow = "";
  }
}
