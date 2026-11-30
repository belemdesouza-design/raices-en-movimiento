/* ==========================================================================
   Raíces en Movimiento — Lógica interactiva
   ========================================================================== */

const DANCES = {
  taquirari: {
    name: 'Taquirari del Oriente',
    region: 'Oriente Boliviano',
    compass: 'Compás alegre 2/4',
    origin:
      'Nacido en las tierras bajas y el oriente boliviano, su ritmo ágil y saltado celebra la música festiva, la naturaleza y el encuentro comunitario.',
    costume:
      'Se caracteriza por prendas frescas y coloridas: tipoy o falda amplia con flores y trenzas en las mujeres, y camisa blanca, pantalón claro y sombrero de saó en los varones.',
    fact:
      'Su nombre se asocia con la palabra «takirari», vinculada a la flecha, y sus pasos ligeros invitan a desplazarse en pareja y en grupo con mucha sonrisa.',
    svg: `
      <svg viewBox="0 0 360 250" width="100%" height="230" role="img" aria-label="Ilustración estilizada de vestimenta típica de Taquirari del Oriente">
        <rect width="360" height="250" rx="18" fill="#FFF4CC" />
        <circle cx="180" cy="125" r="78" fill="#FDE000" opacity="0.7" />
        <!-- Tipoy estilizado (izquierda) -->
        <g transform="translate(68, 42)">
          <path d="M24 38C24 28 72 28 72 38L88 158C64 166 32 166 8 158Z" fill="#FFFDF4" stroke="#240B7A" stroke-width="3" stroke-linejoin="round" />
          <path d="M16 128C36 135 60 135 80 128L84 144C60 152 36 152 12 144Z" fill="#F5532C" />
          <path d="M20 44C36 52 60 52 76 44" stroke="#F5532C" stroke-width="6" stroke-linecap="round" fill="none" />
          <circle cx="48" cy="84" r="9" fill="#FDE000" stroke="#240B7A" stroke-width="2.5" />
          <circle cx="34" cy="100" r="6" fill="#F5532C" />
          <circle cx="62" cy="100" r="6" fill="#F5532C" />
        </g>
        <!-- Sombrero de saó y pañuelo (derecha) -->
        <g transform="translate(192, 54)">
          <path d="M24 44C30 16 74 16 80 44Z" fill="#FDE000" stroke="#240B7A" stroke-width="3" stroke-linejoin="round" />
          <rect x="26" y="38" width="52" height="8" rx="3" fill="#F5532C" stroke="#240B7A" stroke-width="2.4" />
          <ellipse cx="52" cy="46" rx="48" ry="10" fill="#FDE000" stroke="#240B7A" stroke-width="3" />
          <!-- Pañuelo -->
          <path d="M24 88C46 78 72 88 86 116C66 132 42 132 22 114Z" fill="#F5532C" stroke="#240B7A" stroke-width="3" stroke-linejoin="round" />
          <circle cx="54" cy="106" r="6" fill="#FDE000" />
        </g>
      </svg>
    `
  },
  cueca: {
    name: 'Cueca Boliviana',
    region: 'Valles y Altiplano',
    compass: 'Compás elegante 6/8',
    origin:
      'Danza tradicional declarada patrimonio cultural, donde el diálogo en pareja combina picardía, elegancia, zapateo y vueltas al compás de guitarras y charangos.',
    costume:
      'Pollera colorida, manta con flecos y sombrero tradicional en la mujer; traje formal o poncho, pantalón oscuro y sombrero en el varón, siempre con el pañuelo blanco en alto.',
    fact:
      'El pañuelo blanco es el gran protagonista de la cueca: con sus giros en el aire expresa saludo, entusiasmo y cortesía durante todo el baile.',
    svg: `
      <svg viewBox="0 0 360 250" width="100%" height="230" role="img" aria-label="Ilustración estilizada de vestimenta y pañuelo de Cueca Boliviana">
        <rect width="360" height="250" rx="18" fill="#FFE9DF" />
        <circle cx="180" cy="125" r="78" fill="#FDE000" opacity="0.7" />
        <!-- Pollera y manta (izquierda) -->
        <g transform="translate(68, 48)">
          <path d="M30 40L66 40L96 146C68 156 28 156 2 146Z" fill="#F5532C" stroke="#240B7A" stroke-width="3" stroke-linejoin="round" />
          <path d="M10 124C36 132 62 132 88 124" stroke="#FDE000" stroke-width="6" stroke-linecap="round" fill="none" />
          <path d="M22 38C36 22 60 22 74 38L84 64C60 72 36 72 12 64Z" fill="#FFFDF4" stroke="#240B7A" stroke-width="3" stroke-linejoin="round" />
        </g>
        <!-- Pañuelo blanco en vuelo y sombrero (derecha) -->
        <g transform="translate(192, 48)">
          <path d="M24 38C28 14 70 14 74 38Z" fill="#240B7A" stroke="#240B7A" stroke-width="3" />
          <ellipse cx="49" cy="40" rx="38" ry="8" fill="#240B7A" />
          <rect x="26" y="32" width="46" height="6" rx="2" fill="#FDE000" />
          <path d="M18 78C46 62 78 72 90 98C70 124 34 128 14 102Z" fill="#FFFDF4" stroke="#240B7A" stroke-width="3" stroke-linejoin="round" />
          <path d="M30 92C48 86 64 92 74 104" stroke="#F5532C" stroke-width="3.5" stroke-linecap="round" fill="none" />
        </g>
      </svg>
    `
  },
  carnavalito: {
    name: 'Carnavalito',
    region: 'Tierras Bajas y Valles',
    compass: 'Ronda festiva 2/4',
    origin:
      'Baile colectivo y sumamente contagioso que se disfruta en rondas, filas y puentes, ideal para integrar a niños, padres y amigos en un mismo festejo.',
    costume:
      'Trajes luminosos con cintas de colores, faldas amplias para girar, sombreros adornados y telas frescas que acompañan el movimiento en grupo.',
    fact:
      'Una de sus figuras más divertidas es el «puente» o «trencito», donde todos pasan por debajo de los brazos levantados sin perder el ritmo.',
    svg: `
      <svg viewBox="0 0 360 250" width="100%" height="230" role="img" aria-label="Ilustración estilizada de cintas y vestimenta de Carnavalito">
        <rect width="360" height="250" rx="18" fill="#FFF4CC" />
        <circle cx="180" cy="125" r="78" fill="#F5532C" opacity="0.22" />
        <!-- Cintas festivas cruzadas -->
        <path d="M40 72C110 38 250 104 320 66" stroke="#F5532C" stroke-width="7" stroke-linecap="round" fill="none" />
        <path d="M40 100C120 132 240 56 320 98" stroke="#FDE000" stroke-width="7" stroke-linecap="round" fill="none" />
        <!-- Aro / sombrero con cintas -->
        <g transform="translate(122, 66)">
          <path d="M32 48C38 20 82 20 88 48Z" fill="#FFFDF4" stroke="#240B7A" stroke-width="3" stroke-linejoin="round" />
          <ellipse cx="60" cy="50" rx="48" ry="10" fill="#FDE000" stroke="#240B7A" stroke-width="3" />
          <path d="M22 54L12 118" stroke="#F5532C" stroke-width="6" stroke-linecap="round" />
          <path d="M44 58L40 124" stroke="#240B7A" stroke-width="6" stroke-linecap="round" />
          <path d="M76 58L82 124" stroke="#F5532C" stroke-width="6" stroke-linecap="round" />
          <path d="M98 54L110 118" stroke="#FDE000" stroke-width="6" stroke-linecap="round" />
        </g>
        <circle cx="76" cy="182" r="8" fill="#F5532C" />
        <circle cx="284" cy="182" r="8" fill="#240B7A" />
      </svg>
    `
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRhythmExplorer();
  initPreselectionLinks();
  initEnrollmentForm();
});

