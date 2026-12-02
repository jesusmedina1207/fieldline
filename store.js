// Datos compartidos entre index.html (cliente) y admin.html (administración)
const KEY = 'tienda_fieldline_v2';
const CATS = { sudadera: 'Sudaderas', playera: 'Playeras', zapato: 'Zapatos', joyeria: 'Joyería', licra: 'Licra' };
// Categorías solo para mujer (tops y shorts de licra): siempre se guardan como género mujer
const SOLO_MUJER = ['licra'];
const GENEROS = { hombre: 'Hombre', mujer: 'Mujer', unisex: 'Unisex' };

// Cada producto = un modelo con una o más "variantes" (color + foto).
// genero: hombre | mujer | unisex (unisex aparece en ambos filtros)
const DEFAULTS = {
  config: {
    nombre: 'FIELDLINE',
    eslogan: 'Streetwear · Sudaderas · Playeras · Zapatos · Licra · Joyería',
    anuncio: 'Info por DM o WhatsApp · Envíos a todo México',
    whatsapp: '5214420000000',
    instagram: 'fieldline_2',
    color: '#ece8da'
  },
  slides: [
    { id: 1, titulo: 'Nuevo drop', subtitulo: 'Sudaderas con zipper y capucha', imagen: '', boton: 'Ver sudaderas', categoria: 'sudadera' },
    { id: 2, titulo: 'Playeras oversize', subtitulo: 'Cortes holgados, colores que se notan', imagen: '', boton: 'Ver playeras', categoria: 'playera' },
    { id: 3, titulo: 'Camina diferente', subtitulo: 'Zapatos para todos los días', imagen: '', boton: 'Ver zapatos', categoria: 'zapato' },
    { id: 4, titulo: 'Joyería', subtitulo: 'Van Cleef · Piezas seleccionadas', imagen: '', boton: 'Ver joyería', categoria: 'joyeria' },
    { id: 5, titulo: 'Licra', subtitulo: 'Tops y shorts para mujer', imagen: '', boton: 'Ver licra', categoria: 'licra' }
  ],
  productos: [
    { id: 11, categoria: 'sudadera', genero: 'hombre', nombre: 'Hoodie Zip', precio: 0, descripcion: 'Info por DM.', imagen: '',
      variantes: [ { color: 'Negro', hex: '#111111', imagen: '' }, { color: 'Azul', hex: '#1f4fd8', imagen: '' } ] },
    { id: 12, categoria: 'sudadera', genero: 'unisex', nombre: 'Hoodie Oversize', precio: 0, descripcion: 'Info por DM.', imagen: 'essential.jpeg',
      variantes: [ { color: 'Gris', hex: '#9a9a9c', imagen: 'essential.jpeg' }, { color: 'Negro', hex: '#111111', imagen: '' }, { color: 'Crema', hex: '#e8e2cf', imagen: '' } ] },
    { id: 13, categoria: 'playera', genero: 'unisex', nombre: 'Playera Oversize', precio: 0, descripcion: 'Info por DM.', imagen: '',
      variantes: [ { color: 'Negro', hex: '#111111', imagen: '' }, { color: 'Blanco', hex: '#f4f4f0', imagen: '' }, { color: 'Arena', hex: '#c9b79c', imagen: '' } ] },
    { id: 14, categoria: 'playera', genero: 'mujer', nombre: 'Baby Tee', precio: 0, descripcion: 'Info por DM.', imagen: '',
      variantes: [ { color: 'Rosa', hex: '#f2a7c3', imagen: '' }, { color: 'Blanco', hex: '#f4f4f0', imagen: '' }, { color: 'Negro', hex: '#111111', imagen: '' } ] },
    { id: 15, categoria: 'zapato', genero: 'hombre', nombre: 'Tenis Urbanos', precio: 0, descripcion: 'Info por DM.', imagen: '',
      variantes: [ { color: 'Negro', hex: '#111111', imagen: '' }, { color: 'Blanco', hex: '#f4f4f0', imagen: '' }, { color: 'Rojo', hex: '#c8281e', imagen: '' } ] },
    { id: 16, categoria: 'zapato', genero: 'mujer', nombre: 'Tenis Plataforma', precio: 0, descripcion: 'Info por DM.', imagen: '',
      variantes: [ { color: 'Blanco', hex: '#f4f4f0', imagen: '' }, { color: 'Rosa', hex: '#f2a7c3', imagen: '' }, { color: 'Beige', hex: '#d8c6a8', imagen: '' } ] },
    { id: 18, categoria: 'licra', genero: 'mujer', nombre: 'Top de Licra', precio: 0, descripcion: 'Info por DM.', imagen: '',
      variantes: [ { color: 'Negro', hex: '#111111', imagen: '' }, { color: 'Vino', hex: '#6e1f33', imagen: '' }, { color: 'Gris', hex: '#8d8d95', imagen: '' } ] },
    { id: 19, categoria: 'licra', genero: 'mujer', nombre: 'Short de Licra', precio: 0, descripcion: 'Info por DM.', imagen: '',
      variantes: [ { color: 'Negro', hex: '#111111', imagen: '' }, { color: 'Vino', hex: '#6e1f33', imagen: '' }, { color: 'Gris', hex: '#8d8d95', imagen: '' } ] },
    { id: 17, categoria: 'joyeria', genero: 'mujer', nombre: 'Van Cleef Alhambra', precio: 0, descripcion: 'Ejemplo: edítalo o bórralo desde el admin.', imagen: '',
      variantes: [ { color: 'Oro amarillo', hex: '#d4af37', imagen: '' }, { color: 'Oro rosa', hex: '#d9a08a', imagen: '' }, { color: 'Plata', hex: '#cfd3d8', imagen: '' } ] }
  ]
};

