import type { ImageMetadata } from 'astro';

// Drawings: put the image in src/assets/studio/, import it here, and add an entry. Newest first.
// Example:
//   import sketch from '../assets/studio/sketch.jpg';
//   { image: sketch, title: 'Title', titleKo: '제목', year: '2027', note: 'optional' },
export type Artwork = {
  image: ImageMetadata;
  title: string;
  titleKo?: string;
  year: string;
  note?: string;
  href?: string;
};

export const drawings: Artwork[] = [];

// Music. Example:
// { title: 'Song or album', artist: 'Artist', note: 'optional', href: 'https://…' },
export const music: { title: string; artist: string; note?: string; href?: string }[] = [];
