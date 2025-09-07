 document.addEventListener('DOMContentLoaded', () => {
      const cards = document.querySelectorAll('.card');
      const dots = document.querySelectorAll('.dot');
      const prevBtn = document.getElementById('prev-btn');
      const nextBtn = document.getElementById('next-btn');
      let currentCenterIndex = 2;
      let autoRotateInterval;

      // Initialize carousel
      updateCarousel();
      startAutoRotation();

      // Add event listeners to cards
      cards.forEach(card => {
        card.setAttribute("tabindex", "0");

        card.addEventListener('click', () => handleCardClick(card));
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') handleCardClick(card);
        });
        
        // Pause auto rotation on card focus
        card.addEventListener('mouseenter', pauseAutoRotation);
        card.addEventListener('mouseleave', startAutoRotation);
      });

      // Add event listeners to dots
      dots.forEach(dot => {
        dot.addEventListener('click', () => {
          currentCenterIndex = parseInt(dot.dataset.index);
          updateCarousel();
          resetAutoRotation();
        });
        
        // Pause auto rotation on dot hover
        dot.addEventListener('mouseenter', pauseAutoRotation);
        dot.addEventListener('mouseleave', startAutoRotation);
      });

      // Add event listeners to navigation buttons
      prevBtn.addEventListener('click', () => {
        goToPrevCard();
        resetAutoRotation();
      });
      
      nextBtn.addEventListener('click', () => {
        goToNextCard();
        resetAutoRotation();
      });
      
      // Pause auto rotation on button hover
      prevBtn.addEventListener('mouseenter', pauseAutoRotation);
      prevBtn.addEventListener('mouseleave', startAutoRotation);
      nextBtn.addEventListener('mouseenter', pauseAutoRotation);
      nextBtn.addEventListener('mouseleave', startAutoRotation);

      function handleCardClick(card) {
        const index = parseInt(card.dataset.index);
        if (index !== currentCenterIndex) {
          currentCenterIndex = index;
          updateCarousel();
          resetAutoRotation();
        } else {
          card.classList.toggle('flipped');
        }
      }

      function goToPrevCard() {
        currentCenterIndex = (currentCenterIndex - 1 + cards.length) % cards.length;
        updateCarousel();
      }

      function goToNextCard() {
        currentCenterIndex = (currentCenterIndex + 1) % cards.length;
        updateCarousel();
      }

      function updateCarousel() {
        // Update dots
        dots.forEach(dot => {
          dot.classList.toggle('active', parseInt(dot.dataset.index) === currentCenterIndex);
        });

        // Update cards
        cards.forEach(card => {
          card.classList.remove('card-center', 'card-left', 'card-right', 'card-far-left', 'card-far-right');
          const index = parseInt(card.dataset.index);
          let pos = index - currentCenterIndex;

          // Handle infinite looping
          if (pos > cards.length / 2) pos -= cards.length;
          if (pos < -cards.length / 2) pos += cards.length;

          if (pos === 0) card.classList.add('card-center');
          else if (pos === -1) card.classList.add('card-left');
          else if (pos === 1) card.classList.add('card-right');
          else if (pos === -2) card.classList.add('card-far-left');
          else if (pos === 2) card.classList.add('card-far-right');
        });
      }

      // Auto rotation functions
      function startAutoRotation() {
        if (autoRotateInterval) clearInterval(autoRotateInterval);
        autoRotateInterval = setInterval(() => {
          goToNextCard();
        }, 4000);
      }

      function pauseAutoRotation() {
        if (autoRotateInterval) {
          clearInterval(autoRotateInterval);
          autoRotateInterval = null;
        }
      }

      function resetAutoRotation() {
        pauseAutoRotation();
        startAutoRotation();
      }

      // Keyboard navigation
      document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
          goToPrevCard();
          resetAutoRotation();
        } else if (e.key === 'ArrowRight') {
          goToNextCard();
          resetAutoRotation();
        }
      });

      // Handle window resize
      window.addEventListener('resize', updateCarousel);
    });