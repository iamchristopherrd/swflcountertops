const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false');
  nav?.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 820) closeMenu(); });

const spanishTranslations = new Map([
  ['Skip to content', 'Saltar al contenido'],
  ['Custom fabrication & installation across Southwest Florida', 'Fabricación e instalación personalizada en el suroeste de Florida'],
  ['Materials', 'Materiales'], ['Services', 'Servicios'], ['Gallery', 'Galería'],
  ['Our process', 'Nuestro proceso'], ['Service area', 'Área de servicio'], ['Free estimate', 'Estimado gratis'],
  ['Kitchen · Bath · Outdoor', 'Cocina · Baño · Exterior'],
  ['Stone surfaces that make the whole space feel finished.', 'Superficies de piedra que hacen que todo el espacio se sienta completo.'],
  ['Custom quartz, granite, marble and quartzite countertops—measured, fabricated and installed for homes across Southwest Florida.', 'Topes personalizados de cuarzo, granito, mármol y cuarcita, medidos, fabricados e instalados para hogares del suroeste de Florida.'],
  ['Request a free estimate', 'Solicitar estimado gratis'], ['Call (239) 766-1001', 'Llamar al (239) 766-1001'],
  ['Free estimates', 'Estimados gratis'], ['Licensed & insured', 'Licenciados y asegurados'], ['Direct communication', 'Comunicación directa'], ['Explore', 'Explorar'],
  ['Kitchens', 'Cocinas'], ['Islands, perimeter & backsplash', 'Islas, perímetros y salpicaderos'],
  ['Bathrooms', 'Baños'], ['Vanities, walls & shower details', 'Tocadores, paredes y detalles de ducha'],
  ['Outdoor spaces', 'Espacios exteriores'], ['Durable surfaces for Florida living', 'Superficies duraderas para el estilo de vida de Florida'],
  ['Custom work', 'Trabajo personalizado'], ['Fabrication shaped to your space', 'Fabricación adaptada a su espacio'],
  ['Find your surface', 'Encuentre su superficie'], ['Materials selected around how you live.', 'Materiales seleccionados según su estilo de vida.'],
  ['Every material has a different personality, maintenance level and performance profile. We help you compare the right options for your space, style and budget.', 'Cada material tiene una personalidad, mantenimiento y rendimiento diferentes. Le ayudamos a comparar las mejores opciones para su espacio, estilo y presupuesto.'],
  ['Polished & practical', 'Pulido y práctico'], ['Designed for daily life', 'Diseñado para la vida diaria'],
  ['Engineered quartz offers consistent color, a nonporous surface and broad design flexibility. It is a strong choice for busy kitchens and clean, contemporary bathrooms.', 'El cuarzo ofrece color uniforme, una superficie no porosa y gran flexibilidad de diseño. Es una excelente opción para cocinas de uso frecuente y baños contemporáneos.'],
  ['Low routine maintenance', 'Bajo mantenimiento'], ['Wide range of colors and patterns', 'Amplia variedad de colores y diseños'], ['Great for kitchens and vanities', 'Ideal para cocinas y tocadores'], ['Ask about quartz options', 'Pregunte por opciones de cuarzo'],
  ['Natural character', 'Carácter natural'], ['No two slabs are exactly alike', 'No hay dos losas exactamente iguales'],
  ['Granite brings organic movement and lasting performance. Natural variation makes every installation feel distinctive.', 'El granito aporta movimiento orgánico y rendimiento duradero. Su variación natural hace que cada instalación sea única.'],
  ['Unique natural patterning', 'Diseños naturales únicos'], ['Excellent heat resistance', 'Excelente resistencia al calor'], ['Indoor and selected outdoor uses', 'Para interiores y ciertos espacios exteriores'], ['Ask about granite options', 'Pregunte por opciones de granito'],
  ['Timeless beauty', 'Belleza atemporal'], ['Classic movement and elegance', 'Movimiento clásico y elegancia'],
  ['Marble is prized for its soft veining and luminous depth. We explain the natural patina and care expectations before you choose it.', 'El mármol es apreciado por sus vetas suaves y profundidad luminosa. Le explicamos su pátina natural y los cuidados necesarios antes de elegirlo.'],
  ['One-of-a-kind veining', 'Vetas únicas'], ['Elegant statement surfaces', 'Superficies elegantes y llamativas'], ['Best for clients comfortable with natural wear', 'Ideal para quienes valoran el desgaste natural'], ['Ask about marble options', 'Pregunte por opciones de mármol'],
  ['Natural strength', 'Resistencia natural'], ['Dramatic stone with real depth', 'Piedra impactante con profundidad real'],
  ['Quartzite combines naturally formed movement with a durable surface. It is ideal when you want a high-end, distinctive centerpiece.', 'La cuarcita combina movimiento natural con una superficie duradera. Es ideal para crear una pieza central exclusiva y de alta gama.'],
  ['Natural stone variation', 'Variación de piedra natural'], ['Strong visual movement', 'Movimiento visual impactante'], ['Excellent for feature islands', 'Excelente para islas protagonistas'], ['Ask about quartzite options', 'Pregunte por opciones de cuarcita'],
  ['Built around your project', 'Construido alrededor de su proyecto'], ['One team from measurement to installation.', 'Un solo equipo desde la medición hasta la instalación.'],
  ['Whether you are refreshing a vanity or completing a full kitchen, we coordinate the stone work with clear next steps and careful attention to fit.', 'Ya sea que renueve un tocador o complete una cocina, coordinamos el trabajo de piedra con pasos claros y atención cuidadosa al ajuste.'],
  ['Kitchen countertops', 'Topes de cocina'], ['Perimeter counters, islands, waterfall panels and full-height stone backsplash options tailored to your layout.', 'Topes perimetrales, islas, paneles tipo cascada y salpicaderos de piedra de altura completa adaptados a su diseño.'],
  ['Bathroom vanities', 'Tocadores de baño'], ['Single and double vanities, sink cutouts, backsplashes and coordinated stone details for a finished bathroom.', 'Tocadores sencillos y dobles, cortes para lavamanos, salpicaderos y detalles de piedra coordinados para un baño completo.'],
  ['Outdoor countertops', 'Topes para exteriores'], ['Material guidance and fabrication for covered outdoor kitchens, grill areas and Florida entertaining spaces.', 'Asesoría de materiales y fabricación para cocinas exteriores cubiertas, áreas de parrilla y espacios de entretenimiento en Florida.'],
  ['Custom fabrication', 'Fabricación personalizada'], ['Precision cuts, edge profiles, sink and cooktop openings, seams and special details designed around your project.', 'Cortes de precisión, perfiles de borde, aberturas para fregaderos y estufas, uniones y detalles especiales diseñados para su proyecto.'],
  ['Project inspiration', 'Inspiración para proyectos'], ['Imagine what your space can become.', 'Imagine en qué puede convertirse su espacio.'],
  ['Explore ideas for kitchens, bathrooms and outdoor living. For current work and installation updates, visit our Instagram.', 'Explore ideas para cocinas, baños y espacios exteriores. Para ver trabajos actuales y nuevas instalaciones, visite nuestro Instagram.'],
  ['View @swflcountertops', 'Ver @swflcountertops'], ['Warm modern kitchen', 'Cocina moderna y cálida'], ['Waterfall island · full backsplash', 'Isla tipo cascada · salpicadero completo'],
  ['Hotel-inspired bathroom', 'Baño inspirado en hotel'], ['Vanity · wall cladding', 'Tocador · revestimiento de pared'], ['Florida outdoor living', 'Vida exterior en Florida'], ['Grill station · entertaining island', 'Área de parrilla · isla para reuniones'],
  ['Built to fit', 'Hecho a la medida'], ['Measurement · fabrication detail', 'Medición · detalle de fabricación'],
  ['Images shown are design inspiration. Ask to see current project photos and material availability.', 'Las imágenes son inspiración de diseño. Solicite fotos de proyectos actuales y disponibilidad de materiales.'],
  ['A clear path forward', 'Un proceso claro'], ['From the first idea to the final wipe-down.', 'Desde la primera idea hasta la limpieza final.'],
  ['We keep the process easy to follow and confirm project details with you before fabrication begins.', 'Mantenemos un proceso fácil de seguir y confirmamos los detalles con usted antes de comenzar la fabricación.'], ['Start your project', 'Comience su proyecto'],
  ['Share your project', 'Comparta su proyecto'], ['Send measurements, photos, plans or inspiration and tell us what you want to change.', 'Envíenos medidas, fotos, planos o inspiración y cuéntenos qué desea cambiar.'],
  ['Review options', 'Revise las opciones'], ['We discuss materials, edge details, sinks, backsplash and the items that affect your estimate.', 'Conversamos sobre materiales, bordes, fregaderos, salpicaderos y los elementos que afectan su estimado.'],
  ['Measure & confirm', 'Medir y confirmar'], ['After your project is approved, final measurements and specifications are confirmed for fabrication.', 'Después de aprobar el proyecto, confirmamos las medidas y especificaciones finales para la fabricación.'],
  ['Fabricate & install', 'Fabricar e instalar'], ['Your stone is prepared for the space and professionally installed according to the confirmed scope.', 'Preparamos la piedra para su espacio y la instalamos profesionalmente según el alcance confirmado.'],
  ['Southwest Florida', 'Suroeste de Florida'], ['Local service', 'Servicio local'], ['Serving homes across Southwest Florida.', 'Sirviendo hogares en todo el suroeste de Florida.'],
  ['Based in Southwest Florida and available by appointment for residential countertop projects throughout the region.', 'Ubicados en el suroeste de Florida y disponibles con cita para proyectos residenciales en toda la región.'],
  ['Not sure if your address is within the service area? Call us and we will confirm.', '¿No sabe si su dirección está dentro del área de servicio? Llámenos y se lo confirmaremos.'],
  ['Common questions', 'Preguntas frecuentes'], ['Helpful answers before you get started.', 'Respuestas útiles antes de comenzar.'], ['Still deciding? Send us your photos and questions. We will help you understand the next step.', '¿Aún está decidiendo? Envíenos sus fotos y preguntas. Le ayudaremos a entender el próximo paso.'],
  ['What information helps with an estimate?', '¿Qué información ayuda a preparar un estimado?'], ['Approximate measurements, photos of the space, your preferred material and whether the project includes removal, backsplash, sinks or special cutouts are all helpful.', 'Son útiles las medidas aproximadas, fotos del espacio, el material preferido y si el proyecto incluye remoción, salpicadero, fregaderos o cortes especiales.'],
  ['Do you help with material selection?', '¿Ayudan a seleccionar el material?'], ['Yes. We can help you compare the appearance, maintenance and performance of quartz, granite, marble and quartzite for your project.', 'Sí. Podemos ayudarle a comparar la apariencia, el mantenimiento y el rendimiento del cuarzo, granito, mármol y cuarcita para su proyecto.'],
  ['Can I request an appointment online?', '¿Puedo solicitar una cita en línea?'], ['Yes. Choose “Request an appointment” in the estimate form. Your preferred date and time are a request and are confirmed manually by our team.', 'Sí. Seleccione “Solicitar una cita” en el formulario. La fecha y hora preferidas son una solicitud y nuestro equipo las confirma manualmente.'],
  ['Do you work on bathrooms and outdoor kitchens?', '¿Trabajan en baños y cocinas exteriores?'], ['Yes. We fabricate and install countertops for kitchens, bathroom vanities and suitable outdoor spaces.', 'Sí. Fabricamos e instalamos topes para cocinas, tocadores de baño y espacios exteriores adecuados.'],
  ['How do I contact you fastest?', '¿Cuál es la forma más rápida de contactarlos?'], ['Call or text', 'Llame o envíe un mensaje'],
  ['Free project estimate', 'Estimado gratis para su proyecto'], ['Tell us what you are planning.', 'Cuéntenos qué está planificando.'], ['Share the basics and we will contact you to review the project. Appointment requests are confirmed manually.', 'Comparta la información básica y le contactaremos para revisar el proyecto. Las solicitudes de cita se confirman manualmente.'],
  ['Name *', 'Nombre *'], ['Phone *', 'Teléfono *'], ['City *', 'Ciudad *'], ['Project type *', 'Tipo de proyecto *'], ['Choose one', 'Seleccione uno'],
  ['Bathroom vanity', 'Tocador de baño'], ['Outdoor kitchen', 'Cocina exterior'], ['Full-height backsplash', 'Salpicadero de altura completa'], ['Other custom work', 'Otro trabajo personalizado'],
  ['Material interest', 'Material de interés'], ['Not sure yet', 'Aún no estoy seguro'], ['Other', 'Otro'], ['How can we help? *', '¿Cómo podemos ayudarle? *'],
  ['Estimate only', 'Solo estimado'], ['Request an appointment', 'Solicitar una cita'], ['Preferred date', 'Fecha preferida'], ['Preferred time', 'Hora preferida'], ['Project details *', 'Detalles del proyecto *'],
  ['Requested dates and times are not automatically booked. We will contact you to confirm availability.', 'Las fechas y horas solicitadas no se reservan automáticamente. Le contactaremos para confirmar la disponibilidad.'],
  ['Send my project request', 'Enviar solicitud de proyecto'], ['By submitting, you agree that SWFL Countertops may contact you about this request.', 'Al enviar el formulario, acepta que SWFL Countertops pueda contactarle sobre esta solicitud.'],
  ['Custom stone countertops for kitchens, bathrooms and outdoor spaces across Southwest Florida.', 'Topes de piedra personalizados para cocinas, baños y espacios exteriores en el suroeste de Florida.'],
  ['Contact', 'Contacto'], ['By appointment only', 'Solo con cita'], ['All rights reserved.', 'Todos los derechos reservados.'], ['Back to top', 'Volver arriba'], ['Call now', 'Llamar ahora']
]);