/* --------------------------------------------------------------------------
   Menú móvil desplegable
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.hidden = isExpanded;
  });

  mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* --------------------------------------------------------------------------
   Explorador interactivo de ritmos
   -------------------------------------------------------------------------- */
function initRhythmExplorer() {
  const tabs = document.querySelectorAll('.rhythm-tab');
  const regionEl = document.getElementById('danceBadgeRegion');
  const compassEl = document.getElementById('danceBadgeCompass');
  const titleEl = document.getElementById('danceTitle');
  const originEl = document.getElementById('danceOrigin');
  const costumeEl = document.getElementById('danceCostume');
  const factEl = document.getElementById('danceFact');
  const illustrationEl = document.getElementById('danceIllustration');
  const selectBtn = document.getElementById('danceSelectBtn');

  if (!tabs.length || !illustrationEl) return;

  const renderDance = (danceKey) => {
    const dance = DANCES[danceKey];
    if (!dance) return;

    tabs.forEach((tab) => {
      const isActive = tab.dataset.dance === danceKey;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    regionEl.textContent = dance.region;
    compassEl.textContent = dance.compass;
    titleEl.textContent = dance.name;
    originEl.textContent = dance.origin;
    costumeEl.textContent = dance.costume;
    factEl.textContent = dance.fact;
    illustrationEl.innerHTML = dance.svg;

    selectBtn.dataset.selectDance = dance.name;
    selectBtn.textContent = `Probar ${dance.name} en clase gratis →`;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderDance(tab.dataset.dance));
  });

  // Render inicial
  renderDance('taquirari');
}

