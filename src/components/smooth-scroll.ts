import { animate } from "motion";

let activeAnimation: { stop: () => void } | null = null;

export function smoothScrollToY(targetY: number) {
  if (activeAnimation) {
    activeAnimation.stop();
    activeAnimation = null;
  }

  const startY = window.scrollY;
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;
  const clampedY = Math.max(0, Math.min(targetY, maxScroll));

  if (Math.abs(clampedY - startY) < 2) return;

  const cancel = () => {
    if (activeAnimation) {
      activeAnimation.stop();
      activeAnimation = null;
    }
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
    window.removeEventListener("keydown", cancel);
  };

  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchstart", cancel, { passive: true, once: true });
  window.addEventListener("keydown", cancel, { passive: true, once: true });

  const controls = animate(startY, clampedY, {
    duration: 0.55,
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (latest) => {
      window.scrollTo(0, latest);
    },
    onComplete: () => {
      activeAnimation = null;
      cleanupListeners();
    },
  });

  activeAnimation = controls;
}

export function smoothScrollToHash(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (!href.startsWith("#")) return;
  const id = href.slice(1);
  const target = document.getElementById(id);
  if (!target) return;

  e.preventDefault();
  const offset = 24;
  const targetY = target.getBoundingClientRect().top + window.scrollY - offset;

  if (window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }

  target.focus({ preventScroll: true });
  smoothScrollToY(targetY);
}
