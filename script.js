/* ===============================
   RAED MASRI — VIDEO EDITOR PORTFOLIO
   Edit portfolio videos here
================================= */

const videos = [
  
  {
    title: "Coca-Cola Documentary Intro",
    year: "2025",
    category: "Brand History Documentary",
    description:
      "A brand-history intro inspired by premium business documentary pacing, built to make a familiar company story feel energetic and cinematic.",
    tags: ["Brand Documentary", "MagnatesMedia Style", "Motion Graphics", "Storytelling"],
    role: "Editing, pacing, transitions, sound design",
    deliverable: "40-second documentary intro",
    videoUrl: "https://youtu.be/HoCuOTET3kE",
    thumbnail: "assets/thumbs/magnatesmedia.png"
  },
  {
    title: "Devin Jatho Nexus Short-Form Edit",
    year: "2025",
    category: "Short-Form Business Reel",
    description:
      "A founder-style short-form edit designed to make the message around Nexus feel simple, credible, and easy to follow.",
    tags: ["Short-Form", "Business Reel", "Captions", "Founder Content"],
    role: "Editing, captions, b-roll support, pacing",
    deliverable: "Vertical short-form business reel",
    videoUrl: "https://youtube.com/shorts/Ly205gQryd8?feature=share",
    thumbnail: "assets/thumbs/nexus.png"
  },
  {
    title: "Sony Company Documentary Intro",
    year: "2025",
    category: "Brand History Documentary",
    description:
      "A long-form documentary intro about the history of Sony, edited with cinematic pacing, premium visuals, motion graphics, sound design, and a hook-driven structure built to make the company story feel sharp, modern, and engaging.",
    tags: ["Sony Documentary", "Company History", "Motion Graphics", "Cinematic Intro"],
    role: "Clean pacing, cinematic tone, polished graphics, and sound-led momentum.",
    deliverable: "Long-form documentary intro",
    videoUrl: "https://youtu.be/yqdNfS-IyPE",
    thumbnail: "assets/thumbs/sony.png"
  },
  {
    title: "ChatGPT Content Ideas Reel",
    year: "2025",
    category: "Short-Form Talking Head",
    description:
      "A talking-head educational reel edited with readable captions, quick cuts, and clean pacing to make the advice easier to understand.",
    tags: ["Talking Head", "ChatGPT Tips", "Captions", "Educational Reel"],
    role: "Editing, captions, emphasis, pacing",
    deliverable: "Vertical educational reel",
    videoUrl: "https://youtube.com/shorts/gV1Olh0LW4k?feature=share",
    thumbnail: "assets/thumbs/joseph.png"
  },
  {
    title: "Geopolitical Documentary Intro",
    year: "2025",
    category: "Documentary Intro",
    description:
      "A serious documentary-style intro edited with dark pacing, tension, and sound design to create curiosity around a geopolitical story.",
    tags: ["Documentary Intro", "Geopolitics", "Cinematic Editing", "Tension"],
    role: "Editing, dramatic pacing, sound design",
    deliverable: "40-second documentary intro",
    videoUrl: "https://youtu.be/yzAc5S0jFM0",
    thumbnail: "assets/thumbs/ali.png"
  },
   {
    title: "Engaging Podcast Short-Form Edit",
    year: "2025",
    category: "Podcast Short-Form",
    description:
      "A podcast clip transformed into a fast-paced short-form video using strong visual hooks, engaging captions, dynamic cuts, and supporting visuals designed to hold attention throughout the clip.",
    tags: ["Podcast Editing", "Short-Form", "Captions", "Retention Editing"],
    role: "Editing, captions, visual hooks, pacing, sound design",
    deliverable: "Vertical short-form podcast clip",
    videoUrl: "https://youtube.com/shorts/ToH13u74m5c?feature=share",
    thumbnail: "assets/thumbs/paul.png"
  },
  {
  title: "Jake Trinder VSL Editing Test",
  year: "2026",
  category: "VSL Business Content",
  description:
    "A VSL editing test created for Jake Trinder, built around clean pacing, strong visual storytelling, motion graphics, b-roll, and retention-focused editing to keep the sales message clear and engaging.",
  tags: ["VSL Editing", "Business Content", "Retention Editing", "Motion Graphics"],
  role: "Editing, pacing, motion graphics, b-roll, sound design",
  deliverable: "Long-form VSL editing test",
  videoUrl: "https://youtu.be/DBBstNLWZSo",
  thumbnail: "assets/thumbs/jake-trinder-vsl.png"
  },
  {
    title: "Business Creator Style Edit",
    year: "2025",
    category: "Creator Business Content",
    description:
      "A clean creator-style edit using sharp cuts, simple motion, and visual emphasis to make business content feel premium and clear.",
    tags: ["Creator Edit", "Business Content", "Clean Pacing", "Visual Emphasis"],
    role: "Editing, pacing, visual emphasis, motion",
    deliverable: "Creator-style business edit",
    videoUrl: "https://youtu.be/eVSa5ZIr8hI",
    thumbnail: "assets/thumbs/kallaway.png"
  },
  {
    title: "ChatGPT Documentary Intro",
    year: "2025",
    category: "AI Company Documentary",
    description:
      "A cinematic intro that makes a complex AI company story feel clear, dramatic, and worth watching from the first seconds.",
    tags: ["AI Documentary", "Company History", "Cinematic Intro", "Sound Design"],
    role: "Editing, sound design, pacing, motion graphics",
    deliverable: "20-second documentary intro",
    videoUrl: "https://youtu.be/WjGbXnCPxpk",
    thumbnail: "assets/thumbs/chatgpt.png"
  },
  {
    title: "How to Handle Video Editing Clients",
    year: "2025",
    category: "Short-Form Editor Education",
    description:
      "A short-form educational reel featuring Joseph explaining how to deal with a video editing client, edited with strong pacing, clean captions, visual emphasis, and a clear structure that makes the advice easy to follow.",
    tags: ["Video Editing Tips", "Client Advice", "Short-Form", "Captions"],
    role: "Strong pacing, clean captions, visual emphasis, and message structure.",
    deliverable: "Vertical short-form educational reel.",
    videoUrl: "https://youtube.com/shorts/6A_yA-L0hLk?feature=share",
    thumbnail: "assets/thumbs/joseph2.png"
  },
  {
    title: "Alex Hormozi Sales Technique",
    year: "2025",
    category: "Short-Form Business Reel",
    description:
      "A short-form business edit featuring Joseph breaking down an Alex Hormozi sales technique, using Apple-inspired motion graphics, clean typography, and dynamic visual transitions to keep the explanation engaging and easy to follow.",
    tags: ["Sales Content", "Apple Style", "Motion Graphics", "Short-Form"],
    role: "Editing, Apple-style animations, motion graphics, pacing, sound design",
    deliverable: "Vertical short-form educational reel",
    videoUrl: "https://youtube.com/shorts/8mq9RNZU5tw?feature=share",
    thumbnail: "assets/thumbs/hormozi.png"
  }
];