/* --------------------------------------------------------------------------
   Preselección de grupo o baile hacia #inscripcion
   -------------------------------------------------------------------------- */
function initPreselectionLinks() {
  const formCard = document.getElementById('formCard');
  const enrollmentSection = document.getElementById('inscripcion');
  const danceSelectBtn = document.getElementById('danceSelectBtn');
  const groupBtns = document.querySelectorAll('.select-group-btn');

  const scrollAndHighlight = () => {
    resetConfirmationIfOpen();
    enrollmentSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    formCard.classList.remove('is-highlighted');
    // Forzar reflow breve para reiniciar la animación visual de enfoque
    void formCard.offsetWidth;
    formCard.classList.add('is-highlighted');
    window.setTimeout(() => formCard.classList.remove('is-highlighted'), 1400);
  };

  if (danceSelectBtn) {
    danceSelectBtn.addEventListener('click', () => {
      const chosenDance = danceSelectBtn.dataset.selectDance;
      const radio = document.querySelector(
        `input[name="dance"][value="${chosenDance}"]`
      );
      if (radio) radio.checked = true;
      scrollAndHighlight();
    });
  }

  groupBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenGroup = btn.dataset.group;
      const radio = document.querySelector(
        `input[name="group"][value="${chosenGroup}"]`
      );
      if (radio) radio.checked = true;
      scrollAndHighlight();
    });
  });
}

/* --------------------------------------------------------------------------
   Formulario de inscripción (confirmación visual de prueba + confeti)
   -------------------------------------------------------------------------- */
function resetConfirmationIfOpen() {
  const form = document.getElementById('enrollmentForm');
  const confirmationCard = document.getElementById('confirmationCard');
  if (form && confirmationCard && !confirmationCard.hidden) {
    confirmationCard.hidden = true;
    form.hidden = false;
  }
}

function initEnrollmentForm() {
  const form = document.getElementById('enrollmentForm');
  const errorEl = document.getElementById('formError');
  const confirmationCard = document.getElementById('confirmationCard');
  const confirmName = document.getElementById('confirmName');
  const confirmGroup = document.getElementById('confirmGroup');
  const confirmDance = document.getElementById('confirmDance');
  const resetBtn = document.getElementById('resetFormBtn');

  if (!form || !confirmationCard) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const selectedGroup = form.querySelector('input[name="group"]:checked')?.value;
    const selectedDance = form.querySelector('input[name="dance"]:checked')?.value;
    const studentName = form.studentName.value.trim();
    const whatsapp = form.whatsapp.value.trim();

    if (!studentName || studentName.length < 2) {
      showError('Por favor escribe el nombre del alumno o padre/madre.');
      form.studentName.focus();
      return;
    }

    const digitsOnly = whatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      showError('Por favor ingresa un número de WhatsApp válido (mínimo 7 dígitos).');
      form.whatsapp.focus();
      return;
    }

    errorEl.hidden = true;
    confirmName.textContent = studentName;
    confirmGroup.textContent = selectedGroup;
    confirmDance.textContent = selectedDance;

    form.hidden = true;
    confirmationCard.hidden = false;
    launchConfetti();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      errorEl.hidden = true;
      confirmationCard.hidden = true;
      form.hidden = false;
      form.studentName.focus();
    });
  }

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }
}

function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;

  container.innerHTML = '';
  const colors = ['#FDE000', '#F5532C', '#240B7A', '#FFF4CC'];

  for (let i = 0; i < 34; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(piece);
  }

  window.setTimeout(() => {
    container.innerHTML = '';
  }, 2100);
}
