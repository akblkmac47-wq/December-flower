window.onload = () => {
  setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 1000);

  const audio = document.getElementById("bg-music");
  const cta = document.getElementById("music-cta");
  const ctaBtn = document.getElementById("music-cta-btn");

  if (!audio) return;

  audio.volume = 0.8;
  audio.muted = true; // autoplay için deneme
  audio.play().catch(() => {});

  const start = async () => {
    try {
      audio.muted = false;
      await audio.play();
      if (cta) cta.style.display = "none";
      cleanup();
    } catch (e) {
      if (cta) cta.style.display = "flex";
      console.log("Play engellendi:", e);
    }
  };

  const cleanup = () => {
    document.removeEventListener("click", start);
    document.removeEventListener("keydown", start);
    ctaBtn && ctaBtn.removeEventListener("click", start);
  };

  document.addEventListener("click", start, { once: true });
  document.addEventListener("keydown", start, { once: true });
  ctaBtn && ctaBtn.addEventListener("click", start, { once: true });
};