const selectors = {
  videoGrid: "#videoGrid",
  modal: "#videoModal",
  videoFrame: "#videoFrame",
  closeModal: "[data-close-modal]",
  navToggle: "[data-nav-toggle]",
  nav: "[data-nav]",
  year: "#year",
  reveal: ".reveal"
};

const videoGrid = document.querySelector(selectors.videoGrid);
const modal = document.querySelector(selectors.modal);
const videoFrame = document.querySelector(selectors.videoFrame);
const closeButtons = document.querySelectorAll(selectors.closeModal);
const navToggle = document.querySelector(selectors.navToggle);
const nav = document.querySelector(selectors.nav);
const yearElement = document.querySelector(selectors.year);

let previouslyFocusedElement = null;

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isSelfHostedVideo(src) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);
}

function getVideoType(src) {
  if (/\.webm(\?.*)?$/i.test(src)) return "video/webm";
  if (/\.ogg(\?.*)?$/i.test(src)) return "video/ogg";
  return "video/mp4";
}

function getPlayableSource(video) {
  return video.videoUrl || video.videoFile || "";
}

function isYouTubeUrl(src) {
  return /youtube\.com|youtu\.be/i.test(src);
}

function getYouTubeVideoId(src) {
  if (!src || typeof src !== "string") return null;

  try {
    const url = new URL(src);

    if (url.hostname.includes("youtube.com")) {
      if (url.pathname.startsWith("/embed/")) {
        return url.pathname.split("/embed/")[1]?.split("/")[0] || null;
      }

      if (url.pathname.startsWith("/shorts/")) {
        return url.pathname.split("/shorts/")[1]?.split("/")[0] || null;
      }

      if (url.pathname.startsWith("/watch")) {
        return url.searchParams.get("v");
      }
    }

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "").split("?")[0] || null;
    }
  } catch {
    const match = src.match(/(?:v=|\/embed\/|youtu\.be\/|\/shorts\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  return null;
}

function getYouTubeWatchUrl(src) {
  const videoId = getYouTubeVideoId(src);
  return videoId ? `https://www.youtube.com/watch?v=${videoId}` : src;
}

function getEmbedUrl(src) {
  if (!isYouTubeUrl(src)) {
    return src;
  }

  const videoId = getYouTubeVideoId(src);

  if (!videoId) {
    return src;
  }

  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1"
  });

  if (window.location.origin && window.location.origin !== "null") {
    params.set("origin", window.location.origin);
  }

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function createVideoCard(video) {
  const article = document.createElement("article");
  article.className = "video-card reveal";

  const title = escapeHTML(video.title);
  const source = getPlayableSource(video);
  const escapedSource = escapeHTML(source);
  const thumbnail = escapeHTML(video.thumbnail);
  const category = escapeHTML(video.category);
  const year = escapeHTML(video.year);
  const description = escapeHTML(video.description);

  const thumbnailMarkup = video.videoFile
    ? `
      <video muted loop playsinline preload="metadata" poster="${thumbnail}" class="video-thumb-video">
        <source src="${escapeHTML(video.videoFile)}" type="${getVideoType(video.videoFile)}" />
      </video>
    `
    : `<img src="${thumbnail}" alt="${title} thumbnail" loading="lazy" />`;

  const tagsMarkup = video.tags
    .map(tag => `<span>${escapeHTML(tag)}</span>`)
    .join("");

  article.innerHTML = `
    <div class="video-thumb" data-video="${escapedSource}" role="button" tabindex="0" aria-label="Play ${title}">
      ${thumbnailMarkup}
      <button class="play-btn" type="button" aria-label="Play ${title}">
        <span aria-hidden="true">▶</span>
      </button>
    </div>

    <div class="video-info">
      <div class="video-meta" aria-label="Project details">
        <span>${category}</span>
        <span>${year}</span>
      </div>

      <h3>${title}</h3>
      <p>${description}</p>

      <div class="project-mini-details">
        <div>
          <strong>Role</strong>
          <span>${escapeHTML(video.role)}</span>
        </div>
        <div>
          <strong>Deliverable</strong>
          <span>${escapeHTML(video.deliverable)}</span>
        </div>
      </div>

      <div class="video-tags" aria-label="Project skills">
        ${tagsMarkup}
      </div>

      <button class="btn btn-secondary watch-link" data-video="${escapedSource}" type="button">
        Watch Edit
      </button>
    </div>
  `;

  return article;
}

function renderVideos() {
  if (!videoGrid) return;

  const fragment = document.createDocumentFragment();

  videos.forEach(video => {
    fragment.appendChild(createVideoCard(video));
  });

  videoGrid.innerHTML = "";
  videoGrid.appendChild(fragment);
}

function setModalTitle(src) {
  const modalTitle = document.querySelector("#modalTitle");
  if (!modalTitle) return;

  const matchingVideo = videos.find(video => getPlayableSource(video) === src);
  modalTitle.textContent = matchingVideo ? matchingVideo.title : "Portfolio video";
}

function openModal(src) {
  if (!modal || !videoFrame || !src) return;

  previouslyFocusedElement = document.activeElement;
  setModalTitle(src);

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  if (isSelfHostedVideo(src)) {
    videoFrame.innerHTML = `
      <video controls autoplay playsinline preload="metadata">
        <source src="${escapeHTML(src)}" type="${getVideoType(src)}" />
        Your browser does not support the video tag.
      </video>
    `;
  } else if (isYouTubeUrl(src)) {
    const embedUrl = getEmbedUrl(src);
    const watchUrl = getYouTubeWatchUrl(src);

    videoFrame.innerHTML = `
      <iframe
        src="${escapeHTML(embedUrl)}"
        title="Portfolio video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen>
      </iframe>

      <a
        class="youtube-fallback-link"
        href="${escapeHTML(watchUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open this video on YouTube">
        Open on YouTube
      </a>
    `;
  } else {
    videoFrame.innerHTML = `
      <iframe
        src="${escapeHTML(src)}"
        title="Portfolio video player"
        allow="autoplay; fullscreen; picture-in-picture"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen>
      </iframe>
    `;
  }

  const closeButton = modal.querySelector("[data-close-modal]");
  closeButton?.focus();
}

function closeModal() {
  if (!modal || !videoFrame || !modal.classList.contains("is-open")) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  videoFrame.innerHTML = "";

  if (previouslyFocusedElement instanceof HTMLElement) {
    previouslyFocusedElement.focus();
  }

  previouslyFocusedElement = null;
}

function handleVideoTrigger(event) {
  const trigger = event.target.closest("[data-video]");
  if (!trigger) return;

  event.preventDefault();
  openModal(trigger.dataset.video);
}

function handleVideoKeyboard(event) {
  const trigger = event.target.closest?.("[data-video]");
  if (!trigger) return;

  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openModal(trigger.dataset.video);
  }
}

