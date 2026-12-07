import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSmoothScroll } from "../../app/providers/SmoothScrollProvider";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useSmoothScroll();

  useEffect(() => {
    // Safety fallback: Unconditionally release body scroll locks on route change
    if (typeof window !== "undefined") {
      window.__scrollLockCount = 0;
      document.body.style.overflow = "";
    }

    if (!hash) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.replace("#", "");
    if (!id) return;

    let attempts = 0;
    let timerId = null;

    const scrollToTarget = () => {
      const element = document.getElementById(id);
      if (element) {
        if (lenis) {
          lenis.scrollTo(element, { offset: -80, duration: 1.2 });
        } else {
          element.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      if (attempts < 20) {
        attempts += 1;
        timerId = window.setTimeout(scrollToTarget, 80);
      }
    };

    scrollToTarget();

    return () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, [pathname, hash, lenis]);

  return null;
}
