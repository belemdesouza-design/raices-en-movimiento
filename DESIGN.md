# Prompt para Antigravity — Raíces en Movimiento

## 1. Qué página tiene que construir
Construye una aplicación web interactiva de una sola página (**single-page**) para **Raíces en Movimiento**, una escuela de baile folklórico boliviano para niños, jóvenes y adultos (con un tono infantil-familiar, alegre, cercano y luminoso, pensado para que niños, padres y jóvenes se sientan bienvenidos y quieran inscribirse a una clase o a un grupo). Debe incluir también un selector superior para alternar entre la vista de **Escritorio (1440px)** y la vista de **iPhone 16 (393px × 852px)**, además de un botón de grilla y un modal de guía de estilos / tokens.

## 2. Qué colores debe utilizar
Respeta la proporción cromática con protagonismo del amarillo y el naranja, y uso muy reducido del índigo:
- **Amarillo Sol (`#FDE000`):** 50% protagonista (Hero, pestañas activas, tarjetas destacadas y acentos).
- **Naranja Vivo (`#F5532C`):** 30% energía (botones principales, badges, bordes decorativos y sección de festivales/carnaval).
- **Fondos claros (`#FFFDF4` crema luminoso / `#FFF4CC` amarillo pastel / `#FFE9DF` durazno suave):** 10% fondos y superficies cálidas de alta legibilidad.
- **Índigo Contraste (`#240B7A`):** Máximo 10% acento (textos de contraste, contornos tipo *sticker* de `24px–32px` y detalles clave).

## 3. Qué tipografías debe respetar
- **Fredoka:** Títulos expresivos, redondeados y amigables para niños y padres.
- **Nunito:** Cuerpo cálido, botones, horarios, fichas culturales y formularios.

## 4. Cómo debe distribuir las secciones
Organiza la página en una sola columna vertical fluida en este orden:
1. **Navegación superior:** Logo de *Raíces en Movimiento*, enlaces a *Nuestros Bailes*, *Horarios y Tarifas*, *Maestros* y *Carnaval*, botón *¡Clase Gratis!* y menú móvil.
2. **Hero principal:** Badge de bienvenida para niños, jóvenes y adultos, título *Raíces en Movimiento*, subtítulo mencionando *taquirari, cueca y carnavalito*, botones principales, tarjetas rápidas (*Lun, Mié y Vie*, *Bs 150 / mes*, *1ª Clase Gratis*) e ilustración vectorial alegre de niños bailando con sombrero de saó, pañuelo y vestimenta típica estilizada.
3. **Explorador interactivo de ritmos (*Descubre Nuestros Bailes*):** Pestañas para *Taquirari del Oriente*, *Cueca Boliviana* y *Carnavalito*, mostrando región, ritmo/compás, ilustración de vestimenta típica, origen, descripción de vestimenta, dato curioso (*¿Sabías qué?*) y botón para preseleccionar el baile.
4. **Horarios, grupos y mensualidad:** Tarjetas para *Grupo Niños* (6 a 12 años, Lun, Mié y Vie a las *17:00 hrs*), *Jóvenes y Adultos* (+13 años, Lun, Mié y Vie a las *19:00 hrs*) y *Mensualidad* (*Bs 150 / mes* con *primera clase gratuita*).
5. **Nuestros maestros:** Tres tarjetas de maestros formados en agrupaciones locales (*Profe Camila*, *Profe Mateo* y *Profe Valeria*).
6. **Festivales y Carnaval:** Tres tarjetas sobre participación en *Gran Corso y Carnaval*, *Encuentros Culturales* y *Festival de la Familia*.
7. **Formulario de inscripción y footer:** Selector de grupo (*17:00* o *19:00*), baile favorito, nombre del alumno/padre, WhatsApp, botón de reserva con pantalla de confirmación y animación de confeti, más pie de página con los datos clave.

## 5. Cómo deben funcionar los botones
- **Pestañas de ritmos (*Taquirari*, *Cueca Boliviana*, *Carnavalito*):** Al hacer clic o tocar, resaltan la pestaña activa y actualizan dinámicamente la ficha de origen, vestimenta, ilustración, dato curioso y botón de prueba.
- **Botones de selección de grupo / baile:** Al hacer clic, preseleccionan el grupo (*17:00* o *19:00*) o el baile elegido en el formulario de inscripción y desplazan suavemente hasta la sección `#inscripcion`.
- **Botones de navegación y menú móvil:** Desplazan suavemente hacia la sección correspondiente y, en móvil o vista iPhone 16, abren/cierran el menú desplegable.
- **Botón de envío del formulario (*¡Reservar mi Clase de Prueba Gratis!*):** Valida los campos obligatorios, muestra el mensaje de confirmación personalizado con el nombre, grupo y baile elegidos, y lanza la animación de confeti (con opción para inscribir a otro alumno).
- **Controles del visor (*Escritorio*, *iPhone 16*, *Grilla*, *Tokens Figma*):** Alternan el frame entre `1440px` (12 columnas) y `393px × 852px` (4 columnas), muestran/ocultan la grilla de columnas o abren/cierran la guía de estilos.

## 6. Cómo debe verse en móvil
- En vista móvil / **iPhone 16 (`393px × 852px`, retícula de 4 columnas, gutter `16px`, margin `20px`)**, el contenido debe apilarse en una sola columna sin desbordamiento horizontal, con botones de ancho completo, tarjetas compactas y legibles, menú hamburguesa desplegable y marco de teléfono con *Dynamic Island* y barra inferior (*home indicator*) cuando se active el modo iPhone 16.

## 7. Qué cosas no debe modificar o inventar
- No cambies el nombre de la escuela (**Raíces en Movimiento**) ni alteres los datos ficticios del brief: clases **Lun, Mié y Vie**, **Niños 17:00**, **Adultos 19:00**, **Mensualidad Bs 150** y **Clase de prueba gratuita**.
- No inviertas la paleta ni aumentes el azul/índigo por encima del protagonismo del **amarillo (`#FDE000`)** y **naranja (`#F5532C`)**, ni cambies las tipografías **Fredoka** y **Nunito**.
- No caigas en estéticas de folleto antiguo, acartonado o cargadas de clichés visuales; mantén un estilo moderno, limpio, respetuoso y alegre.
- No agregues secciones, precios, promociones o datos extra que no correspondan al brief ni a esta estructura.