function setupThumbnailPreviews() {
  document.querySelectorAll(".video-thumb").forEach(thumb => {
    const previewVideo = thumb.querySelector("video");
    if (!previewVideo) return;

    thumb.addEventListener("mouseenter", () => {
      previewVideo.play().catch(() => {});
    });

    thumb.addEventListener("mouseleave", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });

    thumb.addEventListener("focusin", () => {
      previewVideo.play().catch(() => {});
    });

    thumb.addEventListener("focusout", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });
  });
}

function toggleNavigation() {
  if (!nav || !navToggle) return;

  const isOpen = nav.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

function closeNavigation() {
  if (!nav || !navToggle) return;

  nav.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
}

function setupNavigation() {
  if (!nav || !navToggle) return;

  navToggle.addEventListener("click", toggleNavigation);

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("click", event => {
    const clickedInsideNav = nav.contains(event.target);
    const clickedToggle = navToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle) {
      closeNavigation();
    }
  });
}

function setupModalEvents() {
  document.addEventListener("click", handleVideoTrigger);
  document.addEventListener("keydown", handleVideoKeyboard);

  closeButtons.forEach(button => {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
      closeNavigation();
    }
  });
}

function setupRevealAnimations() {
  const reveals = document.querySelectorAll(selectors.reveal);

  if (!("IntersectionObserver" in window)) {
    reveals.forEach(element => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  reveals.forEach(element => observer.observe(element));
}

function setCurrentYear() {
  if (!yearElement) return;
  yearElement.textContent = new Date().getFullYear();
}

function init() {
  renderVideos();
  setupThumbnailPreviews();
  setupNavigation();
  setupModalEvents();
  setupRevealAnimations();
  setCurrentYear();
}

document.addEventListener("DOMContentLoaded", init);