const spanishAttributes = new Map([
  ['SWFL Countertops home', 'Inicio de SWFL Countertops'], ['Open navigation', 'Abrir navegación'], ['Main navigation', 'Navegación principal'],
  ['Luxury kitchen with a stone waterfall island and warm wood cabinetry', 'Cocina de lujo con isla de piedra tipo cascada y gabinetes de madera cálida'],
  ['Business highlights', 'Aspectos destacados del negocio'], ['Explore our materials', 'Explore nuestros materiales'], ['Project types', 'Tipos de proyectos'], ['Countertop materials', 'Materiales para topes'],
  ['Tell us about the space, approximate measurements, desired material, removal needs or questions.', 'Cuéntenos sobre el espacio, medidas aproximadas, material deseado, necesidades de remoción o preguntas.'],
  ['Call SWFL Countertops', 'Llamar a SWFL Countertops']
]);

const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const languageToggle = document.querySelector('.language-toggle');
let currentLanguage = localStorage.getItem('swfl-language') || (navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en');

function translateTextNode(node, language) {
  if (!originalText.has(node)) originalText.set(node, node.textContent);
  const source = originalText.get(node);
  const trimmed = source.trim();
  const translated = language === 'es' ? (spanishTranslations.get(trimmed) || trimmed) : trimmed;
  node.textContent = source.replace(trimmed, translated);
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = language === 'es'
    ? 'SWFL Countertops | Topes de piedra en el suroeste de Florida'
    : 'SWFL Countertops | Custom Stone Countertops in Southwest Florida';

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.textContent.trim() || ['SCRIPT', 'STYLE'].includes(node.parentElement?.tagName)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  let node;
  while ((node = walker.nextNode())) translateTextNode(node, language);

  document.querySelectorAll('[aria-label], [placeholder]').forEach((element) => {
    if (!originalAttributes.has(element)) {
      originalAttributes.set(element, {
        ariaLabel: element.getAttribute('aria-label'),
        placeholder: element.getAttribute('placeholder')
      });
    }
    const source = originalAttributes.get(element);
    if (source.ariaLabel !== null) element.setAttribute('aria-label', language === 'es' ? (spanishAttributes.get(source.ariaLabel) || source.ariaLabel) : source.ariaLabel);
    if (source.placeholder !== null) element.setAttribute('placeholder', language === 'es' ? (spanishAttributes.get(source.placeholder) || source.placeholder) : source.placeholder);
  });

  languageToggle?.classList.toggle('is-spanish', language === 'es');
  languageToggle?.setAttribute('aria-label', language === 'es' ? 'Change language to English' : 'Cambiar idioma a español');
  languageToggle?.setAttribute('aria-pressed', String(language === 'es'));
  localStorage.setItem('swfl-language', language);
}

languageToggle?.addEventListener('click', () => {
  applyLanguage(currentLanguage === 'en' ? 'es' : 'en');
  closeMenu();
});

applyLanguage(currentLanguage);

const tabs = document.querySelectorAll('.material-tab');
const panels = document.querySelectorAll('.material-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const material = tab.dataset.material;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    panels.forEach((panel) => {
      const active = panel.dataset.panel === material;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  });
});

