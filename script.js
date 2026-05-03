const openVideoButton = document.getElementById("openVideoButton");
const closeVideoButton = document.getElementById("closeVideoButton");
const videoModal = document.getElementById("videoModal");
const loveVideo = document.getElementById("loveVideo");

openVideoButton.addEventListener("click", () => {
  videoModal.classList.add("show");

  setTimeout(() => {
    loveVideo.play().catch(() => {
      console.log("El navegador bloqueó la reproducción automática. La usuaria puede tocar play.");
    });
  }, 250);
});

closeVideoButton.addEventListener("click", closeVideo);

videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) {
    closeVideo();
  }
});

function closeVideo() {
  videoModal.classList.remove("show");
  loveVideo.pause();
  loveVideo.currentTime = 0;
}
