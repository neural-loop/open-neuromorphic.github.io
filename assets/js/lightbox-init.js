(function () {
  "use strict";

  let initialized = false;

  const initGLightbox = () => {
    if (initialized) return true;
    if (typeof GLightbox !== "undefined" && document.querySelector(".glightbox")) {
      GLightbox({
        selector: ".glightbox",
        touchNavigation: true,
        loop: true,
        zoomable: true,
      });
      initialized = true;
      return true;
    }
    return false;
  };

  const getTriggerCaptionNode = (trigger) => {
    const glightboxAttr = trigger.getAttribute("data-glightbox") || "";
    const descMatch = glightboxAttr.match(/description\s*:\s*([^;]+)/i);
    if (descMatch) {
      const ref = descMatch[1].trim();
      if (ref.startsWith(".")) {
        const descEl = document.querySelector(ref);
        if (descEl) return descEl.cloneNode(true);
      }
    }
    const inlineDesc = trigger.querySelector(".glightbox-desc");
    if (inlineDesc) return inlineDesc.cloneNode(true);
    const dataDesc = trigger.getAttribute("data-description");
    if (dataDesc) {
      const p = document.createElement("p");
      p.textContent = dataDesc;
      return p;
    }
    return null;
  };

  const attachFallbackLightbox = () => {
    if (initialized || !document.querySelector(".glightbox")) return;
    initialized = true;

    let overlay = null;
    let modalImg = null;
    let captionBox = null;
    let zoomed = false;

    const closeModal = () => {
      if (!overlay) return;
      overlay.classList.add("hidden");
      overlay.classList.remove("flex");
      document.body.style.overflow = "";
      zoomed = false;
      if (modalImg) {
        modalImg.classList.remove("scale-150", "cursor-zoom-out");
        modalImg.classList.add("cursor-zoom-in");
      }
    };

    const ensureModal = () => {
      if (overlay) return;
      overlay = document.createElement("div");
      overlay.className = "fixed inset-0 z-[120] hidden flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Image preview");

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.setAttribute("aria-label", "Close image preview");
      closeBtn.className = "absolute top-4 right-4 h-10 w-10 rounded-full bg-black/60 text-white text-2xl leading-none flex items-center justify-center hover:bg-black/80 cursor-pointer border border-white/20";
      closeBtn.textContent = "\u00d7";
      closeBtn.addEventListener("click", closeModal);

      const frame = document.createElement("div");
      frame.className = "max-h-[82vh] max-w-[92vw] overflow-auto flex items-center justify-center";

      modalImg = document.createElement("img");
      modalImg.className = "max-h-[80vh] max-w-[90vw] w-auto h-auto object-contain bg-[#fbfbfb] p-3 rounded shadow-2xl transition-transform duration-200 cursor-zoom-in";
      modalImg.addEventListener("click", (e) => {
        e.stopPropagation();
        zoomed = !zoomed;
        modalImg.classList.toggle("scale-150", zoomed);
        modalImg.classList.toggle("cursor-zoom-out", zoomed);
        modalImg.classList.toggle("cursor-zoom-in", !zoomed);
      });

      captionBox = document.createElement("div");
      captionBox.className = "hidden mt-3 max-w-3xl text-center text-sm text-gray-100 bg-[#474747] px-4 py-2 rounded";

      frame.appendChild(modalImg);
      overlay.appendChild(closeBtn);
      overlay.appendChild(frame);
      overlay.appendChild(captionBox);

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay || e.target === frame) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay && !overlay.classList.contains("hidden")) {
          closeModal();
        }
      });
      document.body.appendChild(overlay);
    };

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".glightbox");
      if (!trigger) return;
      const innerImg = trigger.tagName === "IMG" ? trigger : trigger.querySelector("img");
      const src = trigger.getAttribute("href") || (innerImg && (innerImg.currentSrc || innerImg.getAttribute("src"))) || "";
      if (!src) return;
      e.preventDefault();
      ensureModal();

      modalImg.src = src;
      modalImg.alt = (innerImg && innerImg.getAttribute("alt")) || trigger.getAttribute("data-title") || "";
      zoomed = false;
      modalImg.classList.remove("scale-150", "cursor-zoom-out");
      modalImg.classList.add("cursor-zoom-in");

      captionBox.textContent = "";
      const capNode = getTriggerCaptionNode(trigger);
      if (capNode) {
        capNode.className = "";
        captionBox.appendChild(capNode);
        captionBox.classList.remove("hidden");
      } else {
        captionBox.classList.add("hidden");
      }

      overlay.classList.remove("hidden");
      overlay.classList.add("flex");
      document.body.style.overflow = "hidden";
    });
  };

  const onReady = () => {
    if (!initGLightbox()) {
      window.addEventListener("load", () => {
        if (!initGLightbox()) {
          attachFallbackLightbox();
        }
      }, { once: true });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
