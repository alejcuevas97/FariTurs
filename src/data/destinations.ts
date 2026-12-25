import { photos } from './photos'

export const destinations = [
  { name: 'La Habana', photo: photos.havana, shape: 'destination-tall' },
  { name: 'Varadero', photo: photos.varadero, shape: 'destination-wide' },
  { name: 'Viñales', photo: photos.vinales, shape: 'destination-medium' },
  { name: 'Trinidad', photo: photos.trinidad, shape: 'destination-medium' },
  { name: 'Cienfuegos', photo: photos.cienfuegos, shape: 'destination-small' },
  { name: 'Santiago de Cuba', photo: photos.santiago, shape: 'destination-wide' },
  { name: 'Cayo Santa María', photo: photos.santaMaria, shape: 'destination-medium' },
  { name: 'Cayo Coco', photo: photos.cayoCoco, shape: 'destination-small' },
  { name: 'Cayo Guillermo', photo: photos.cayoGuillermo, shape: 'destination-medium' },
] as const
