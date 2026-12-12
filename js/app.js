const memories = [
  { category: "ramirez", label: "Ramírez", title: "Un paisaje para recordar", text: "Hay lugares que se quedan con nosotros mucho después de haberlos visitado.", src: "img/ramirez/Captura de pantalla 2026-12-11 161252.webp", alt: "Karime en un paisaje de montaña" },
  { category: "ramirez", label: "Ramírez", title: "Un día para celebrar", text: "Pequeños detalles que hacen grande un momento.", src: "img/ramirez/Captura de pantalla 2026-12-11 160839.webp", alt: "Tarjeta de cumpleaños" },
  { category: "ramirez", label: "Aventura", title: "A donde nos lleve el viento", text: "La vida también se trata de animarse a mirar desde otra altura.", src: "img/ramirez/Captura de pantalla 2026-12-11 161145.webp", alt: "Personas realizando parapente" },
  { category: "ramirez", label: "Ramírez", title: "Mar, sol y vos", text: "Una postal que parece inventada, pero pasó.", src: "img/ramirez/Captura de pantalla 2026-12-11 161048.webp", alt: "Karime junto al mar" },
  { category: "ramirez", label: "Ramírez", title: "Una flor, el mar y una sonrisa", text: "Hay sonrisas que combinan con cualquier paisaje.", src: "img/ramirez/Captura de pantalla 2026-12-11 211129.webp", alt: "Karime con una flor amarilla en el pelo frente al mar" },
  { category: "ramirez", label: "Ramírez", title: "Una noche en el carrito", text: "Los planes más simples terminan siendo los más divertidos.", src: "img/ramirez/Captura de pantalla 2026-12-11 211220.webp", alt: "Karime sentada en un carrito de supermercado de noche tomando un frappé" },
  { category: "ramirez", label: "Ramírez", title: "Guiño cómplice", text: "Hay gestos que lo dicen todo.", src: "img/ramirez/Captura de pantalla 2026-12-11 211230.webp", alt: "Karime guiñando un ojo con un frappé en un carrito de supermercado" },
  { category: "ramirez", label: "Ramírez", title: "La luz de la tarde", text: "Una luz dorada que convierte un día cualquiera en algo especial.", src: "img/ramirez/Captura de pantalla 2026-12-11 211248.webp", alt: "Selfie de Karime con luz dorada de la tarde" },
  { category: "ramirez", label: "Ramírez", title: "Paz y buena vibra", text: "Con los pies en el mar, todo se acomoda.", src: "img/ramirez/Captura de pantalla 2026-12-11 211304.webp", alt: "Karime de espaldas en la orilla del mar haciendo el símbolo de paz, con un bote al fondo" },
  { category: "ramirez", label: "Ramírez", title: "Entre bugambilias", text: "Detenerse a oler las flores también es un plan.", src: "img/ramirez/Captura de pantalla 2026-12-11 211316.webp", alt: "Karime de perfil entre flores rosadas y rojas con un paisaje de fondo" },
  { category: "ramirez", label: "Ramírez", title: "Sonrisa sobre el pasto", text: "Hay tardes que solo piden quedarse quieta y sonreír.", src: "img/ramirez/Captura de pantalla 2026-12-11 211333.webp", alt: "Karime sonriendo recostada sobre el pasto" },
  { category: "ramirez", label: "Ramírez", title: "Mejores amigos de cuatro patas", text: "El cariño más sincero también tiene hocico.", src: "img/ramirez/Captura de pantalla 2026-12-11 211347.webp", alt: "Karime sonriendo con dos perros bulldog frente a un jardín con flores" },
  { category: "ramirez", label: "Ramírez", title: "Con la cabeza en las nubes", text: "Hay alegrías que se celebran en lo más alto.", src: "img/ramirez/Captura de pantalla 2026-12-11 212225.webp", alt: "Karime sonriendo con gorro y abrigo blanco en una montaña nevada, mostrando la mano a la cámara" },
  { category: "felipe", label: "Karime + Felipe", title: "Una escena de película", text: "Dos personas, una ciudad y un recuerdo que merece repetirse.", src: "img/felipe/Captura de pantalla 2026-12-11 160714.webp", alt: "Karime y Felipe besándose en una plaza" },
  { category: "felipe", label: "Karime + Felipe", title: "Reírse hasta el cansancio", text: "Los momentos más lindos no siempre salen serios.", src: "img/felipe/Captura de pantalla 2026-12-11 160725.webp", alt: "Karime y Felipe en una piscina de pelotas" },
  { category: "felipe", label: "Karime + Felipe", title: "Un frío compartido", text: "Cuando estar juntos alcanza para que cualquier paisaje sea cálido.", src: "img/felipe/Captura de pantalla 2026-12-11 160654.webp", alt: "Escena de pareja en un paisaje nevado" },
  { category: "felipe", label: "Karime + Felipe", title: "Abrazo de montaña", text: "Hay abrazos que también son una forma de llegar a casa.", src: "img/felipe/Captura de pantalla 2026-12-11 160705.webp", alt: "Karime y Felipe abrazados en la nieve" },
  { category: "felipe", label: "Karime + Felipe", title: "Mirar hacia adelante", text: "Un recuerdo para todo lo que todavía falta descubrir.", src: "img/felipe/Captura de pantalla 2026-12-11 160823.webp", alt: "Karime y Felipe contemplando las montañas" },
  { category: "felipe", label: "Karime + Felipe", title: "Un universo de luces", text: "Bajo un cielo de estrellas inventadas, lo más brillante eran ustedes dos.", src: "img/felipe/Captura de pantalla 2026-12-11 185526.webp", alt: "Felipe besando la mejilla de Karime en una sala con luces moradas" },
  { category: "felipe", label: "Karime + Felipe", title: "Beso con vista nocturna", text: "Hay noches que se guardan para siempre en un solo gesto.", src: "img/felipe/Captura de pantalla 2026-12-11 185539.webp", alt: "Felipe besando la mejilla de Karime de noche en una terraza" },
  { category: "felipe", label: "Karime + Felipe", title: "Viaje de ida, sonrisas de vuelta", text: "Cualquier trayecto es mejor con quien te hace reír.", src: "img/felipe/Captura de pantalla 2026-12-11 185551.webp", alt: "Karime y Felipe sonriendo dentro de un bus con ropa de invierno" },
  { category: "felipe", label: "Karime + Felipe", title: "Escondido entre las pelotas", text: "Hay juegos que solo se disfrutan de a dos.", src: "img/felipe/Captura de pantalla 2026-12-11 185608.webp", alt: "Karime sacando la lengua con Felipe asomándose entre pelotas rosas y rojas" },
  { category: "felipe", label: "Karime + Felipe", title: "Pico de pato oficial", text: "Los mejores recuerdos son los que no tienen pose seria.", src: "img/felipe/Captura de pantalla 2026-12-11 185622.webp", alt: "Karime y Felipe haciendo gesto de beso en una juguetería con una maqueta de Lego" },
  { category: "felipe", label: "Karime + Felipe", title: "Mejilla con mejilla", text: "Un día de sol y un lugar al que siempre van a querer volver.", src: "img/felipe/Captura de pantalla 2026-12-11 185636.webp", alt: "Karime y Felipe sonriendo juntos frente a un gran arco de ladrillo" },
  { category: "felipe", label: "Karime + Felipe", title: "Caminando juntos", text: "No importa el camino, mientras los pasos vayan en la misma dirección.", src: "img/felipe/Captura de pantalla 2026-12-11 185653.webp", alt: "Pies de Karime y Felipe caminando sobre un carril bici" },
  { category: "familia", label: "Familia", title: "Donde todo empieza", text: "Las raíces tienen muchas formas y todas se sienten cerca.", src: "img/familia/Captura de pantalla 2026-12-11 160850.webp", alt: "Celebración familiar" },
  { category: "familia", label: "Familia", title: "Una tarde en el agua", text: "La alegría compartida siempre encuentra una manera de aparecer.", src: "img/familia/Captura de pantalla 2026-12-11 161059.webp", alt: "Grupo de personas en el agua al atardecer" },
  { category: "familia", label: "Familia", title: "Risas en primer plano", text: "Una foto espontánea también puede convertirse en patrimonio.", src: "img/familia/Captura de pantalla 2026-12-11 161113.webp", alt: "Personas sonriendo para una foto" },
  { category: "familia", label: "Familia", title: "Miradores y compañía", text: "Siempre hay alguien para compartir la vista.", src: "img/familia/Captura de pantalla 2026-12-11 161215.webp", alt: "Personas en un paisaje de montaña" },
  { category: "felipe", label: "Karime + Felipe", title: "Un mensaje desde arriba", text: "La celebración también puede verse desde el cielo.", src: "img/felipe/Captura de pantalla 2026-12-11 161222.webp", alt: "Karime y Felipe junto a un mensaje de cumpleaños hecho con letras sobre el pasto, visto desde arriba" },
  { category: "familia", label: "Familia", title: "Una celebración abrazada", text: "Hay días que se sienten completos.", src: "img/familia/Captura de pantalla 2026-12-11 160857.webp", alt: "Abrazo durante una celebración" },
  { category: "familia", label: "Familia", title: "La foto que nos hace reír", text: "Toda historia necesita una escena imposible de explicar.", src: "img/familia/Captura de pantalla 2026-12-11 161237.webp", alt: "Foto divertida junto a una estatua" },
  { category: "familia", label: "Familia", title: "Enterrado en risas", text: "Hay recuerdos que se quedan pegados, como la arena.", src: "img/familia/Captura de pantalla 2026-12-11 161123.webp", alt: "Chico sonriendo con el cuerpo enterrado en la arena" },
  { category: "familia", label: "Familia", title: "Todos de blanco", text: "Cuando la familia se junta, cualquier noche se vuelve fiesta.", src: "img/familia/Captura de pantalla 2026-12-11 205615.webp", alt: "Grupo familiar vestido de blanco posando de noche frente a una escalinata" },
  { category: "familia", label: "Familia", title: "Un atardecer en silencio", text: "Hay momentos que dicen más sin una sola palabra.", src: "img/familia/Captura de pantalla 2026-12-11 205632.webp", alt: "Dos personas de espaldas mirando el atardecer desde el mar" },
  { category: "familia", label: "Familia", title: "A caballito al atardecer", text: "Cargarse entre todos también es una forma de ser familia.", src: "img/familia/Captura de pantalla 2026-12-11 205648.webp", alt: "Silueta de una persona cargando a otra sobre los hombros en el mar al atardecer" },
  { category: "familia", label: "Familia", title: "Una noche con flores", text: "A veces alcanzan unas flores y buena compañía.", src: "img/familia/Captura de pantalla 2026-12-11 205714.webp", alt: "Cuatro personas posando para una selfie de noche, dos con flores en el pelo" },
  { category: "familia", label: "Familia", title: "Rumbo a Tayrona", text: "Las mejores aventuras empiezan en la entrada.", src: "img/familia/Captura de pantalla 2026-12-11 205731.webp", alt: "Grupo familiar frente al cartel del Parque Nacional Natural Tayrona" },
  { category: "familia", label: "Familia", title: "Una playa para quedarse", text: "Hay lugares donde el tiempo se detiene.", src: "img/familia/Captura de pantalla 2026-12-11 205757.webp", alt: "Playa de aguas turquesa con grandes rocas y personas descansando en la arena" },
  { category: "familia", label: "Familia", title: "Navegando con flor en el pelo", text: "Hasta el paseo más corto se convierte en aventura.", src: "img/familia/Captura de pantalla 2026-12-11 205818.webp", alt: "Mujer con chaleco salvavidas y una flor en el pelo en una lancha frente a la costa" },
  { category: "familia", label: "Familia", title: "Enterrado hasta el cuello", text: "Nadie se salva de una buena broma en la playa.", src: "img/familia/Captura de pantalla 2026-12-11 205911.webp", alt: "Chico enterrando a otro en la arena mientras ambos sonríen" },
  { category: "familia", label: "Familia", title: "Capitán del bote", text: "Pedalear juntos también es avanzar.", src: "img/familia/Captura de pantalla 2026-12-11 210048.webp", alt: "Hombre con chaleco salvavidas en un bote de pedales sobre el mar" },
  { category: "familia", label: "Familia", title: "Salto sin miedo", text: "La vida se disfruta más cuando uno se anima a saltar.", src: "img/familia/Captura de pantalla 2026-12-11 210056.webp", alt: "Persona haciendo un clavado al mar frente a la costa" },
  { category: "otros", label: "Sin guion", title: "Una torta, muchas sonrisas", text: "Los cumpleaños se miden en abrazos, no en velitas.", src: "img/otros/Captura de pantalla 2026-12-11 160925.webp", alt: "Personas celebrando alrededor de una torta" },
  { category: "otros", label: "Sin guion", title: "Pies que se encuentran", text: "A veces una imagen mínima cuenta una historia enorme.", src: "img/otros/Captura de pantalla 2026-12-11 160633.webp", alt: "Dos pares de pies juntos" },
  { category: "otros", label: "Celebración", title: "Regalos y buenos deseos", text: "Otro instante para guardar en la caja de los días felices.", src: "img/otros/Captura de pantalla 2026-12-11 160903.webp", alt: "Celebración de cumpleaños con globos y regalos" },
  { category: "otros", label: "Sin guion", title: "La reacción lo dice todo", text: "Una colección de caras imposibles de olvidar.", src: "img/otros/Captura de pantalla 2026-12-11 160613.webp", alt: "Collage divertido de reacciones" },
  { category: "otros", label: "Celebración", title: "Un deseo compartido", text: "Que nunca falten motivos para pedir tres deseos más.", src: "img/otros/Captura de pantalla 2026-12-11 160919.webp", alt: "Personas junto a una torta de cumpleaños" },
  { category: "otros", label: "Sin guion", title: "La selfie del recuerdo", text: "Porque hasta una foto absurda puede volverse favorita.", src: "img/otros/Captura de pantalla 2026-12-11 160602.webp", alt: "Selfie divertida con amigos" },
  { category: "otros", label: "Sin guion", title: "Un amigo en la arena", text: "Hasta un gato sabe cuándo pedir cariño.", src: "img/otros/Captura de pantalla 2026-12-11 211156.webp", alt: "Gato atigrado con los ojos cerrados recibiendo una caricia sobre la arena" },
  { category: "otros", label: "Sin guion", title: "Lenguas afuera, cero filtros", text: "Con las amigas, la seriedad se queda en casa.", src: "img/otros/Captura de pantalla 2026-12-11 211630.webp", alt: "Dos amigas sacando la lengua en un bar con luces cálidas" },
  { category: "otros", label: "Sin guion", title: "El bigote de papa", text: "Los recuerdos de uniforme siempre traen una carcajada.", src: "img/otros/Captura de pantalla 2026-12-11 211642.webp", alt: "Dos amigas de uniforme, una con una papa frita como bigote" }
];

