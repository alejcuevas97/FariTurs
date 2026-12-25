import { photos } from './photos'

export const services = [
  {
    id: 'airport',
    photo: photos.havana,
    imagePosition: 'center 48%',
  },
  {
    id: 'beaches',
    photo: photos.varadero,
    imagePosition: 'center 52%',
  },
  {
    id: 'intercity',
    photo: photos.vinales,
    imagePosition: 'center',
  },
  {
    id: 'custom',
    photo: photos.trinidad,
    imagePosition: 'center',
  },
] as const
