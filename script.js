const counter = document.getElementById("counter");

const duration = 4000;
const startTime = performance.now();

function animateCounter(now) {
  const elapsed = now - startTime;
  const percentage = Math.min(elapsed / duration, 1);

  const value = Math.floor(percentage * 1000);
  counter.textContent = value + "%";

  if (percentage < 1) {
    requestAnimationFrame(animateCounter);
  } else {
    counter.textContent = "1000%";
    
    setTimeout(() => {
  const intro = document.getElementById("intro");
  intro.classList.add("lift");

  setTimeout(() => {
    intro.remove();
}, 2200);
}, 700);
  }
}

requestAnimationFrame(animateCounter);

const inquiryForm = document.getElementById("inquiry-form");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fields = inquiryForm.querySelectorAll("input, textarea");

    const name = fields[0].value.trim();
    const senderEmail = fields[1].value.trim();
    const subject = fields[2].value.trim();
    const message = fields[3].value.trim();

    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
      "Name / Production House: " + name +
      "\nEmail: " + senderEmail +
      "\n\nMessage:\n" + message
    );

    window.location.href =
      "mailto:vinayvicky25@gmail.com?subject=" +
      emailSubject + "&body=" + emailBody;
  });
}

/* BIDIRECTIONAL CINEMATIC SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(
    "section[id]:not(#home), #poster-wall, #contact-approach"
  );

  sections.forEach((section, index) => {
    section.classList.add("scroll-reveal");

    section.dataset.direction =
      index % 2 === 0 ? "left" : "right";
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const section = entry.target;
      const direction = section.dataset.direction;

      if (entry.isIntersecting) {
        section.classList.remove("from-left", "from-right");
        section.classList.add("visible");
      } else {
        section.classList.remove("visible");

        section.classList.add(
          direction === "left" ? "from-left" : "from-right"
        );
      }
    });
  }, {
    threshold: 0.12
  });

  sections.forEach((section) => {
    section.classList.add(
      section.dataset.direction === "left"
        ? "from-left"
        : "from-right"
    );

    observer.observe(section);
  });
});

/* STAGGERED CONTENT ANIMATION */

document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".home-content h1, .home-content p, " +
    ".about-page h1, .about-page h2, .about-page p, " +
    ".film-card, .upcoming-film, " +
    ".poster-item, .contact-detail, " +
    ".approach-column, .inquiry-column, " +
    ".contact-approach footer"
  );

  elements.forEach((element, index) => {
    element.classList.add("stagger-reveal");
    element.style.transitionDelay = `${(index % 5) * 0.13}s`;
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("element-visible");
      } else {
        entry.target.classList.remove("element-visible");
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach((element) => revealObserver.observe(element));
});

/* INTRO SOUND EFFECT TOGGLE */

const soundToggle = document.getElementById("soundToggle");

const introAudio = new Audio(
  "https://raw.githubusercontent.com/vinayvicky25-dotcom/vinay-portfolio-assets/main/intro_sound_effects.mp3"
);

introAudio.preload = "auto";
introAudio.loop = false;

let soundEnabled = false;

soundToggle.addEventListener("click", async () => {
  soundEnabled = !soundEnabled;

  if (soundEnabled) {
    soundToggle.textContent = "SFX: ON";

    try {
      introAudio.currentTime = 0;
      await introAudio.play();
    } catch (error) {
      soundEnabled = false;
      soundToggle.textContent = "SFX: OFF";
      console.error("Audio playback failed:", error);
    }
  } else {
    introAudio.pause();
    introAudio.currentTime = 0;
    soundToggle.textContent = "SFX: OFF";
  }
});

/* ALWAYS OPEN PORTFOLIO AT TOP */

if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname);
}

window.scrollTo(0, 0);