document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile menu when a nav link is clicked
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero interactive 2.5D stage, cursor reveal & particle universe
  const heroSection = document.getElementById("home");
  if (heroSection) {
    initHeroExperience(heroSection);
  }

  // Second section: scroll-driven storytelling timeline
  const storySection = document.getElementById("about");
  if (storySection) {
    initStorySection(storySection);
  }

  // Projects section: centralized data rendering & detail/video modal
  initProjectsSection();

  // Patents & Intellectual Property section
  initPatentSection();

  // Achievements & Certifications section
  initAchievementsSection();

  // Sync Hero, Contact & Footer links from centralized config
  const contactConfig = window.PORTFOLIO_CONTACT || {};
  const emailAddr = contactConfig.email || "mujawarswaliya483@gmail.com";
  const githubHref = contactConfig.githubUrl || "https://github.com/mujawarswaliya483-sys";
  const linkedinHref =
    contactConfig.linkedinUrl || "https://www.linkedin.com/in/swaliya-mujawar-218519389";
  const phoneText = contactConfig.phone || "+91 9270506434";
  const phoneHref = contactConfig.phoneHref || "tel:+919270506434";
  const locationText = contactConfig.location || "Jaysingpur, Kolhapur, Maharashtra, India";

  const setLink = (id, href, text) => {
    const el = document.getElementById(id);
    if (!el || !href) return;
    el.setAttribute("href", href);
    if (text) el.textContent = text;
  };

  setLink("hero-email-link", `mailto:${emailAddr}`);
  setLink("hero-github-link", githubHref);
  setLink("hero-linkedin-link", linkedinHref);
  setLink("skills-github-link", githubHref);
  setLink("contact-email-text", `mailto:${emailAddr}`, emailAddr);
  setLink("contact-phone-link", phoneHref, phoneText);
  setLink("footer-email-link", `mailto:${emailAddr}`);
  setLink("contact-github-link", githubHref);
  setLink("footer-github-link", githubHref);
  setLink("contact-linkedin-link", linkedinHref);
  setLink("footer-linkedin-link", linkedinHref);

  const locationEl = document.getElementById("contact-location-text");
  if (locationEl) locationEl.textContent = locationText;

  // Resume download handler (no fake download when PDF is not yet added)
  const resumeFeedback = document.getElementById("resume-feedback");
  document.querySelectorAll("[data-resume-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (contactConfig.resumeUrl) {
        const tempLink = document.createElement("a");
        tempLink.href = contactConfig.resumeUrl;
        tempLink.download = contactConfig.resumeUrl.split("/").pop() || "Swaliya_Sajid_Mujawar_Resume";
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
        return;
      }

      if (resumeFeedback) {
        resumeFeedback.textContent =
          "Resume PDF not uploaded yet — place Swaliya_Sajid_Mujawar_Resume.pdf in assets/resume/ and set resumeUrl in js/achievements-data.js.";
      }
      if (btn.id === "nav-resume-btn") {
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Contact form validation & FormSubmit email backend integration
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const submitBtn = contactForm?.querySelector('button[type="submit"]');

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill out all fields before submitting.";
        formStatus.className = "form-status error";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
      }

      const endpoint =
        contactConfig.formEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(emailAddr)}`;

      if (submitBtn) submitBtn.disabled = true;
      formStatus.textContent = "Sending your message...";
      formStatus.className = "form-status";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio Contact from ${name}`,
            _template: "table"
          })
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === "false") {
          throw new Error(result.message || "Unable to send message right now.");
        }

        formStatus.textContent = "Message sent! Thank you for reaching out — I'll reply soon.";
        formStatus.className = "form-status success";
        contactForm.reset();
      } catch (err) {
        formStatus.textContent = `Could not send automatically (${err.message}). Please email directly at ${emailAddr}.`;
        formStatus.className = "form-status error";
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // One-click copy email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailTextEl = document.getElementById("contact-email-text");
  if (copyEmailBtn && emailTextEl && navigator.clipboard) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailTextEl.textContent.trim());
        copyEmailBtn.textContent = "Copied!";
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);
      } catch {
        copyEmailBtn.textContent = "Copy";
      }
    });
  }
});

/**
 * Initializes the hero background cursor reveal, 2.5D character motion,
 * side parallax layers, and dreamy particle canvas.
 */