// Compatibilidad: productos viejos (sin variantes / sin género) se convierten solos.
function prep(d) {
  d.productos = (d.productos || []).map(p => {
    const v = Array.isArray(p.variantes) && p.variantes.length ? p.variantes : [{ color: '', hex: '', imagen: p.imagen || '' }];
    return { ...p, genero: SOLO_MUJER.includes(p.categoria) ? 'mujer' : GENEROS[p.genero] ? p.genero : 'unisex', variantes: v, imagen: v[0].imagen || p.imagen || '' };
  });
  d.slides = d.slides || [];
  return d;
}
function cargar() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.config) return prep(d); } catch (e) {}
  return prep(JSON.parse(JSON.stringify(DEFAULTS)));
}
function guardar(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
// Tienda pública: lee datos.json (lo que subes a GitHub). Si no existe, usa el borrador local.
async function cargarPublico() {
  try {
    const r = await fetch('datos.json?v=' + Date.now(), { cache: 'no-store' });
    if (r.ok) { const d = await r.json(); if (d && d.config) return prep(d); }
  } catch (e) {}
  return cargar();
}
// Admin: usa tu borrador guardado; si no hay, lo publicado en datos.json.
async function cargarAdmin() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.config) return prep(d); } catch (e) {}
  return cargarPublico();
}
const GRADS = [
  'linear-gradient(135deg,#0d0d0f,#3a3a40)',
  'linear-gradient(135deg,#0f2a6b,#2f6bff)',
  'linear-gradient(135deg,#6e0f0f,#ff4a3a)',
  'linear-gradient(135deg,#1c1c1f,#7a7a84)'
];
function fondo(img, i) {
  return img ? `background-image:url("${img}");background-size:cover;background-position:center`
             : `background:${GRADS[i % GRADS.length]}`;
}
// Mezcla un color #hex con otro (0 = original, 1 = destino)
function mezcla(hex, a, t) {
  const h = (hex || '#888').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h.padEnd(6, '0').slice(0, 6), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((x, i) => Math.round(x + (a[i] - x) * t));
  return `rgb(${c.join(',')})`;
}
// Fondo de una variante: su foto, o un degradado con su color si aún no hay foto
function fondoVar(v, i) {
  if (v.imagen) return fondo(v.imagen, i);
  if (v.hex) return `background:linear-gradient(145deg,${mezcla(v.hex, [255, 255, 255], .14)},${mezcla(v.hex, [0, 0, 0], .38)})`;
  return fondo('', i);
}
function nomColor(v, j, multi) { return v.color || (multi ? 'Color ' + (j + 1) : ''); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
