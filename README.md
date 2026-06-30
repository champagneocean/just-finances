# Just Finances — Landing

Landing de prospección para **Just Finances** (asesoría financiera IUL para familias hispanas en EE.UU.). Bilingüe ES/EN, diseño a medida en HTML/CSS/JS, sin dependencias.

## Estructura

```
just-finances/
├── index.html        # Página
├── css/styles.css    # Estilos (sistema de diseño)
├── js/
│   ├── i18n.js       # Diccionario ES/EN
│   └── main.js       # Interacciones (idioma, scroll, FAQ, form)
├── assets/
│   ├── img/          # Logos, favicons, fotos
│   └── fonts/        # Anteras (titulares de marca)
└── server.js         # Servidor estático local (Node, sin deps)
```

## Desarrollo local

```bash
node server.js
# Abre http://localhost:8766
```

## Tipografías
- **Plus Jakarta Sans** — titulares y cuerpo
- **Anteras** — acentos de marca (logo / palabra destacada)

## Pendientes
- Fotos propias de Just Finances (la del hero es de referencia)
- Logos reales de aseguradoras
- Conectar el formulario (Clientify / webhook / email)
- Video explicativo
