import amarradoDeCuerdas from '../assets/cards/amarrado-de-cuerdas.png'
import charroBlanco from '../assets/cards/charro-blanco.png'
import cinturonDelCampeon from '../assets/cards/cinturon-del-campeon.png'
import mascaraDeMidas from '../assets/cards/mascara-de-midas.png'
import promotorIracundo from '../assets/cards/promotor-iracundo.png'
import reyDelBeautiful from '../assets/cards/rey-del-beautiful.png'
import rulebookUrl from '../assets/docs/mvc-reglamento-tecnicos.pdf?url'

export const facebookUrl = 'https://www.facebook.com/mascarasvscabellerastcg'
export { rulebookUrl }

export const projectHighlights = [
  {
    number: '01',
    icon: 'mask',
    title: 'Identidades únicas',
    description: 'La máscara y la cabellera como símbolos de tradición, carácter y orgullo.',
  },
  {
    number: '02',
    icon: 'rivalry',
    title: 'Rivalidades memorables',
    description: 'Historias de respeto, desafío y emoción que hacen vibrar a la arena.',
  },
  {
    number: '03',
    icon: 'ring',
    title: 'La energía del ring',
    description: 'El ambiente, el público y el drama de una noche de lucha inolvidable.',
  },
]

export const collectionHighlights = [
  {
    number: '01',
    status: '150 cartas',
    visual: 'game',
    category: 'Catálogo actual',
    title: 'Juego base + primera expansión',
    description: '102 cartas del juego base y 48 de la primera expansión.',
  },
  {
    number: '02',
    status: '102 cartas',
    visual: 'art',
    category: 'Juego base',
    title: 'Primera fase',
    description: 'Las cartas que se muestran en la galería pertenecen a esta colección.',
  },
  {
    number: '03',
    status: '48 cartas',
    visual: 'people',
    category: 'Primera expansión',
    title: 'Una colección por descubrir',
    description: 'Las imágenes de esta expansión aún no están incluidas en la galería.',
  },
]

export const productOffers = [
  {
    name: 'Estructura de inicio',
    variant: 'Técnico o Rudo',
    includes: ['51 cartas', '1 reglamento', '1 cuadrilátero (playmat) de papel'],
  },
  {
    name: 'Booster pack',
    variant: 'Técnico o Rudo',
    includes: ['6 cartas aleatorias'],
  },
  {
    name: 'Booster box',
    variant: '2 cartas Leyenda aseguradas',
    includes: [
      '20 booster packs',
      '2 cartas de rareza Leyenda aseguradas',
      '1 foil de Meteorix',
      '1 llavero',
    ],
  },
  {
    name: 'Booster box',
    variant: '4 cartas Leyenda aseguradas',
    includes: [
      '20 booster packs',
      '4 cartas de rareza Leyenda aseguradas',
      '1 foil de Meteorix',
      '1 llavero',
    ],
  },
]

export const retailStore = 'Mictlán TCG Store'
export const retailStoreUrl = 'https://www.facebook.com/MictlanTCGStore'

export const featuredCards = [
  {
    name: 'Charro Blanco',
    type: 'Luchador',
    image: charroBlanco,
    alt: 'Carta Charro Blanco, un luchador de estilo aéreo.',
  },
  {
    name: 'Promotor Iracundo',
    type: 'Promotor',
    image: promotorIracundo,
    alt: 'Carta de Promotor Iracundo.',
  },
  {
    name: 'Máscara de Midas',
    type: 'Contrato',
    image: mascaraDeMidas,
    alt: 'Carta Máscara de Midas, de tipo Contrato.',
  },
  {
    name: 'Cinturón del Campeón',
    type: 'Objeto',
    image: cinturonDelCampeon,
    alt: 'Carta Cinturón del Campeón, un objeto equipable.',
  },
  {
    name: 'Rey del Beautiful',
    type: 'Arena',
    image: reyDelBeautiful,
    alt: 'Carta Rey del Beautiful, de tipo Arena.',
  },
  {
    name: 'Amarrado de Cuerdas',
    type: 'Castigo',
    image: amarradoDeCuerdas,
    alt: 'Carta Amarrado de Cuerdas, de tipo Castigo.',
  },
]

export const gameFacts = [
  { value: '50', label: 'cartas por Empresa' },
  { value: '4', label: 'luchadores máximo' },
  { value: '2', label: 'Arenas activas máximo' },
  { value: '8', label: 'cartas máximo en mano' },
]

export const gameSteps = [
  {
    number: '01',
    title: 'Prepara tu Empresa',
    description:
      'Cada baraja debe tener exactamente 50 cartas, incluidos los Contratos. Además, cada jugador usa 1 Promotor fuera de la Empresa y contadores.',
  },
  {
    number: '02',
    title: 'Arma tu estrategia',
    description:
      'Paga cartas con Contratos. Los Objetos se equipan a luchadores, las Arenas dan habilidades permanentes y los Castigos se resuelven al jugarlos. Cada luchador puede llevar 1 Objeto.',
  },
  {
    number: '03',
    title: 'Gana la caída',
    description:
      'En batalla, el luchador de menor fuerza queda noqueado y la diferencia se convierte en daño a la Empresa de quien pierde el combate. Sin defensores, puedes atacar directamente. Ganas al vaciar la Empresa rival o cumplir una victoria inmediata.',
  },
]
