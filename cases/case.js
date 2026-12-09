(() => {
  // Медиа в кейсах — только просмотр: без контекстного меню и перетаскивания.
  document.querySelectorAll(".media-lock, .shot, .hero-strip figure, .screen").forEach((el) => {
    el.addEventListener("contextmenu", (event) => event.preventDefault());
  });

  document.querySelectorAll("img, video").forEach((el) => {
    el.setAttribute("draggable", "false");
  });

  // Одновременно играет только один ролик.
  const videos = [...document.querySelectorAll("video")];
  videos.forEach((video) => {
    video.addEventListener("play", () => {
      videos.forEach((other) => {
        if (other !== video && !other.paused) other.pause();
      });
    });
  });
})();
