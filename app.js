// Datos de 13 materias
const MATERIAS = [
  { slug:'matematicas', nombre:'Matemáticas', docente:'Lic. Carla Alpire Mujia',
    descripcion:'Álgebra, geometría y razonamiento lógico.',
    resena:'Profesora con más de 10 años de experiencia en la enseñanza de matemáticas. Especializada en álgebra avanzada, geometría analítica y cálculo. Su metodología se enfoca en la resolución de problemas prácticos y el desarrollo del pensamiento lógico-matemático. Ha ayudado a cientos de estudiantes a superar sus dificultades con las matemáticas mediante técnicas innovadoras y personalizadas.',
    horario:'Lun 11:00-12:00', dia:'Lunes', telefono:'591-70123456',
    foto:'img1/imagen7.jpg', contacto:'carla.alpire@colegio.edu' },
  { slug:'lenguaje', nombre:'Lenguaje', docente:'Lic. Gabi Jurado',
    descripcion:'Desarrollo de habilidades de lectura y redacción.',
    resena:'Licenciada en Lengua y Literatura con maestría en Didáctica del Lenguaje. Experta en comprensión lectora, redacción académica y análisis de textos. Su pasión por la literatura y la comunicación efectiva la ha llevado a desarrollar métodos creativos para que los estudiantes mejoren su expresión oral y escrita. Cuenta con certificaciones en técnicas de enseñanza de idiomas.',
    horario:'Lun y Mié 14:00-15:00', dia:'Lunes / Miércoles', telefono:'591-71234567',
    foto:'img1/imagen13.jpg', contacto:'gabi.jurado@colegio.edu' },
  { slug:'edufisica', nombre:'Educación Física', docente:'Lic. Victor',
    descripcion:'Actividad física, salud y deportes.',
    resena:'Profesor de Educación Física con especialización en deportes y salud integral. Promueve el desarrollo físico, mental y social a través del deporte y la actividad física. Tiene experiencia en entrenamiento deportivo, preparación física y técnicas de motivación. Su enfoque busca inculcar hábitos saludables y el trabajo en equipo en los estudiantes.',
    horario:'Vie 10:00-11:30', dia:'Viernes', telefono:'591-72345678',
    foto:'img1/imagen16.jpg', contacto:'victor@colegio.edu' },
  { slug:'ingles', nombre:'Inglés', docente:'Lic. Cirito',
    descripcion:'Comprensión y producción del idioma inglés.',
    resena:'Docente certificado en la enseñanza del idioma inglés con experiencia internacional. Especializado en metodologías comunicativas y preparación para exámenes internacionales. Su enfoque práctico permite a los estudiantes desarrollar las cuatro habilidades lingüísticas: hablar, escuchar, leer y escribir. Ha trabajado con estudiantes de diversos niveles, desde principiantes hasta avanzados.',
    horario:'Lun y Jue 09:00-10:00', dia:'Lunes / Jueves', telefono:'591-73456789',
    foto:'img1/imagen16.jpg', contacto:'cirito@colegio.edu' },
  { slug:'sociales', nombre:'Ciencias Sociales', docente:'Lic. Royer',
    descripcion:'Historia, geografía y ciudadanía.',
    resena:'Licenciado en Ciencias Sociales con especialización en Historia y Geografía. Apasionado por la enseñanza de la historia boliviana y mundial, así como por la formación ciudadana. Su metodología incluye el análisis crítico de eventos históricos y la comprensión de fenómenos sociales actuales. Busca formar estudiantes conscientes de su rol en la sociedad.',
    horario:'Mar 13:00-14:00', dia:'Martes', telefono:'591-74567890',
    foto:'img1/imagen9.jpg', contacto:'royer@colegio.edu' },
  { slug:'sistemas', nombre:'Sistemas Informáticos', docente:'Lic. Juan David Uscamayta Ramos',
    descripcion:'Computación básica, web y ofimática.',
    resena:'Ingeniero en Sistemas con amplia experiencia en desarrollo web y enseñanza de tecnologías de la información. Especializado en programación, diseño web, ofimática avanzada y seguridad informática. Su objetivo es preparar a los estudiantes para el mundo digital actual, enseñándoles herramientas prácticas y habilidades tecnológicas esenciales para su futuro profesional.',
    horario:'Jue 08:00-09:30', dia:'Jueves', telefono:'591-75678901',
    foto:'img1/imagen5.jpg', contacto:'juan.uscamayta@colegio.edu' },
  { slug:'musica', nombre:'Música', docente:'Lic. German',
    descripcion:'Teoría musical e interpretación.',
    resena:'Músico profesional y educador con formación en teoría musical, armonía y dirección coral. Experto en diversos instrumentos y técnicas de interpretación. Su pasión por la música lo lleva a inspirar a sus estudiantes a descubrir y desarrollar su talento musical. Promueve la apreciación musical y el desarrollo de habilidades artísticas a través de la práctica y la teoría.',
    horario:'Mar 16:00-17:00', dia:'Martes', telefono:'591-76789012',
    foto:'img1/imagen3.jpg', contacto:'german@colegio.edu' },
  { slug:'quimica', nombre:'Química y Física', docente:'Lic. Isabel Jaimes',
    descripcion:'Estructura de la materia, leyes del movimiento y energía.',
    resena:'Licenciada en Ciencias Químicas y Físicas con maestría en Didáctica de las Ciencias. Experta en química orgánica, inorgánica, física clásica y moderna. Su metodología combina teoría con experimentos prácticos para facilitar la comprensión de conceptos complejos. Ha desarrollado técnicas innovadoras para hacer que las ciencias exactas sean más accesibles y atractivas para los estudiantes.',
    horario:'Lun y Vie 08:00-09:30', dia:'Lunes / Viernes', telefono:'591-77890123',
    foto:'img1/imagen10.jpg', contacto:'isabel.jaimes@colegio.edu' },
  { slug:'psicologia', nombre:'Psicología', docente:'Lic. Gabriela Romero',
    descripcion:'Acompañamiento emocional y desarrollo personal.',
    resena:'Psicóloga educativa con especialización en orientación vocacional y desarrollo adolescente. Brinda apoyo emocional y técnicas de estudio a los estudiantes de sexto de secundaria. Su enfoque integral aborda aspectos emocionales, sociales y académicos, ayudando a los jóvenes a enfrentar los desafíos de esta etapa crucial. Ofrece herramientas para el manejo del estrés, la toma de decisiones y el autoconocimiento.',
    horario:'Vie 14:00-15:00', dia:'Viernes', telefono:'591-78901234',
    foto:'img1/imagen12.jpg', contacto:'gabriela.romero@colegio.edu' },
  { slug:'biologia', nombre:'Biología', docente:'Lic. Carlos',
    descripcion:'Estudio de los seres vivos y sus procesos.',
    resena:'Biólogo con especialización en biología celular y molecular. Apasionado por la enseñanza de las ciencias de la vida, desde la célula hasta los ecosistemas. Su metodología incluye prácticas de laboratorio, observación de campo y análisis de casos reales. Busca despertar en los estudiantes el interés por la biodiversidad y la conservación del medio ambiente.',
    horario:'Mar y Jue 10:00-11:00', dia:'Martes / Jueves', telefono:'591-79012345',
    foto:'img1/imagen4.jpg', contacto:'carlos@colegio.edu' },
  { slug:'artes', nombre:'Artes Plásticas', docente:'Lic. Alejandra',
    descripcion:'Expresión artística y técnicas plásticas.',
    resena:'Artista plástica y educadora con formación en bellas artes y diseño. Especializada en diversas técnicas: pintura, dibujo, escultura y arte digital. Su objetivo es desarrollar la creatividad y la expresión personal de cada estudiante. Promueve el arte como medio de comunicación y reflexión, fomentando la apreciación estética y el pensamiento crítico a través del arte.',
    horario:'Jue 15:00-16:30', dia:'Jueves', telefono:'591-70234567',
    foto:'img1/imagen1.jpg', contacto:'alejandra@colegio.edu' },
  { slug:'religion', nombre:'Religión', docente:'Lic. Franklin',
    descripcion:'Valores, ética y reflexión espiritual.',
    resena:'Licenciado en Ciencias Religiosas con especialización en ética y valores. Promueve la reflexión espiritual, el desarrollo moral y la formación en valores humanos universales. Su enfoque respetuoso e inclusivo busca fortalecer la dimensión espiritual de los estudiantes, fomentando el respeto, la solidaridad y la búsqueda de sentido en la vida.',
    horario:'Mié 11:00-12:00', dia:'Miércoles', telefono:'591-71345678',
    foto:'img1/imagen11.jpg', contacto:'franklin@colegio.edu' }
];

