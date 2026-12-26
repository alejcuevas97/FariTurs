import { photos } from './photos'

export const heroSlides = [
  {
    id: 'havana',
    photo: photos.havana,
    image: {
      src: '/havana-hero-1280.jpg',
      srcSet: '/havana-hero-500.jpg 500w, /havana-hero-960.jpg 960w, /havana-hero-1280.jpg 1280w',
    },
  },
  { id: 'varadero', photo: photos.varadero, image: null },
  { id: 'vinales', photo: photos.vinales, image: null },
  { id: 'trinidad', photo: photos.trinidad, image: null },
] as const