function initHeroExperience(heroSection) {
  const characterPlane = document.getElementById("hero-character-plane");
  const characterShadow = document.getElementById("hero-character-shadow");
  const characterAura = document.getElementById("hero-character-aura");
  const parallaxItems = Array.from(heroSection.querySelectorAll("[data-depth]"));
  const canvas = document.getElementById("hero-particles");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let prefersReducedMotion = reducedMotionQuery.matches;
  let idleTimer = null;
  let pointerDownPos = null;

  const target = { x: 0, y: 0, tiltX: 0, tiltY: 0, depth: 0 };
  const current = { x: 0, y: 0, tiltX: 0, tiltY: 0, depth: 0 };

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const resetTargets = () => {
    target.x = 0;
    target.y = 0;
    target.tiltX = 0;
    target.tiltY = 0;
    target.depth = 0;
  };

  const updatePointerEffects = (clientX, clientY) => {
    const rect = heroSection.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    // Update dark sky spotlight coordinates
    heroSection.style.setProperty("--cursor-x", `${localX}px`);
    heroSection.style.setProperty("--cursor-y", `${localY}px`);

    if (prefersReducedMotion) return;

    // Normalized pointer position [-1, 1] relative to hero center
    const nx = clamp((localX / rect.width - 0.5) * 2, -1, 1);
    const ny = clamp((localY / rect.height - 0.5) * 2, -1, 1);

    target.x = nx * 34;
    target.y = ny * 18;
    target.tiltY = nx * 5.2;
    target.tiltX = -ny * 4.2;
    target.depth = 22;

    // Gently return to resting float when cursor stops moving
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(resetTargets, 1000);
  };

  heroSection.addEventListener("pointerenter", (event) => {
    heroSection.classList.add("is-active");
    updatePointerEffects(event.clientX, event.clientY);
  });

  heroSection.addEventListener("pointermove", (event) => {
    heroSection.classList.add("is-active");
    updatePointerEffects(event.clientX, event.clientY);
  });

  heroSection.addEventListener("pointerleave", () => {
    heroSection.classList.remove("is-active");
    window.clearTimeout(idleTimer);
    resetTargets();
  });

  heroSection.addEventListener("pointerdown", (event) => {
    pointerDownPos = { x: event.clientX, y: event.clientY };
    if (event.pointerType === "touch") {
      heroSection.classList.add("is-active");
      updatePointerEffects(event.clientX, event.clientY);
    }
  });

  heroSection.addEventListener("pointerup", (event) => {
    if (event.pointerType === "touch") {
      window.setTimeout(resetTargets, 500);
      heroSection.classList.remove("is-active");
    }
    if (pointerDownPos) {
      const moved = Math.hypot(
        event.clientX - pointerDownPos.x,
        event.clientY - pointerDownPos.y
      );
      const isInteractiveChild = Boolean(event.target.closest("a, button"));
      if (moved < 8 && !isInteractiveChild) {
        heroSection.classList.toggle("is-full");
      }
      pointerDownPos = null;
    }
  });

  // Particle & starfield system
  const particles = canvas ? createHeroParticles(canvas) : null;

  const clearTransforms = () => {
    if (characterPlane) characterPlane.style.transform = "";
    if (characterShadow) characterShadow.style.transform = "";
    if (characterAura) characterAura.style.transform = "";
    parallaxItems.forEach((el) => {
      el.style.transform = "";
    });
  };

  let rafId = null;
  let lastTime = performance.now();

  const tick = (now) => {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!document.hidden && !prefersReducedMotion) {
      // Frame-rate-independent exponential smoothing
      const ease = 1 - Math.exp(-dt * 4.5);
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      current.tiltX += (target.tiltX - current.tiltX) * ease;
      current.tiltY += (target.tiltY - current.tiltY) * ease;
      current.depth += (target.depth - current.depth) * ease;

      // Gentle ambient zero-gravity float
      const floatY = Math.sin(now * 0.0014) * 11;
      const floatX = Math.cos(now * 0.00095) * 4.5;
      const floatRoll = Math.sin(now * 0.0011) * 1.1;

      const totalX = current.x + floatX;
      const totalY = current.y + floatY;

      if (characterPlane) {
        characterPlane.style.transform = `translate3d(${totalX.toFixed(2)}px, ${totalY.toFixed(
          2
        )}px, ${current.depth.toFixed(2)}px) rotateX(${current.tiltX.toFixed(
          2
        )}deg) rotateY(${current.tiltY.toFixed(2)}deg) rotateZ(${floatRoll.toFixed(2)}deg)`;
      }

      if (characterShadow) {
        const shadowScale = 1 - floatY * 0.006;
        characterShadow.style.transform = `translate3d(${(totalX * 0.72).toFixed(2)}px, ${(
          current.y * 0.25
        ).toFixed(2)}px, -60px) scale(${shadowScale.toFixed(3)})`;
      }

      if (characterAura) {
        characterAura.style.transform = `translate3d(${(totalX * 0.45).toFixed(2)}px, ${(
          totalY * 0.45
        ).toFixed(2)}px, -40px)`;
      }

      const normX = current.x / 34;
      const normY = current.y / 18;
      parallaxItems.forEach((el) => {
        const depth = Number(el.dataset.depth) || 18;
        const px = normX * depth;
        const py = normY * (depth * 0.55);
        el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, ${depth}px)`;
      });

      if (particles) {
        particles.draw(now, normX, normY, true);
      }
    }

    rafId = window.requestAnimationFrame(tick);
  };

  const syncMotionMode = () => {
    prefersReducedMotion = reducedMotionQuery.matches;
    if (prefersReducedMotion) {
      resetTargets();
      clearTransforms();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (particles) {
        particles.draw(performance.now(), 0, 0, false);
      }
    } else if (!rafId) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }
  };

  reducedMotionQuery.addEventListener("change", syncMotionMode);
  syncMotionMode();
}

/**
 * Lightweight canvas starfield & pastel luminous particle renderer.
 */
function createHeroParticles(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let width = 0;
  let height = 0;

  const palette = [
    "rgba(255, 255, 255, ",
    "rgba(249, 168, 212, ",
    "rgba(196, 181, 253, ",
    "rgba(147, 197, 253, "
  ];

  // Seed particles across left glow motes, center character sparkles, and right starfield
  const items = Array.from({ length: 68 }, (_, index) => {
    const zone = index < 20 ? "left" : index < 44 ? "right" : "center";
    const xRatio =
      zone === "left"
        ? Math.random() * 0.3
        : zone === "right"
        ? 0.68 + Math.random() * 0.3
        : 0.24 + Math.random() * 0.52;
    const yRatio =
      zone === "center" ? 0.16 + Math.random() * 0.54 : 0.08 + Math.random() * 0.78;

    return {
      xRatio,
      yRatio,
      radius: zone === "right" ? 1.1 + Math.random() * 1.9 : 1.2 + Math.random() * 2.4,
      isStar: zone === "right" ? Math.random() > 0.45 : Math.random() > 0.72,
      color: palette[index % palette.length],
      speedY: 0.008 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
      depth: 8 + Math.random() * 22
    };
  });

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener("resize", resize);

  const drawFourPointStar = (x, y, size, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x, y - size * 2.1);
    ctx.quadraticCurveTo(x, y, x + size * 2.1, y);
    ctx.quadraticCurveTo(x, y, x, y + size * 2.1);
    ctx.quadraticCurveTo(x, y, x - size * 2.1, y);
    ctx.quadraticCurveTo(x, y, x, y - size * 2.1);
    ctx.fill();
  };

  const draw = (timeMs, normX, normY, animate) => {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);

    const seconds = timeMs * 0.001;

    for (const p of items) {
      const driftY = animate ? ((seconds * p.speedY) % 0.14) * height : 0;
      const swayX = animate ? Math.sin(seconds * 0.7 + p.phase) * 6 : 0;
      const px = p.xRatio * width + swayX + normX * p.depth;
      const py = ((p.yRatio * height - driftY + height) % height) + normY * (p.depth * 0.5);
      const twinkle = animate
        ? 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(seconds * 1.9 + p.phase))
        : 0.75;

      const fill = `${p.color}${twinkle.toFixed(2)})`;

      if (p.isStar) {
        drawFourPointStar(px, py, p.radius * 1.35, fill);
      } else {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  return { draw };
}

/**
 * Scroll-driven 5-stage storytelling experience for the second section (#about).
 * Uses smooth lerped scroll progress on desktop and disables pinning on mobile or reduced motion.
 */
function initStorySection(storySection) {
  const visualFrame = document.getElementById("story-visual-frame");
  const progressFill = document.getElementById("story-progress-fill");
  const canvas = document.getElementById("story-particles");

  const stages = {
    meet: storySection.querySelector('[data-stage="meet"]'),
    skills: storySection.querySelector('[data-stage="skills"]'),
    journey: storySection.querySelector('[data-stage="journey"]'),
    work: storySection.querySelector('[data-stage="work"]')
  };

  const meetSteps = Array.from(storySection.querySelectorAll("[data-step]"));
  const skillCards = Array.from(storySection.querySelectorAll("[data-card]"));
  const milestones = Array.from(storySection.querySelectorAll("[data-milestone]"));

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileQuery = window.matchMedia("(max-width: 900px)");

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (edge0, edge1, x) => {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  };

  /**
   * Computes [opacity, translateY] for a stage window [inStart..inEnd..outStart..outEnd].
   */
  const stageWindow = (p, inStart, inEnd, outStart, outEnd, stayVisibleAtEnd = false) => {
    const enter = smoothstep(inStart, inEnd, p);
    const exit = stayVisibleAtEnd ? 0 : smoothstep(outStart, outEnd, p);
    const opacity = enter * (1 - exit);
    const y = lerp(28, 0, enter) - lerp(0, 24, exit);
    return { opacity, y };
  };

  let targetScrub = 0;
  let smoothScrub = 0;
  let targetEnter = 0;
  let smoothEnter = 0;
  let mouseNX = 0;
  let mouseNY = 0;
  let smoothMX = 0;
  let smoothMY = 0;

  const updateScrollTargets = () => {
    const rect = storySection.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const travel = Math.max(1, rect.height - vh);
    targetEnter = clamp01((vh - rect.top) / vh);
    targetScrub = clamp01(-rect.top / travel);
  };

  storySection.addEventListener("pointermove", (event) => {
    if (reducedMotionQuery.matches || mobileQuery.matches) return;
    const rect = storySection.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseNX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseNY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  storySection.addEventListener("pointerleave", () => {
    mouseNX = 0;
    mouseNY = 0;
  });

  const particles = canvas ? createStoryParticles(canvas) : null;

  const clearInlineStyles = () => {
    Object.values(stages).forEach((el) => {
      if (!el) return;
      el.style.opacity = "";
      el.style.transform = "";
      el.style.pointerEvents = "";
    });
    [...meetSteps, ...skillCards, ...milestones].forEach((el) => {
      el.style.opacity = "";
      el.style.transform = "";
    });
    if (visualFrame) {
      visualFrame.style.opacity = "";
      visualFrame.style.transform = "";
      visualFrame.style.filter = "";
    }
    if (progressFill) {
      progressFill.style.transform = "";
    }
  };

  let rafId = null;
  let lastTime = performance.now();

  const renderFrame = (now) => {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const isStatic = reducedMotionQuery.matches || mobileQuery.matches;

    if (!document.hidden && !isStatic) {
      updateScrollTargets();

      const ease = 1 - Math.exp(-dt * 8);
      smoothScrub += (targetScrub - smoothScrub) * ease;
      smoothEnter += (targetEnter - smoothEnter) * ease;
      smoothMX += (mouseNX - smoothMX) * (1 - Math.exp(-dt * 4));
      smoothMY += (mouseNY - smoothMY) * (1 - Math.exp(-dt * 4));

      // Stage 1: Gradual character image reveal & subtle parallax
      if (visualFrame) {
        const reveal = smoothstep(0.12, 0.78, smoothEnter);
        const scale = lerp(0.92, 1.0, reveal) + smoothScrub * 0.03;
        const blur = lerp(6, 0, smoothstep(0.15, 0.65, smoothEnter));
        const shiftY = lerp(24, -14, smoothScrub);
        const rotY = smoothMX * 3.5;
        const rotX = -smoothMY * 2.5;

        visualFrame.style.opacity = reveal.toFixed(3);
        visualFrame.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
        visualFrame.style.transform = `translate3d(${(smoothMX * 10).toFixed(1)}px, ${(
          shiftY +
          smoothMY * 8
        ).toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (progressFill) {
        progressFill.style.transform = `scaleX(${smoothScrub.toFixed(4)})`;
      }

      // Stage 2: Meet Me (0.00 -> 0.28)
      const meetState = stageWindow(smoothScrub, 0.0, 0.07, 0.21, 0.28);
      if (stages.meet) {
        stages.meet.style.opacity = meetState.opacity.toFixed(3);
        stages.meet.style.transform = `translate3d(0, ${meetState.y.toFixed(1)}px, 0)`;
        stages.meet.style.pointerEvents = meetState.opacity > 0.3 ? "auto" : "none";
      }
      meetSteps.forEach((step, idx) => {
        const t = smoothstep(0.02 + idx * 0.04, 0.09 + idx * 0.04, smoothScrub);
        step.style.opacity = t.toFixed(3);
        step.style.transform = `translate3d(0, ${lerp(16, 0, t).toFixed(1)}px, 0)`;
      });

      // Stage 3: What I Do (0.26 -> 0.56)
      const skillsState = stageWindow(smoothScrub, 0.26, 0.34, 0.5, 0.56);
      if (stages.skills) {
        stages.skills.style.opacity = skillsState.opacity.toFixed(3);
        stages.skills.style.transform = `translate3d(0, ${skillsState.y.toFixed(1)}px, 0)`;
        stages.skills.style.pointerEvents = skillsState.opacity > 0.3 ? "auto" : "none";
      }
      skillCards.forEach((card, idx) => {
        const t = smoothstep(0.28 + idx * 0.035, 0.36 + idx * 0.035, smoothScrub);
        card.style.opacity = t.toFixed(3);
        card.style.transform = `translate3d(0, ${lerp(24, 0, t).toFixed(1)}px, 0) scale(${lerp(
          0.95,
          1,
          t
        ).toFixed(3)})`;
      });

      // Stage 4: Current Journey (0.54 -> 0.80)
      const journeyState = stageWindow(smoothScrub, 0.54, 0.62, 0.74, 0.8);
      if (stages.journey) {
        stages.journey.style.opacity = journeyState.opacity.toFixed(3);
        stages.journey.style.transform = `translate3d(0, ${journeyState.y.toFixed(1)}px, 0)`;
        stages.journey.style.pointerEvents = journeyState.opacity > 0.3 ? "auto" : "none";
      }
      milestones.forEach((item, idx) => {
        const t = smoothstep(0.57 + idx * 0.035, 0.64 + idx * 0.035, smoothScrub);
        item.style.opacity = t.toFixed(3);
        item.style.transform = `translate3d(${lerp(-18, 0, t).toFixed(1)}px, 0, 0)`;
      });

      // Stage 5: My Work transition (0.78 -> 1.00)
      const workState = stageWindow(smoothScrub, 0.78, 0.87, 1, 1, true);
      if (stages.work) {
        stages.work.style.opacity = workState.opacity.toFixed(3);
        stages.work.style.transform = `translate3d(0, ${workState.y.toFixed(1)}px, 0)`;
        stages.work.style.pointerEvents = workState.opacity > 0.3 ? "auto" : "none";
      }

      if (particles) {
        particles.draw(now, smoothScrub, true);
      }
    }

    rafId = window.requestAnimationFrame(renderFrame);
  };

  const syncMode = () => {
    const isStatic = reducedMotionQuery.matches || mobileQuery.matches;
    if (isStatic) {
      clearInlineStyles();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (particles) {
        particles.draw(performance.now(), 0.5, false);
      }
    } else if (!rafId) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  reducedMotionQuery.addEventListener("change", syncMode);
  mobileQuery.addEventListener("change", syncMode);
  syncMode();
}

/**
 * Ambient particles & soft light trails for the storytelling section.
 */
function createStoryParticles(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let width = 0;
  let height = 0;

  const colors = [
    "rgba(255, 255, 255, ",
    "rgba(249, 168, 212, ",
    "rgba(196, 181, 253, ",
    "rgba(221, 214, 254, "
  ];

  const motes = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.2,
    speed: 0.01 + Math.random() * 0.02,
    phase: Math.random() * Math.PI * 2,
    color: colors[i % colors.length]
  }));

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener("resize", resize);

  const draw = (timeMs, scrollP, animate) => {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);

    const t = timeMs * 0.001;

    // Subtle scroll-reactive luminous ribbon trail
    ctx.save();
    ctx.strokeStyle = "rgba(249, 168, 212, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    const offset = scrollP * width * 0.25;
    ctx.moveTo(-40, height * 0.72);
    ctx.bezierCurveTo(
      width * 0.28 + offset * 0.3,
      height * 0.52,
      width * 0.62 - offset * 0.2,
      height * 0.85,
      width + 40,
      height * 0.35
    );
    ctx.stroke();
    ctx.restore();

    for (const m of motes) {
      const drift = animate ? ((t * m.speed + scrollP * 0.18) % 1) : 0;
      const px = m.x * width + (animate ? Math.sin(t * 0.6 + m.phase) * 10 : 0);
      const py = ((m.y - drift + 1) % 1) * height;
      const alpha = animate ? 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.7 + m.phase)) : 0.6;

      ctx.fillStyle = `${m.color}${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  return { draw };
}

/**
 * Renders the asymmetric Bento showcase from window.PORTFOLIO_PROJECTS,
 * wires cursor spotlight/3D tilt interactions, and manages the detail/video modal.
 */
function initProjectsSection() {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const bentoContainer = document.getElementById("projects-bento");
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("project-modal-content");

  if (!bentoContainer || !projects.length) return;

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (ch) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[ch];
    });

  const renderAbstractArtwork = (id) => {
    switch (id) {
      case "lumi":
        return `
          <div class="bento-artwork art-fleetpulse" aria-hidden="true">
            <svg class="bento-art-svg" viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="lumiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f9a8d4" stop-opacity="0.72" />
                  <stop offset="100%" stop-color="#93c5fd" stop-opacity="0.28" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#lumiGrad)" stroke-width="1.4">
                <circle cx="300" cy="190" r="140" opacity="0.28" />
                <circle cx="300" cy="190" r="96" opacity="0.45" />
                <circle cx="300" cy="190" r="54" opacity="0.75" />
                <path d="M90,260 C200,150 400,230 510,120" stroke-dasharray="5 7" opacity="0.55" />
              </g>
              <circle cx="300" cy="190" r="6" fill="#fbcfe8" />
              <circle cx="176" cy="205" r="4" fill="#bfdbfe" />
              <circle cx="424" cy="175" r="4" fill="#e9d5ff" />
            </svg>
            <div class="art-layer-card">CONNECT · PROCESS · CALM</div>
          </div>`;
      case "krishilens":
        return `
          <div class="bento-artwork art-krishilens" aria-hidden="true">
            <svg class="bento-art-svg" viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="klGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f9a8d4" stop-opacity="0.7" />
                  <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.2" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#klGrad)" stroke-width="1.2">
                <ellipse cx="280" cy="160" rx="200" ry="105" opacity="0.3" />
                <ellipse cx="280" cy="160" rx="145" ry="74" opacity="0.48" />
                <ellipse cx="280" cy="160" rx="90" ry="44" opacity="0.7" />
              </g>
              <circle cx="280" cy="160" r="5" fill="#fbcfe8" />
              <circle cx="190" cy="120" r="3.5" fill="#93c5fd" />
              <circle cx="385" cy="195" r="3.5" fill="#c4b5fd" />
            </svg>
            <div class="art-layer-card">NDVI · ERA5 · YIELD · APMC</div>
          </div>`;
      default:
        return `
          <div class="bento-artwork art-bridgeapi" aria-hidden="true">
            <svg class="bento-art-svg" viewBox="0 0 420 260" preserveAspectRatio="xMidYMid slice">
              <g fill="none" stroke="rgba(216,180,254,0.45)" stroke-width="1.4">
                <path d="M85,130 C150,70 270,70 335,130" />
                <path d="M85,130 C150,190 270,190 335,130" stroke="#f9a8d4" stroke-opacity="0.6" />
                <line x1="85" y1="130" x2="335" y2="130" stroke-dasharray="4 6" />
              </g>
              <rect x="58" y="103" width="54" height="54" rx="14"
                fill="rgba(255,255,255,0.08)" stroke="rgba(233,213,255,0.5)" />
              <rect x="183" y="103" width="54" height="54" rx="14"
                fill="rgba(244,114,182,0.14)" stroke="rgba(249,168,212,0.7)" />
              <rect x="308" y="103" width="54" height="54" rx="14"
                fill="rgba(255,255,255,0.08)" stroke="rgba(147,197,253,0.55)" />
            </svg>
            <div class="art-layer-card">OCR · AI ASSESSMENT · PLANNED</div>
          </div>`;
    }
  };

  const buildExternalActions = (project) => {
    const actions = [
      `<button type="button" class="project-btn project-btn-secondary" data-view-project="${esc(
        project.id
      )}">View Project</button>`
    ];
    if (project.githubUrl) {
      actions.push(
        `<a class="project-btn project-btn-secondary" href="${esc(
          project.githubUrl
        )}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      );
    }
    if (project.demoVideoUrl) {
      actions.push(
        `<button type="button" class="project-btn project-btn-secondary" data-open-project="${esc(
          project.id
        )}" data-focus-video="true">Watch Demo</button>`
      );
    }
    return actions.join("");
  };

  const renderBentoCard = (project, index) => {
    const statusText = esc(project.status || "In Progress");
    const hasDesc = Boolean(project.description && project.description.trim());
    const tags = Array.isArray(project.technologies) ? project.technologies : [];
    const numLabel = String(index + 1).padStart(2, "0");

    const previewHtml = project.previewImage
      ? `<img class="bento-preview-img" src="${esc(project.previewImage)}" alt="${esc(
          project.title
        )} preview" loading="lazy" />`
      : renderAbstractArtwork(project.id);

    const tagsHtml = tags.length
      ? `<div class="project-tags">${tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`
      : "";

    return `
      <article class="bento-card bento-card--${esc(project.id)}">
        <div class="bento-preview">
          <span class="project-status-badge">
            <span class="project-status-dot"></span>
            ${statusText}
          </span>
          ${project.featured ? '<span class="project-featured-badge">Featured</span>' : ""}
          ${previewHtml}
        </div>
        <div class="bento-body">
          <span class="bento-index">${esc(project.category || `PROJECT ${numLabel}`)}</span>
          <h3>${esc(project.title)}</h3>
          <p class="project-desc ${hasDesc ? "" : "project-desc--empty"}">
            ${
              hasDesc
                ? esc(project.description)
                : "Editable summary — add your project description in js/projects-data.js."
            }
          </p>
          ${tagsHtml}
          <div class="project-actions">
            <button type="button" class="project-btn project-btn-primary" data-open-project="${esc(
              project.id
            )}">
              <span>View Details</span>
              <span class="btn-arrow" aria-hidden="true">&rarr;</span>
            </button>
            ${buildExternalActions(project)}
          </div>
        </div>
      </article>
    `;
  };

  bentoContainer.innerHTML = projects.map((p, idx) => renderBentoCard(p, idx)).join("");

  // Scroll-triggered staggered reveal + 3D tilt + cursor glow
  const cards = Array.from(bentoContainer.querySelectorAll(".bento-card"));
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopQuery = window.matchMedia("(min-width: 901px)");

  if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = cards.indexOf(entry.target);
            entry.target.style.transitionDelay = `${Math.max(0, idx) * 85}ms`;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    cards.forEach((card) => observer.observe(card));
  }

  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (reducedMotionQuery.matches || !desktopQuery.matches) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      card.style.transitionDelay = "0ms";
      card.style.transform = `translateY(-4px) rotateX(${(-ny * 3).toFixed(2)}deg) rotateY(${(
        nx * 3.5
      ).toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // Project Details & Demo Video Modal
  const renderVideoBlock = (url) => {
    if (!url) return "";
    const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
    if (isDirectVideo) {
      return `<div class="project-modal-video" id="project-modal-video">
        <video src="${esc(url)}" controls preload="metadata"></video>
      </div>`;
    }
    return `<div class="project-modal-video" id="project-modal-video">
      <iframe src="${esc(url)}" title="Project demonstration video" allowfullscreen></iframe>
    </div>`;
  };

  const renderTextBlock = (title, value, fullWidth = false) => {
    const content =
      value && value.trim()
        ? `<p>${esc(value)}</p>`
        : `<p class="project-detail-empty">Space reserved — add ${esc(
            title.toLowerCase()
          )} in js/projects-data.js.</p>`;
    return `<section class="project-detail-block ${fullWidth ? "project-detail-block--full" : ""}">
      <h4>${esc(title)}</h4>
      ${content}
    </section>`;
  };

  const openModal = (projectId, focusVideo = false) => {
    const project = projects.find((p) => p.id === projectId);
    if (!project || !modal || !modalContent) return;

    const details = project.details || {};
    const techList = Array.isArray(project.technologies) ? project.technologies : [];
    const features = Array.isArray(project.features) ? project.features : [];
    const screenshots = Array.isArray(details.screenshots) ? details.screenshots : [];

    const externalModalLinks = [
      `<button type="button" class="project-btn project-btn-primary" data-view-project="${esc(
        project.id
      )}">View Project</button>`,
      project.githubUrl
        ? `<a class="project-btn project-btn-secondary" href="${esc(
            project.githubUrl
          )}" target="_blank" rel="noopener noreferrer">GitHub</a>`
        : ""
    ]
      .filter(Boolean)
      .join("");

    const techHtml = techList.length
      ? `<div class="project-tags">${techList.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`
      : `<p class="project-detail-empty">Technology stack will be added in js/projects-data.js.</p>`;

    const featuresHtml = features.length
      ? `<ul>${features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`
      : `<p class="project-detail-empty">Features will be added in js/projects-data.js.</p>`;

    const screenshotsHtml = screenshots.length
      ? `<div class="project-screenshots-grid">${screenshots
          .map(
            (src, idx) =>
              `<img src="${esc(src)}" alt="${esc(project.title)} screenshot ${idx + 1}" loading="lazy" />`
          )
          .join("")}</div>`
      : `<p class="project-detail-empty">Project screenshots will be added once captures are ready.</p>`;

    modalContent.innerHTML = `
      <header class="project-modal-header">
        <span class="project-modal-status">
          <span class="project-status-dot"></span>
          ${esc(project.status || "In Progress")}
        </span>
        <h2 id="project-modal-title">${esc(project.title)}</h2>
        ${externalModalLinks ? `<div class="project-actions">${externalModalLinks}</div>` : ""}
      </header>
      ${renderVideoBlock(project.demoVideoUrl)}
      <div class="project-detail-grid">
        ${renderTextBlock("Project Overview", details.overview || project.description, true)}
        ${renderTextBlock("Problem Statement", details.problemStatement)}
        ${renderTextBlock("Solution", details.solution)}
        ${renderTextBlock("Technical Architecture", details.technicalApproach)}
        ${renderTextBlock("My Contribution", details.contribution)}
        <section class="project-detail-block">
          <h4>Current Development Status</h4>
          <p>${esc(project.status || "In Progress")} — Not yet deployed.</p>
        </section>
        <section class="project-detail-block">
          <h4>Repository &amp; Links</h4>
          <p class="project-detail-empty">${
            project.githubUrl || project.liveUrl || project.demoVideoUrl
              ? "Available via action buttons above."
              : "GitHub repository, live website, and demonstration video links will appear here once added."
          }</p>
        </section>
        <section class="project-detail-block project-detail-block--full">
          <h4>Technology Stack</h4>
          ${techHtml}
        </section>
        <section class="project-detail-block project-detail-block--full">
          <h4>Features</h4>
          ${featuresHtml}
        </section>
        <section class="project-detail-block project-detail-block--full">
          <h4>Project Screenshots</h4>
          ${screenshotsHtml}
        </section>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    if (focusVideo) {
      const videoBox = document.getElementById("project-modal-video");
      if (videoBox) {
        videoBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modalContent) modalContent.innerHTML = "";
  };

  let toastTimer = null;
  const showComingSoonToast = (projectTitle) => {
    let toast = document.getElementById("project-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "project-toast";
      toast.className = "project-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span class="project-status-dot" aria-hidden="true"></span><span><strong>Coming Soon:</strong> ${esc(
      projectTitle
    )} is not deployed yet.</span>`;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3400);
  };

  const handleViewProject = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;
    const url = typeof project.liveUrl === "string" ? project.liveUrl.trim() : "";
    if (url && /^https?:\/\//i.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      showComingSoonToast(project.title);
    }
  };

  document.getElementById("projects")?.addEventListener("click", (event) => {
    const viewTrigger = event.target.closest("[data-view-project]");
    if (viewTrigger) {
      handleViewProject(viewTrigger.dataset.viewProject);
      return;
    }
    const trigger = event.target.closest("[data-open-project]");
    if (trigger) {
      openModal(trigger.dataset.openProject, trigger.dataset.focusVideo === "true");
      return;
    }
    if (event.target.closest("[data-modal-close]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

/**
 * Renders Milestones & Recognition and Certifications & Learning from
 * window.PORTFOLIO_MILESTONES and window.PORTFOLIO_CERTIFICATIONS, plus modal preview.
 */
function initAchievementsSection() {
  const milestones = Array.isArray(window.PORTFOLIO_MILESTONES)
    ? window.PORTFOLIO_MILESTONES
    : [];
  const certifications = Array.isArray(window.PORTFOLIO_CERTIFICATIONS)
    ? window.PORTFOLIO_CERTIFICATIONS
    : [];

  const leadership = window.PORTFOLIO_LEADERSHIP || null;
  const leadershipContainer = document.getElementById("leadership-highlight");
  const milestonesGrid = document.getElementById("milestones-grid");
  const certsGrid = document.getElementById("certifications-grid");
  const modal = document.getElementById("certificate-modal");
  const modalContent = document.getElementById("certificate-modal-content");

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (ch) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[ch];
    });

  if (leadershipContainer && leadership) {
    const pointsHtml = Array.isArray(leadership.highlights)
      ? `<div class="leadership-points">${leadership.highlights
          .map((h) => `<span>${esc(h)}</span>`)
          .join("")}</div>`
      : "";
    const communityBtn = leadership.communityUrl
      ? `<div class="project-actions" style="margin-top: 1.25rem;">
           <a
             class="project-btn project-btn-primary"
             href="${esc(leadership.communityUrl)}"
             target="_blank"
             rel="noopener noreferrer"
           >
             <span>${esc(leadership.communityLabel || "Join Community")}</span>
             <span class="btn-arrow" aria-hidden="true">&rarr;</span>
           </a>
         </div>`
      : "";
    leadershipContainer.innerHTML = `
      <div class="leadership-top">
        <span class="leadership-role-pill">${esc(leadership.role)}</span>
        <span class="leadership-org">${esc(leadership.organization || "")}</span>
      </div>
      <h4>${esc(leadership.title)}</h4>
      <p class="leadership-summary">${esc(leadership.summary)}</p>
      ${pointsHtml}
      ${communityBtn}
    `;
  }

  if (milestonesGrid && milestones.length) {
    milestonesGrid.innerHTML = milestones
      .map((item) => {
        const dateHtml = item.date
          ? `<span class="milestone-date">${esc(item.date)}</span>`
          : `<span class="milestone-date">Documented</span>`;
        const linkHtml = item.linkUrl
          ? `<a class="milestone-link" href="${esc(
              item.linkUrl
            )}" target="_blank" rel="noopener noreferrer">${esc(
              item.linkLabel || "View Source"
            )} &rarr;</a>`
          : "";
        return `
          <article class="milestone-card">
            <div class="milestone-top">
              <span class="milestone-badge">${esc(item.category || "Milestone")}</span>
              ${dateHtml}
            </div>
            <h4>${esc(item.title)}</h4>
            <p class="milestone-org">${esc(item.organization || "")}</p>
            <p class="milestone-summary">${esc(item.summary || "")}</p>
            ${linkHtml}
          </article>
        `;
      })
      .join("");
  }

  if (certsGrid && certifications.length) {
    certsGrid.innerHTML = certifications
      .map((cert) => {
        const previewHtml = cert.imageUrl
          ? `<img src="${esc(cert.imageUrl)}" alt="${esc(cert.title)} certificate preview" loading="lazy" />`
          : `<div class="cert-seal" aria-hidden="true">
               <div class="cert-seal-ring">&#10022;</div>
               <span>Certificate Slot</span>
             </div>`;
        const metaParts = [cert.issuer || "Issuer editable", cert.date || "Date editable"];
        const verifyBtn = cert.credentialUrl
          ? `<a class="project-btn project-btn-secondary" href="${esc(
              cert.credentialUrl
            )}" target="_blank" rel="noopener noreferrer">Verify Credential</a>`
          : "";

        return `
          <article class="cert-card">
            <div class="cert-preview">${previewHtml}</div>
            <div class="cert-body">
              <h4>${esc(cert.title)}</h4>
              <p class="cert-meta">${esc(metaParts.join(" · "))}</p>
              <div class="cert-actions">
                <button type="button" class="project-btn project-btn-primary" data-open-cert="${esc(
                  cert.id
                )}">
                  <span>Preview</span>
                  <span class="btn-arrow" aria-hidden="true">&rarr;</span>
                </button>
                ${verifyBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Scroll-triggered staggered reveal
  const animatedCards = Array.from(
    document.querySelectorAll("#achievements .milestone-card, #achievements .cert-card")
  );
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    animatedCards.forEach((card) => card.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = animatedCards.indexOf(entry.target);
            entry.target.style.transitionDelay = `${Math.max(0, idx % 3) * 80}ms`;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    animatedCards.forEach((card) => observer.observe(card));
  }

  // Certificate modal
  const openCertModal = (certId) => {
    const cert = certifications.find((c) => c.id === certId);
    if (!cert || !modal || !modalContent) return;

    const imageBlock = cert.imageUrl
      ? `<img class="cert-modal-image" src="${esc(cert.imageUrl)}" alt="${esc(
          cert.title
        )} certificate" />`
      : `<p class="project-detail-empty">No certificate image added yet — add imageUrl in js/achievements-data.js.</p>`;

    const verifyLink = cert.credentialUrl
      ? `<div class="project-actions"><a class="project-btn project-btn-primary" href="${esc(
          cert.credentialUrl
        )}" target="_blank" rel="noopener noreferrer">Verify Credential &rarr;</a></div>`
      : "";

    modalContent.innerHTML = `
      <header class="project-modal-header">
        <span class="project-modal-status">
          <span class="project-status-dot"></span>
          Certification
        </span>
        <h2 id="certificate-modal-title">${esc(cert.title)}</h2>
        ${verifyLink}
      </header>
      ${imageBlock}
      <div class="project-detail-grid">
        <section class="project-detail-block">
          <h4>Issuing Organization</h4>
          <p class="${cert.issuer ? "" : "project-detail-empty"}">${
            cert.issuer ? esc(cert.issuer) : "Add issuing organization in js/achievements-data.js."
          }</p>
        </section>
        <section class="project-detail-block">
          <h4>Completion Date</h4>
          <p class="${cert.date ? "" : "project-detail-empty"}">${
            cert.date ? esc(cert.date) : "Add completion date in js/achievements-data.js."
          }</p>
        </section>
        <section class="project-detail-block project-detail-block--full">
          <h4>Notes &amp; Key Takeaways</h4>
          <p class="${cert.notes ? "" : "project-detail-empty"}">${
            cert.notes ? esc(cert.notes) : "Space reserved for certificate notes."
          }</p>
        </section>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeCertModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modalContent) modalContent.innerHTML = "";
  };

  document.getElementById("achievements")?.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-cert]");
    if (trigger) {
      openCertModal(trigger.dataset.openCert);
      return;
    }
    if (event.target.closest("[data-cert-close]")) {
      closeCertModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCertModal();
    }
  });
}

/**
 * Renders the Patents & Intellectual Property showcase (certificate + 3D model gallery)
 * and handles full-resolution lightbox inspection.
 */
function initPatentSection() {
  const patent = window.PORTFOLIO_PATENT;
  const container = document.getElementById("patent-showcase");
  const lightbox = document.getElementById("patent-lightbox");
  const lightboxContent = document.getElementById("patent-lightbox-content");

  if (!patent || !container) return;

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (ch) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[ch];
    });

  const certFrameHtml = patent.certificateImage
    ? `<img src="${esc(patent.certificateImage)}" alt="${esc(
        patent.title || "Design Patent Certificate"
      )}" loading="lazy" />`
    : `<div class="patent-cert-placeholder">
         <p>Certificate image slot ready — add your matching Design Patent certificate path to <code>certificateImage</code> in <code>js/achievements-data.js</code>.</p>
       </div>`;

  const certActionsHtml = patent.certificateImage
    ? `<button
         type="button"
         class="project-btn project-btn-primary"
         data-patent-zoom="${esc(patent.certificateImage)}"
         data-patent-caption="${esc(patent.title || "Design Patent Certificate")}"
       >
         <span>Enlarge Certificate</span>
         <span class="btn-arrow" aria-hidden="true">&rarr;</span>
       </button>
       <a
         href="${esc(patent.certificateImage)}"
         class="project-btn project-btn-secondary"
         download
       >
         Download Certificate
       </a>`
    : "";

  const factRow = (label, value, fallback) =>
    `<div><dt>${esc(label)}</dt><dd>${esc(value || fallback)}</dd></div>`;

  const models = Array.isArray(patent.models) ? patent.models : [];
  const modelsHtml = models
    .map(
      (model) => `
      <figure class="patent-model-card">
        <button
          type="button"
          class="patent-model-thumb"
          data-patent-zoom="${esc(model.src)}"
          data-patent-caption="${esc(model.caption)}"
          aria-label="Enlarge ${esc(model.caption)}"
        >
          <img src="${esc(model.src)}" alt="${esc(model.caption)}" loading="lazy" />
          <span class="patent-model-zoom">Zoom ↗</span>
        </button>
        <figcaption class="patent-model-caption">${esc(model.caption)}</figcaption>
      </figure>
    `
    )
    .join("");

  container.innerHTML = `
    <div class="patent-overview-grid">
      <div class="patent-cert-panel">
        <div class="patent-cert-frame">${certFrameHtml}</div>
        ${certActionsHtml ? `<div class="patent-cert-actions">${certActionsHtml}</div>` : ""}
      </div>

      <div class="patent-meta-panel">
        <span class="meta-kicker">${esc(patent.status || "Design Patent")}</span>
        <h3>${esc(patent.title || "Multi-Category Donation Kiosk (Design Title Editable)")}</h3>
        <p class="patent-meta-summary">${esc(patent.summary || "")}</p>
        <dl class="patent-facts">
          ${factRow("Design / Registration No.", patent.designNumber, "Add from certificate")}
          ${factRow("Registration Date", patent.registrationDate, "Add from certificate")}
          ${factRow("Issuing Authority", patent.issuingAuthority, "Add from certificate")}
          ${factRow("Patent Holder(s)", patent.holderName, "Add name as listed on certificate")}
        </dl>
      </div>
    </div>

    <div class="patent-models-header">
      <h3>3D Product Design Views</h3>
      <span>Click any view to inspect in high resolution</span>
    </div>
    <div class="patent-models-grid">${modelsHtml}</div>
  `;

  const openLightbox = (src, caption) => {
    if (!lightbox || !lightboxContent || !src) return;
    lightboxContent.innerHTML = `
      <img src="${esc(src)}" alt="${esc(caption)}" />
      <p id="patent-lightbox-caption" class="patent-lightbox-caption">${esc(caption)}</p>
    `;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lightboxContent) lightboxContent.innerHTML = "";
  };

  document.getElementById("patents")?.addEventListener("click", (event) => {
    const zoomBtn = event.target.closest("[data-patent-zoom]");
    if (zoomBtn) {
      openLightbox(zoomBtn.dataset.patentZoom, zoomBtn.dataset.patentCaption || "");
      return;
    }
    if (event.target.closest("[data-patent-close]")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
}
