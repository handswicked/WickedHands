import {
  Briefcase,
  Code,
  Figma,
  Github,
  Home,
  Instagram,
  Linkedin,
  Mail,
  Palette,
  PenTool,
  Twitter,
  User,
  Zap,
} from 'lucide-react';
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string): ImagePlaceholder => {
    const image = PlaceHolderImages.find((img) => img.id === id);
    if (!image) {
        // Fallback to a default image if not found, though this should not happen
        return {
            id: 'not-found',
            imageUrl: 'https://picsum.photos/seed/notfound/600/400',
            description: 'Image not found',
            imageHint: 'abstract error'
        };
    }
    return image;
};


export const navLinks = [
  { href: '#home', label: 'Home', icon: Home },
  { href: '#about', label: 'About', icon: User },
  { href: '#work', label: 'Work', icon: Briefcase },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export const services = [
  {
    icon: Figma,
    title: 'UI/UX Design',
    description: 'Crafting intuitive and beautiful user interfaces that are a joy to use.',
  },
  {
    icon: PenTool,
    title: 'Branding',
    description: 'Developing strong, memorable brand identities that tell a compelling story.',
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    description: 'Creating stunning visuals for posters, flyers, and digital platforms.',
  },
  {
    icon: Zap,
    title: 'Prototyping',
    description: 'Building interactive prototypes to test and validate design concepts quickly.',
  },
];

export const caseStudies = [
  {
    title: 'Project Alpha',
    description: 'A complete redesign of a mobile banking app for a seamless user experience.',
    image: findImage('case-study-1'),
    tags: ['UI/UX', 'Mobile App'],
  },
  {
    title: 'Project Beta',
    description: 'Web platform for a fintech startup, focusing on data visualization and clarity.',
    image: findImage('case-study-2'),
    tags: ['Web Design', 'Dashboard'],
  },
  {
    title: 'Project Gamma',
    description: 'Branding and marketing website for an eco-friendly consumer brand.',
    image: findImage('case-study-3'),
    tags: ['Branding', 'Website'],
  },
];

export const graphicDesigns = [
  {
    title: 'Music Fest',
    image: findImage('graphic-design-1'),
  },
  {
    title: 'Art Exhibition',
    image: findImage('graphic-design-2'),
  },
  {
    title: 'Startup Branding',
    image: findImage('graphic-design-3'),
  },
  {
    title: 'Social Media Campaign',
    image: findImage('graphic-design-4'),
  },
    {
    title: 'Product Mockup',
    image: findImage('graphic-design-1'),
  },
];

export const testimonials = [
  {
    quote: "Working with them was a dream. The final product exceeded all our expectations. The attention to detail and creative vision is unparalleled.",
    author: 'Jane Doe',
    title: 'CEO, Tech Innovations',
    image: findImage('testimonial-1'),
  },
  {
    quote: "An incredibly talented designer who truly understands brand identity. Our new branding has received so much positive feedback.",
    author: 'John Smith',
    title: 'Marketing Director, Creative Co.',
    image: findImage('testimonial-2'),
  },
  {
    quote: "The UI/UX work was transformative for our app. User engagement is up by 40%, and we owe a lot of that to their intuitive design.",
    author: 'Emily White',
    title: 'Product Manager, Appify',
    image: findImage('testimonial-3'),
  },
];

export const clients = [
    findImage('client-1'),
    findImage('client-2'),
    findImage('client-3'),
    findImage('client-4'),
    findImage('client-5'),
];

export const socialLinks = [
  { href: '#', icon: Linkedin, name: 'LinkedIn' },
  { href: '#', icon: Github, name: 'GitHub' },
  { href: '#', icon: Twitter, name: 'Twitter' },
  { href: '#', icon: Instagram, name: 'Instagram' },
];
