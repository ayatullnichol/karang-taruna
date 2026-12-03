import { useLayoutEffect } from "react";

// Semua elemen ber-atribut data-muncul melayang naik saat masuk layar.
export default function useMuncul() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const pengamat = new IntersectionObserver(
      (hasil) => hasil.forEach((h) => {
        if (!h.isIntersecting) return;
        const el = h.target;
        el.classList.add("masuk");
        el.addEventListener("transitionend", function selesai(e) {
          if (e.target !== el || e.propertyName !== "opacity") return;
          el.classList.remove("reveal", "masuk"); // kembalikan gaya asli (hover tetap cepat)
          el.removeEventListener("transitionend", selesai);
        });
        pengamat.unobserve(el);
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll("[data-muncul]").forEach((el) => {
      const urutan = Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty("--i", Math.min(urutan, 5));
      el.classList.add("reveal");
      pengamat.observe(el);
    });
    return () => pengamat.disconnect();
  }, []);
}
