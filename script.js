const sliders = document.querySelectorAll(".movie-slider");

sliders.forEach(function (slider) {
  let scrollDirection = 0;
  let animationFrame;

  slider.addEventListener("mousemove", function (e) {
    const rect = slider.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const edgeSize = 120;

    if (mouseX > rect.width - edgeSize) {
      scrollDirection = 1;
      startScrolling();
    } else if (mouseX < edgeSize) {
      scrollDirection = -1;
      startScrolling();
    } else {
      scrollDirection = 0;
      cancelAnimationFrame(animationFrame);
    }
  });

  slider.addEventListener("mouseleave", function () {
    scrollDirection = 0;
    cancelAnimationFrame(animationFrame);
  });

  function startScrolling() {
    cancelAnimationFrame(animationFrame);

    function scroll() {
      if (scrollDirection !== 0) {
        slider.scrollLeft += scrollDirection * 8;
        animationFrame = requestAnimationFrame(scroll);
      }
    }

    scroll();
  }
});

function showMovies() {
  const sliders = document.querySelectorAll(".movie-slider");

  sliders.forEach((slider) => {
    const position = slider.getBoundingClientRect();

    const isVisible =
      position.top < window.innerHeight - 100 &&
      position.bottom > 100;

    slider.classList.toggle("visible", isVisible);
  });
}

window.addEventListener("scroll", showMovies);
window.addEventListener("resize", showMovies);

showMovies();