const galleryGrid = document.querySelector("#gallery-grid");
const dialog = document.querySelector("#photo-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogText = document.querySelector("#dialog-text");
const currentYear = document.querySelector("#current-year");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const backgroundAudio = document.querySelector("#background-audio");
const audioToggle = document.querySelector("#audio-toggle");
const audioIcon = audioToggle?.querySelector(".audio-icon");
const audioLabel = audioToggle?.querySelector(".audio-label");

function renderGallery(filter = "all") {
  if (!galleryGrid) return;
  const visibleMemories = filter === "all" ? memories : memories.filter((memory) => memory.category === filter);
  galleryGrid.innerHTML = visibleMemories.map((memory, index) => `
    <article class="photo-tile" data-category="${memory.category}" style="--tile-index:${index}">
      <img src="${memory.src}" alt="${memory.alt}" loading="lazy" />
      <button type="button" aria-label="Abrir: ${memory.title}" data-memory-index="${memories.indexOf(memory)}"></button>
    </article>
  `).join("");

  galleryGrid.querySelectorAll("[data-memory-index]").forEach((button) => {
    button.addEventListener("click", () => openMemory(Number(button.dataset.memoryIndex)));
  });

  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.gsap.fromTo(".photo-tile", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, stagger: .045, ease: "power2.out", clearProps: "transform" });
  }
}

