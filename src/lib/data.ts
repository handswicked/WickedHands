import {
  Briefcase,
  Code,
  Figma,
  FileText,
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
    title: 'Genesis Wallet - Crypto Solution',
    description: 'Engineered a secure and user-friendly non-custodial crypto wallet for both mobile and web platforms. The design prioritizes ease of use for beginners while offering advanced features for seasoned crypto enthusiasts, ensuring a seamless and secure asset management experience.',
    image: findImage('case-study-3'),
    tags: ['UI/UX', 'Crypto', 'Web App', 'Fintech'],
    link: 'https://genesiswallet.netlify.app',
  },
  {
    title: 'E-commerce Platform Redesign',
    description: 'A complete overhaul of a mobile banking app, focusing on a seamless user experience, enhanced security, and a modern visual identity.',
    image: findImage('case-study-1'),
    tags: ['UI/UX', 'Mobile App', 'Fintech'],
    link: 'https://www.behance.net/gallery/183424727/E-commerce-App-UIUX',
  },
  {
    title: 'Fintech Startup Web Platform',
    description: 'Designed a comprehensive web platform for a fintech startup, focusing on clear data visualization, intuitive navigation, and robust user management dashboards.',
    image: findImage('case-study-2'),
    tags: ['Web Design', 'Dashboard', 'Fintech'],
    link: 'https://www.behance.net/gallery/183424727/E-commerce-App-UIUX',
  },
];

export const graphicDesigns = [
  {
    title: 'Afro-Centric Birthday Celebration',
    description: 'A vibrant birthday flyer for an African client, blending modern typography and traditional motifs. Crafted with the Adobe Creative Suite to radiate joy and cultural pride.',
    image: findImage('graphic-design-birthday-flyer'),
  },
  {
    title: 'ONUNK Campus Delivery Recruitment',
    description: 'Launch flyer for ONUNK\'s campus ambassador program at FUOYE, Nigeria. This design targets ambitious students for delivery service roles, blending professional branding with campus energy to attract top talent in the African market.',
    image: findImage('graphic-design-worship-flyer'),
  },
  {
    title: 'Luxury Real Estate Promo',
    description: 'An aspirational flyer for a Nigerian real estate firm, advertising promo pricing for their exclusive properties. The design evokes luxury and opportunity, tailored to capture the vibrant African market using a sophisticated visual language.',
    image: findImage('graphic-design-encounter-flyer'),
  },
  {
    title: 'Vibrant Music Fest Poster',
    description: 'Created with Adobe Photoshop & Illustrator to capture the energetic and lively atmosphere of a summer music festival.',
    image: findImage('graphic-design-1'),
  },
  {
    title: 'Modern Art Exhibition Flyer',
    description: 'A minimalist design using Figma, focusing on typography and whitespace to reflect the gallery\'s contemporary aesthetic.',
    image: findImage('graphic-design-2'),
  },
  {
    title: 'Eco-Friendly Startup Branding',
    description: 'Developed a full brand identity using Adobe suite, including logo, color palette, and packaging mockups for a sustainable product line.',
    image: findImage('graphic-design-3'),
  },
  {
    title: 'Engaging Social Media Campaign',
    description: 'Designed a series of eye-catching social media assets in Canva and Figma to boost engagement for a new product launch.',
    image: findImage('graphic-design-4'),
  },
];

export const testimonials = [
  {
    quote: "The final product was beyond my wildest dreams. Their creative genius and meticulous attention to detail resulted in a design that was not only beautiful but also incredibly intuitive. A true professional and a joy to collaborate with.",
    author: 'Sarah Johnson',
    title: 'CEO, Tech Innovations',
    image: findImage('testimonial-1'),
  },
  {
    quote: "Transformative is the only word to describe their work on our app's UI/UX. User engagement has skyrocketed by over 60%, and customer feedback has been overwhelmingly positive. They didn't just design an interface; they crafted an experience.",
    author: 'Michael Chen',
    title: 'Product Manager, Appify',
    image: findImage('testimonial-3'),
  },
  {
    quote: "An absolute master of brand identity. They took our vague ideas and molded them into a strong, compelling brand that perfectly tells our story. The new branding has been a game-changer for our market presence.",
    author: 'David Lee',
    title: 'Marketing Director, Creative Co.',
    image: findImage('testimonial-2'),
  },
  {
    quote: "I was impressed by their ability to quickly grasp complex requirements and translate them into simple, elegant design solutions. The interactive prototypes they delivered were instrumental in getting stakeholder buy-in early on.",
    author: "Jessica Williams",
    title: "Founder, HealthTech Solutions",
    image: findImage('testimonial-4'),
  }
];

export const clients = [
    findImage('client-1'),
    findImage('client-2'),
    findImage('client-3'),
    findImage('client-4'),
    findImage('client-5'),
];

export const socialLinks = [
  { href: 'https://www.linkedin.com/in/ifeanyi-joseph-2aa597304?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', icon: Linkedin, name: 'LinkedIn' },
];
