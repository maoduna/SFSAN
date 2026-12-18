// Keep the direct link usable without JavaScript or a web server.
if (location.protocol === "https:" || location.protocol === "http:") {
  for (const preview of document.querySelectorAll(".preview")) {
    preview.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const frame = document.createElement("iframe");
      frame.title = preview.getAttribute("aria-label");
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.src = "https://www.youtube-nocookie.com/embed/" + preview.pathname.slice(1)
        + "?autoplay=1&playsinline=1";
      preview.replaceWith(frame);
      frame.focus({ preventScroll: true });
    });
  }
}