function openMemory(index) {
  const memory = memories[index];
  if (!memory || !dialog) return;
  dialogImage.src = memory.src;
  dialogImage.alt = memory.alt;
  dialogCategory.textContent = memory.label;
  dialogTitle.textContent = memory.title;
  dialogText.textContent = memory.text;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function closeMemory() {
  if (!dialog) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

function setActiveFilter(filter) {
  document.querySelectorAll(".filter-button").forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderGallery(filter);
}

function setupFilters() {
  document.querySelectorAll("[data-filter]").forEach((control) => {
    control.addEventListener("click", () => {
      const filter = control.dataset.filter;
      if (control.classList.contains("filter-button")) setActiveFilter(filter);
      else {
        setActiveFilter(filter);
        document.querySelector("#galeria")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function setupNavigation() {
  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".main-nav a")];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-35% 0px -55%" });
  sections.forEach((section) => observer.observe(section));
}

function setupAudio() {
  if (!backgroundAudio || !audioToggle) return;
  backgroundAudio.volume = .65;

  const syncAudioControl = () => {
    const isPlaying = !backgroundAudio.paused && !backgroundAudio.ended;
    audioToggle.classList.toggle("is-playing", isPlaying);
    audioToggle.setAttribute("aria-pressed", String(isPlaying));
    audioToggle.setAttribute("aria-label", isPlaying ? "Pausar música" : "Activar música");
    if (audioIcon) audioIcon.textContent = isPlaying ? "Ⅱ" : "▶";
    if (audioLabel) audioLabel.textContent = isPlaying ? "Pausar música" : "Activar música";
  };

  audioToggle.addEventListener("click", async () => {
    try {
      if (backgroundAudio.paused) await backgroundAudio.play();
      else backgroundAudio.pause();
    } catch {
      audioToggle.setAttribute("aria-label", "No se pudo reproducir la música");
      if (audioLabel) audioLabel.textContent = "Audio no disponible";
    }
    syncAudioControl();
  });

  backgroundAudio.addEventListener("play", syncAudioControl);
  backgroundAudio.addEventListener("pause", syncAudioControl);
  backgroundAudio.addEventListener("ended", syncAudioControl);
  syncAudioControl();

  const startOnFirstInteraction = () => {
    backgroundAudio.play().then(() => {
      document.removeEventListener("pointerdown", startOnFirstInteraction);
      document.removeEventListener("keydown", startOnFirstInteraction);
    }).catch(() => {
      // Keep the explicit audio button available if playback still fails.
      syncAudioControl();
    });
  };

  document.addEventListener("pointerdown", startOnFirstInteraction, { once: true });
  document.addEventListener("keydown", startOnFirstInteraction, { once: true });
  backgroundAudio.play().catch(() => {
    // Browsers may block unmuted autoplay; the first interaction and button remain available.
    syncAudioControl();
  });
}

function setupDialog() {
  document.querySelector(".dialog-close")?.addEventListener("click", closeMemory);
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeMemory();
  });
}

function setupTilt() {
  const tiltCard = document.querySelector("[data-tilt]");
  if (!tiltCard || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  tiltCard.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const rect = tiltCard.getBoundingClientRect();
    const rotateY = ((event.clientX - rect.left) / rect.width - .5) * 7;
    const rotateX = ((event.clientY - rect.top) / rect.height - .5) * -7;
    tiltCard.style.transform = `rotate(2deg) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });
  tiltCard.addEventListener("pointerleave", () => { tiltCard.style.transform = "rotate(3deg)"; });
}

function setupEntrance() {
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.gsap.from("[data-animate=topbar]", { y: -25, opacity: 0, duration: .7, ease: "power3.out" });
  window.gsap.from("[data-animate=hero-copy] > *", { y: 24, opacity: 0, duration: .7, stagger: .1, delay: .15, ease: "power3.out" });
  window.gsap.from(".hero-card", { y: 45, opacity: 0, rotate: 10, duration: 1, delay: .25, ease: "back.out(1.5)" });
  window.gsap.from(".sphere-orbit, .hero-sticker, .hero-cloud", { scale: 0, opacity: 0, duration: .65, stagger: .1, delay: .65, ease: "back.out(1.8)" });
  window.gsap.from("[data-animate=hero-note]", { x: 20, opacity: 0, duration: .6, delay: .8, ease: "power2.out" });
  window.gsap.utils.toArray("[data-animate=message-card]").forEach((element) => {
    const reveal = window.gsap.from(element, { y: 35, opacity: 0, duration: .8, delay: .15, ease: "power2.out", paused: true });
    const observer = new IntersectionObserver((entries, currentObserver) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      reveal.play();
      currentObserver.disconnect();
    }, { threshold: .2 });
    observer.observe(element);
  });
}

function init() {
  currentYear.textContent = new Date().getFullYear();
  renderGallery();
  setupFilters();
  setupNavigation();
  setupAudio();
  setupDialog();
  setupTilt();
  setupEntrance();
}

init();
