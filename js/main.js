const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

function abrirWhatsappFijo() {
  const numeroUnico = "8442182767";

  const mensaje = encodeURIComponent("Hola, quiero realizar una consulta.");

  const urlWhatsapp = `https://wa.me/${numeroUnico}?text=${mensaje}`;

  window.open(urlWhatsapp, "_blank");
}

const socialBtn = document.getElementById("socialBtn");
const socialMenu = document.getElementById("socialMenu");

socialBtn.addEventListener("click", () => {
  socialMenu.classList.toggle("hidden");
  socialMenu.classList.toggle("flex");
});

const parallaxBackgrounds = document.querySelectorAll(".parallax-bg");

function parallax() {
  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;

  parallaxBackgrounds.forEach((bg) => {
    // Busca la sección padre que contiene a este fondo
    const parentSection = bg.closest("section");

    if (parentSection) {
      const sectionTop = parentSection.offsetTop;
      const sectionHeight = parentSection.offsetHeight;

      // Solo anima si la sección está cerca o visible en el viewport
      if (
        scrollY + viewportHeight > sectionTop &&
        scrollY < sectionTop + sectionHeight
      ) {
        // Calcula el scroll relativo a la sección
        const relativeScroll = scrollY - sectionTop;

        // Aplica la transformación basada en su propia posición
        bg.style.transform = `translate3d(0, ${relativeScroll * 0.3}px, 0)`;
      }
    }
  });

  requestAnimationFrame(parallax);
}

requestAnimationFrame(parallax);

document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const indicatorsContainer = document.getElementById("indicatorsContainer");

  // Verificación de seguridad en caso de que los elementos no existan en el HTML
  if (!track || !prevBtn || !nextBtn || !indicatorsContainer) return;

  const slides = track.children;
  const totalSlides = slides.length;
  let currentIndex = 0;
  let slideInterval;
  const TIME_PER_SLIDE = 5000;

  // 1. Crear los puntitos indicadores dinámicamente
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("button");
    dot.className = `w-3 h-3 rounded-full transition-all ${i === 0 ? "bg-white scale-125" : "bg-white/50 hover:bg-white/80"}`;
    dot.addEventListener("click", () => {
      goToSlide(i);
      resetTimer();
    });
    indicatorsContainer.appendChild(dot);
  }

  // 2. Función para mover el carrusel y actualizar puntitos
  function goToSlide(index) {
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Actualizar estados visuales de los puntitos
    Array.from(indicatorsContainer.children).forEach((dot, i) => {
      if (i === currentIndex) {
        dot.className =
          "w-3 h-3 rounded-full bg-white scale-125 transition-all";
      } else {
        dot.className =
          "w-3 h-3 rounded-full bg-white/50 hover:bg-white/80 transition-all";
      }
    });
  }

  // 3. Funciones para avanzar o retroceder
  function nextSlide() {
    let nextIndex = (currentIndex + 1) % totalSlides;
    goToSlide(nextIndex);
  }

  function prevSlide() {
    let prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    goToSlide(prevIndex);
  }

  // 4. Gestión del temporizador (Autoplay)
  function startTimer() {
    slideInterval = setInterval(nextSlide, TIME_PER_SLIDE);
  }

  function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
  }

  // Listeners de clics en botones laterales
  nextBtn.addEventListener("click", () => {
    nextSlide();
    resetTimer();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    resetTimer();
  });

  // Pausar la reproducción automática al pasar el mouse por encima
  const carouselContainer = track.parentElement;
  carouselContainer.addEventListener("mouseenter", () =>
    clearInterval(slideInterval),
  );
  //   carouselContainer.addEventListener('mouseleave', startTimer);
  carouselContainer.addEventListener("mouseleave", () => {
    clearInterval(slideInterval);
    startTimer();
  });
  // Iniciar automáticamente
  startTimer();
});

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

bgMusic.volume = 0.4;

musicBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicBtn.innerHTML = "🔊";
  } else {
    bgMusic.pause();
    musicBtn.innerHTML = "🔇";
  }
});
