const carousel = document.getElementById("carousel");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");
    const dotsContainer = document.getElementById("dots");

    let cards = carousel.children;
    let index = 1;

    // Clone first and last elements for infinite effect
    const firstClone = cards[0].cloneNode(true);
    const lastClone = cards[cards.length - 1].cloneNode(true);
    firstClone.id = "first-clone";
    lastClone.id = "last-clone";
    carousel.appendChild(firstClone);
    carousel.insertBefore(lastClone, carousel.firstChild);

    let cardWidth = cards[0].offsetWidth + 20;
    carousel.style.transform = `translateX(-${cardWidth * index}px)`;

    // Create dots
    const totalSlides = cards.length - 2;
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => {
        index = i + 1;
        moveToIndex();
      });
      dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll(".dot");

    function updateDots() {
      dots.forEach(dot => dot.classList.remove("active"));
      dots[index - 1]?.classList.add("active");
    }

    // function triggerFadeIn() {
    //   const visibleCards = document.querySelectorAll(".card");
    //   visibleCards.forEach(card => {
    //     card.style.animation = "none";
    //     card.offsetHeight; // force reflow
    //     card.style.animation = "fadeIn 0.6s ease forwards";
    //   });
    // }

    function updateCarousel() {
      cardWidth = carousel.querySelector(".card").offsetWidth + 20;
      carousel.style.transform = `translateX(-${index * cardWidth}px)`;
      updateDots();
      triggerFadeIn();
    }

    function moveNext() {
      if (index >= cards.length - 1) return;
      index++;
      carousel.style.transition = "transform 0.5s ease-in-out";
      updateCarousel();
    }

    function movePrev() {
      if (index <= 0) return;
      index--;
      carousel.style.transition = "transform 0.5s ease-in-out";
      updateCarousel();
    }

    function moveToIndex() {
      carousel.style.transition = "transform 0.5s ease-in-out";
      updateCarousel();
    }

    nextBtn.addEventListener("click", moveNext);
    prevBtn.addEventListener("click", movePrev);

    // Loop back smoothly
    carousel.addEventListener("transitionend", () => {
      if (cards[index].id === "first-clone") {
        carousel.style.transition = "none";
        index = 1;
        updateCarousel();
      }
      if (cards[index].id === "last-clone") {
        carousel.style.transition = "none";
        index = cards.length - 2;
        updateCarousel();
      }
    });

    // Auto-slide every 5s
    let autoSlide = setInterval(moveNext, 5000);

    // Swipe gestures
    let startX = 0;
    let endX = 0;

    carousel.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      clearInterval(autoSlide);
    });

    carousel.addEventListener("touchmove", (e) => {
      endX = e.touches[0].clientX;
    });

    carousel.addEventListener("touchend", () => {
      const threshold = 50;
      if (startX - endX > threshold) moveNext();
      else if (endX - startX > threshold) movePrev();
      autoSlide = setInterval(moveNext, 5000);
    });

    // Adjust on resize
    window.addEventListener("resize", () => {
      cardWidth = carousel.querySelector(".card").offsetWidth + 20;
      updateCarousel();
    });