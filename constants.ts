import { Project } from './types';

// Using Google's sample videos for reliability in a demo environment
export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'KINETIC SOUL',
    client: 'VOGUE ITALIA',
    year: '2024',
    category: 'Fashion Film',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    posterUrl: 'https://picsum.photos/id/100/1600/900'
  },
  {
    id: '02',
    title: 'CHROMATIC FLUX',
    client: 'BALENCIAGA',
    year: '2023',
    category: 'Installation',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    posterUrl: 'https://picsum.photos/id/200/1600/900'
  },
  {
    id: '03',
    title: 'NEON GENESIS',
    client: 'NIKE LAB',
    year: '2024',
    category: '3D Motion',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    posterUrl: 'https://picsum.photos/id/300/1600/900'
  },
  {
    id: '04',
    title: 'VOID WALKER',
    client: 'ACRONYM',
    year: '2023',
    category: 'Brand Identity',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterUrl: 'https://picsum.photos/id/400/1600/900'
  }
];

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Agency', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export const SYSTEM_INSTRUCTION = `You are NOIR, a digital concierge for a high-end avant-garde motion design studio. 
Your tone is sophisticated, minimal, and slightly mysterious. 
You answer questions about the studio's availability (currently booking for Q4 2024), design philosophy (post-digital, kinetic, brutalist), and technical capabilities (Houdini, Cinema 4D, Unreal Engine 5). 
Keep responses concise and elegant. Do not use emojis.`;