// Helpers de almacenamiento
const LS_RATINGS = 'oe_ratings'; // { slug: { sum, count } }

function getRatings(){ try{ return JSON.parse(localStorage.getItem(LS_RATINGS)||'{}'); }catch{ return {}; } }
function setRatings(obj){ localStorage.setItem(LS_RATINGS, JSON.stringify(obj)); }

// UI comunes

function setupContactosToggle(){
  const btn = document.getElementById('btn-contactos');
  const section = document.getElementById('contactos');
  const list = document.getElementById('contact-list');
  if(!btn || !section || !list) return;
  btn.addEventListener('click', (e)=>{
    e.preventDefault();
    const visible = section.style.display === 'block';
    section.style.display = visible ? 'none' : 'block';
    if(!visible){ renderContactos(list); }
  });
}

function renderContactos(container){
  container.innerHTML='';
  MATERIAS.forEach(m => {
    const div = document.createElement('div');
    div.className = 'contact';
    const whatsappLink = `https://wa.me/${m.telefono.replace(/[^0-9]/g, '')}`;
    div.innerHTML = `
      <img src="${m.foto}" alt="${m.docente}">
      <div class="contact-info">
        <h4>${m.nombre}</h4>
        <div><strong>Docente:</strong> ${m.docente}</div>
        <div><strong>Teléfono:</strong> ${m.telefono}</div>
        <div><strong>Horario:</strong> ${m.horario}</div>
        <div><strong>Día:</strong> ${m.dia}</div>
        <a href="${whatsappLink}" target="_blank" class="btn-whatsapp">💬 Contactar por WhatsApp</a>
      </div>
    `;
    container.appendChild(div);
  });
}

