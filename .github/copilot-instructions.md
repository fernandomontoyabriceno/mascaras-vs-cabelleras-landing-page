# Contexto del proyecto

## Proyecto

- Máscaras vs Cabelleras TCG es un juego de cartas coleccionables inspirado en la lucha libre mexicana.
- La landing está en español y se publica con Vue 3, Vite y GitHub Pages.
- URL pública: https://fernandomontoyabriceno.github.io/mascaras-vs-cabelleras-landing-page/
- La rama de publicación es `main`; `.github/workflows/deploy.yml` compila y despliega al hacer push.

## Estructura y trabajo

- `src/App.vue` compone las secciones.
- `src/components/sections/` contiene las secciones de la página; `src/components/cards/` contiene componentes reutilizables.
- `src/data/siteContent.js` centraliza enlaces, productos, precios, cartas destacadas y datos del juego.
- Las imágenes destacadas están en `src/assets/cards/`; el reglamento descargable está en `src/assets/docs/mvc-reglamento-tecnicos.pdf`.
- Los estilos globales y responsive están en `src/style.css`.
- Ejecutar `npm run build` para validar cambios.
- No hacer commit, push ni deploy sin petición explícita del usuario.

## Datos confirmados del juego

- El catálogo suma 150 cartas: 102 del juego base y 48 de la primera expansión.
- El reglamento indica que una Empresa (baraja) tiene exactamente 50 cartas, incluidos los Contratos, más 1 Promotor fuera de la baraja.
- Límites descritos en el reglamento: 4 luchadores, 2 Arenas activas y 8 cartas en mano.
- La victoria normalmente se logra vaciando la Empresa rival; algunas cartas pueden otorgar victoria inmediata.
- Se muestran seis cartas reales extraídas del reglamento, representando Luchador, Promotor, Contrato, Objeto, Arena y Castigo.
- Las seis imágenes destacadas de la landing pertenecen al juego base; la expansión aún no tiene imágenes en la galería.
- Crédito aprobado: Jaime Francisco Montoya Briceño, conocido como James Darko.

## Productos y venta

Precios compartidos por el creador; se mostraron como MXN por el contexto mexicano. Confirmar moneda o vigencia si se vuelven a editar.

- La landing es informativa: muestra los formatos y su contenido, pero no precios, existencias, envíos ni métodos de pago.
- Para precios, disponibilidad, envíos y pedidos actuales, dirigir al Facebook oficial; no duplicar condiciones comerciales cambiantes en la web sin una nueva indicación.
- Estructura de inicio Técnico o Rudo: $280; 51 cartas, reglamento y cuadrilátero (playmat) de papel.
- Booster pack Técnico o Rudo: $50; 6 cartas aleatorias.
- Booster box de $900: 20 booster packs, 2 cartas de rareza Leyenda aseguradas, foil de Meteorix y llavero.
- Booster box de $1,800: 20 booster packs, 4 cartas de rareza Leyenda aseguradas, foil de Meteorix y llavero.
- Pago informado: transferencia bancaria. Consultas y pedidos se dirigen a Facebook.
- Correos de México: $60 por envío; envío gratis desde $500, promoción exclusiva para México.
- DHL se anunció como próximamente; no hay tarifa informada.
- Punto de venta informado: Mictlán TCG Store, Torreón, Coahuila. Facebook: https://www.facebook.com/MictlanTCGStore
- Facebook del proyecto: https://www.facebook.com/mascarasvscabellerastcg

## Disponibilidad y pendientes

- Al 30 de diciembre de 2026, el creador indicó que no tenía existencias directas. Es un dato temporal: confirmar antes de volver a presentarlo como vigente.
- No se ha confirmado si Mictlán TCG Store tiene existencias actualmente.
- Falta confirmar el flujo exacto para pedidos por Facebook, tiempos y cobertura de envío, si los $60 aplican a cualquier destino, y la vigencia de los precios para la próxima reposición.
- Distinguir siempre el tamaño del catálogo de la disponibilidad para compra. No afirmar que hay stock si no se ha confirmado.
- No inventar precios, stock, condiciones, direcciones ni reglas que no estén confirmados.
