import type { Artwork, Department, Media, Slide } from './types';

export const navLeft = ['Home', 'Exhibitions', 'Collections', 'About'];
export const navRight = ['Events', 'Blog', 'Shop', 'Contact', 'Visit'];

export const slides: Slide[] = [
  {
    period: 'February 18 – April 28, 2019',
    title: 'Titian and the Renaissance in Venice',
    cta: 'Learn more',
    media: { tone: ['#3b3327', '#8c7a5b'] },
  },
  {
    period: 'June 3 – September 14, 2025',
    title: 'Light through the Dutch Golden Age',
    cta: 'Learn more',
    media: { tone: ['#2c3a40', '#7d8f8a'] },
  },
  {
    period: 'October 2025 – January 2026',
    title: 'Modern voices in ancient halls',
    cta: 'Learn more',
    media: { tone: ['#4a2e26', '#b6735a'] },
  },
];

export const departments: Department[] = [
  {
    title: 'Old Masters',
    media: { tone: ['#5b4a32', '#b89a66'] },
    artists: ['Jan Van Eyck', 'Lucas Cranach the Elder', 'Sandro Botticelli'],
  },
  {
    title: 'Modern Art',
    media: { tone: ['#9c3b2a', '#e0a64c'] },
    artists: ['Ernst Ludwig Kirchner', 'Pablo Picasso', 'Johann Heinrich Wilhelm Tischbein'],
  },
  {
    title: 'Contemporary Art',
    media: { tone: ['#1c1714', '#6e3f2b'] },
    artists: ['Gerhard Richter', 'Martin Kippenberger', 'Francis Bacon'],
  },
];

export const welcomeMedia: Media = { tone: ['#7a2e22', '#b5503a'] };

export const artworks: Artwork[] = [
  { title: 'Madonna with Saints', period: 'from 1484 until 1485', size: 'tall', media: { tone: ['#6b5a3e', '#c9a46a'] } },
  { title: 'Pallas and the Centaur', period: 'c. 1482', size: 'tall', media: { tone: ['#7d6046', '#d8b27a'] } },
  { title: 'The Adoration of the Magi', period: 'from 1478 until 1482', size: 'wide', media: { tone: ['#4f5b3e', '#c2a875'] } },
  { title: 'Madonna with Saints', period: 'from 1484 until 1485', size: 'tall', media: { tone: ['#6b5a3e', '#b47a52'] } },
  { title: 'Calumny of Apelles', period: 'from 1494 until 1495', size: 'wide', media: { tone: ['#5c4a35', '#a88a5b'] } },
  { title: 'Alessandro di Mariano Filipepi', period: 'from 1476 until 1480', size: 'tall', media: { tone: ['#3c2d24', '#c6956c'] } },
  { title: 'Annunciation', period: 'from 1489 until 1490', size: 'square', media: { tone: ['#8a4a33', '#d9a676'] } },
  { title: 'Calumny of Apelles', period: 'from 1494 until 1495', size: 'tall', media: { tone: ['#5c4a35', '#9c7a52'] } },
  { title: 'Study in Red and Ochre', period: 'c. 1931', size: 'square', media: { tone: ['#9c3b2a', '#d98a4e'] } },
  { title: 'Interior with Blue Figure', period: 'c. 1958', size: 'wide', media: { tone: ['#2c3a40', '#8fa3a0'] } },
  { title: 'Horizon Fragment', period: '1975', size: 'tall', media: { tone: ['#1c1714', '#7b5a44'] } },
  { title: 'Sun Over the Lagoon', period: '2003', size: 'square', media: { tone: ['#4a2e26', '#e3b07a'] } },
];

export const footerColumns = [
  { heading: 'Links', items: ['Home', 'Exhibitions', 'Collections', 'Events'] },
  { heading: 'Information', items: ['About', 'Contact', 'Blog', 'Shop'] },
  { heading: 'Social', items: ['Twitter', 'Instagram', 'Facebook'] },
];