// Portal (grid 4x4)
function initPortal(){
  const grid = document.getElementById('grid');
  if(!grid) return;
  const frag = document.createDocumentFragment();
  MATERIAS.forEach(m => {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = `detalle.html?materia=${encodeURIComponent(m.slug)}`;
    a.innerHTML = `
      <img src="${m.foto}" alt="${m.nombre}">
      <h3>${m.nombre}</h3>
    `;
    frag.appendChild(a);
  });
  grid.appendChild(frag);
}

// Detalle
function parseQuery(){
  const q = new URLSearchParams(location.search);
  return { materia: q.get('materia') };
}

function findMateria(slug){ return MATERIAS.find(m => m.slug === slug); }

function renderDetalle(){
  const { materia: slug } = parseQuery();
  if(!slug) return;
  const m = findMateria(slug);
  if(!m) return;

  const elNombre = document.getElementById('nombre');
  const elDocente = document.getElementById('docente');
  const elHorario = document.getElementById('horario');
  const elDia = document.getElementById('dia');
  const elFoto = document.getElementById('foto');
  const elDesc = document.getElementById('descripcion');

  elNombre.textContent = m.nombre;
  elDocente.textContent = m.docente;
  elHorario.textContent = m.horario;
  elDia.textContent = m.dia;
  
  // Descripción + Reseña del profesor
  const whatsappLink = `https://wa.me/${m.telefono.replace(/[^0-9]/g, '')}`;
  elDesc.innerHTML = `
    <p><strong>Descripción de la materia:</strong> ${m.descripcion}</p>
    <div class="resena-profesor">
      <h4>Sobre el/la profesor(a):</h4>
      <p>${m.resena}</p>
    </div>
    <div class="contacto-detalle">
      <p><strong>📞 Teléfono:</strong> ${m.telefono}</p>
      <a href="${whatsappLink}" target="_blank" class="btn-whatsapp-detalle">💬 Contactar por WhatsApp</a>
    </div>
  `;
  
  elFoto.src = m.foto;
  elFoto.alt = `Profesor de ${m.nombre}`;

  setupStars(slug);
}

// Rating
function calcAvg(r){
  if(!r || r.count === 0) return 0;
  return (r.sum / r.count);
}

function setupStars(slug){
  const box = document.getElementById('stars');
  const avgSpan = document.getElementById('promedio');
  if(!box || !avgSpan) return;
  const ratings = getRatings();
  const data = ratings[slug] || { sum:0, count:0 };

  box.innerHTML = '';
  for(let i=1;i<=5;i++){
    const s = document.createElement('span');
    s.className = 'star';
    s.textContent = '★';
    s.title = `${i} estrellas`;
    s.dataset.value = String(i);
    s.addEventListener('click', ()=>{
      applyRating(slug, i);
    });
    box.appendChild(s);
  }

  function paintStars(value){
    [...box.children].forEach((el, idx)=>{
      el.classList.toggle('filled', idx < value);
    });
  }
  paintStars(0);
  avgSpan.textContent = `Promedio: ${calcAvg(data).toFixed(1)} (${data.count})`;
}

function applyRating(slug, value){
  const ratings = getRatings();
  let data = ratings[slug] || { sum:0, count:0 };
  data.sum += value;
  data.count += 1;
  ratings[slug] = data;
  setRatings(ratings);
  setupStars(slug);
}


// Boot
(function(){
  setupContactosToggle();
  initPortal();
  renderDetalle();
})();
