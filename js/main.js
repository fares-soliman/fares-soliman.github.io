// Play videos only while they are on screen, and pause them when scrolled away.
// Project videos use preload="none", so they are not downloaded until they
// first come into view (and never on mobile, where they are hidden).
(function () {
  const videos = document.querySelectorAll("video");

  if (!("IntersectionObserver" in window)) {
    videos.forEach(function (video) {
      video.play().catch(function () {});
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(function () {});
        } else if (!video.paused) {
          video.pause();
        }
      });
    },
    { rootMargin: "200px 0px" }
  );

  videos.forEach(function (video) {
    observer.observe(video);
  });
})();