document.querySelectorAll('.accordion details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.accordion details').forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});

const requestType = document.querySelector('#request-type');
const appointmentFields = document.querySelectorAll('.appointment-field');
const appointmentNote = document.querySelector('#appointment-note');
const preferredDate = document.querySelector('#preferred-date');
const preferredTime = document.querySelector('#preferred-time');

function updateAppointmentFields() {
  const appointment = requestType?.value === 'Request an appointment';
  appointmentFields.forEach((field) => { field.hidden = !appointment; });
  appointmentNote.hidden = !appointment;
  preferredDate.disabled = !appointment;
  preferredTime.disabled = !appointment;
  preferredDate.required = appointment;
  preferredTime.required = appointment;
}

requestType?.addEventListener('change', updateAppointmentFields);
updateAppointmentFields();

if (preferredDate) {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  preferredDate.min = today.toISOString().split('T')[0];
}

const form = document.querySelector('#estimate-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submit = form.querySelector('button[type="submit"]');
  const originalText = submit.textContent;

  if (form.company.value) return;

  submit.disabled = true;
  submit.textContent = currentLanguage === 'es' ? 'Enviando…' : 'Sending…';
  status.textContent = '';
  status.className = 'form-status';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error('Submission failed');

    status.textContent = currentLanguage === 'es'
      ? 'Gracias. Su solicitud fue enviada correctamente. Le contactaremos pronto.'
      : 'Thank you. Your request was sent successfully. We will contact you soon.';
    status.classList.add('success');
    form.reset();
    updateAppointmentFields();
  } catch (error) {
    status.textContent = currentLanguage === 'es'
      ? 'No pudimos enviar el formulario. Llame o envíe un mensaje al (239) 766-1001.'
      : 'We could not send the form. Please call or text (239) 766-1001.';
    status.classList.add('error');
  } finally {
    submit.disabled = false;
    submit.textContent = originalText;
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
