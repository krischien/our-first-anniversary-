export interface GalleryItem {
  id: string;
  src?: string;
  alt: string;
  caption: string;
  captionMobile?: string;
  rotate: string;
  heightClass: string;
  offsetClass?: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'polaroid-1',
    src: '/images/gallery/polaroid-1.jpg',
    alt: 'Replaceable Polaroid 1',
    caption: 'Quiet sunrise views',
    captionMobile: 'Sunrise views',
    rotate: '-rotate-2',
    heightClass: 'h-64',
  },
  {
    id: 'polaroid-2',
    src: '/images/gallery/polaroid-2.jpg',
    alt: 'Replaceable Polaroid 2',
    caption: 'Warm drinks & long talks',
    captionMobile: 'Warm drinks',
    rotate: 'rotate-2',
    heightClass: 'h-56',
    offsetClass: 'mt-gutter-lg',
  },
  {
    id: 'polaroid-3',
    src: '/images/gallery/polaroid-3.jpg',
    alt: 'Replaceable Polaroid 3',
    caption: 'Chasing golden hour',
    captionMobile: 'Golden hour',
    rotate: '-rotate-3',
    heightClass: 'h-64',
  },
  {
    id: 'polaroid-4',
    src: '/images/gallery/polaroid-4.jpg',
    alt: 'Replaceable Polaroid 4',
    caption: 'Pressed flowers saved',
    captionMobile: 'Pressed roses',
    rotate: 'rotate-1',
    heightClass: 'h-56',
  },
  {
    id: 'polaroid-5',
    src: '/images/gallery/polaroid-5.jpg',
    alt: 'Replaceable Polaroid 5',
    caption: 'Our favorite melody',
    rotate: '-rotate-1',
    heightClass: 'h-64',
  },
  {
    id: 'polaroid-6',
    src: '/images/gallery/polaroid-6.jpg',
    alt: 'Replaceable Polaroid 6',
    caption: 'Pages yet to be written',
    rotate: 'rotate-3',
    heightClass: 'h-56',
    offsetClass: '-mt-gutter-sm',
  },
];
