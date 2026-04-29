export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
}

export interface Reference {
  id: string;
  name: string;
  position: string;
  company: string;
  contact: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface CustomTextField {
  id: string;
  label: string;
  content: string;
}

export type SectionType = "summary" | "experience" | "education" | "skills" | "languages" | "certifications" | "projects" | "references" | "custom";

export interface CVSection {
  id: SectionType;
  label: string;
  visible: boolean;
  column?: 'left' | 'right' | 'full';
}

export type ImagePosition = 'left' | 'center' | 'right';

export interface CVData {
  personalInfo: {
    fullName: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
    linkedin?: string;
    website?: string;
    profileImage?: string;
    imagePosition?: ImagePosition;
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
  languages: string[];
  certifications: Certification[];
  projects: Project[];
  references: Reference[];
  sectionOrder: CVSection[];
  customTextFields: CustomTextField[];
}

export type PageSize = 'a4' | 'letter' | 'legal' | 'executive' | 'a3' | 'a5' | 'b5' | 'tabloid';

export type LayoutType = 
  | 'single-column' 
  | 'two-column-left' 
  | 'two-column-right' 
  | 'sidebar-left' 
  | 'sidebar-right'
  | 'modern-split';

export type MarginSize = 'none' | 'narrow' | 'normal' | 'moderate' | 'wide' | 'extra-wide' | 'custom';

export interface CustomMargins {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface PageSettings {
  size: PageSize;
  layout: LayoutType;
  margins: MarginSize;
  customMargins?: CustomMargins;
  backgroundColor: string;
  leftColumnColor: string;
  rightColumnColor: string;
}

export type FontWeight = 'normal' | 'bold' | 'light';
export type FontStyle = 'normal' | 'italic';

export interface FontSettings {
  headingFont: string;
  bodyFont: string;
  fontSize: "small" | "medium" | "large";
  headingColor: string;
  bodyColor: string;
  customHeadingColor?: string;
  customBodyColor?: string;
  headingWeight: FontWeight;
  bodyWeight: FontWeight;
  headingStyle: FontStyle;
  bodyStyle: FontStyle;
}

export interface CVTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontColor: string;
  backgroundColor: string;
  fonts: FontSettings;
}

export const PAGE_SIZES: { id: PageSize; name: string; width: string; height: string; }[] = [
  { id: 'a4', name: 'A4', width: '210mm', height: '297mm' },
  { id: 'letter', name: 'US Letter', width: '8.5in', height: '11in' },
  { id: 'legal', name: 'US Legal', width: '8.5in', height: '14in' },
  { id: 'executive', name: 'Executive', width: '7.25in', height: '10.5in' },
  { id: 'a3', name: 'A3', width: '297mm', height: '420mm' },
  { id: 'a5', name: 'A5', width: '148mm', height: '210mm' },
  { id: 'b5', name: 'B5', width: '176mm', height: '250mm' },
  { id: 'tabloid', name: 'Tabloid', width: '11in', height: '17in' },
];

export const LAYOUT_TYPES: { id: LayoutType; name: string; description: string; }[] = [
  { id: 'single-column', name: 'Single Column', description: 'Traditional single column layout' },
  { id: 'two-column-left', name: 'Two Column (Left Heavy)', description: 'Main content on left, sidebar on right' },
  { id: 'two-column-right', name: 'Two Column (Right Heavy)', description: 'Sidebar on left, main content on right' },
  { id: 'sidebar-left', name: 'Sidebar Left', description: 'Narrow sidebar on left with main content' },
  { id: 'sidebar-right', name: 'Sidebar Right', description: 'Main content with narrow sidebar on right' },
  { id: 'modern-split', name: 'Modern Split', description: '50/50 split with accent background' },
];

export const MARGIN_SIZES: { id: MarginSize; name: string; value: string; }[] = [
  { id: 'none', name: 'None (0")', value: '0' },
  { id: 'narrow', name: 'Narrow (0.5")', value: '0.5in' },
  { id: 'normal', name: 'Normal (0.75")', value: '0.75in' },
  { id: 'moderate', name: 'Moderate (1")', value: '1in' },
  { id: 'wide', name: 'Wide (1.25")', value: '1.25in' },
  { id: 'extra-wide', name: 'Extra Wide (1.5")', value: '1.5in' },
  { id: 'custom', name: 'Custom', value: 'custom' },
];

export const AVAILABLE_FONTS = [
  // Sans-Serif Fonts
  { name: "Inter", value: "Inter", category: "sans-serif" },
  { name: "Roboto", value: "Roboto", category: "sans-serif" },
  { name: "Open Sans", value: "Open Sans", category: "sans-serif" },
  { name: "Lato", value: "Lato", category: "sans-serif" },
  { name: "Montserrat", value: "Montserrat", category: "sans-serif" },
  { name: "Poppins", value: "Poppins", category: "sans-serif" },
  { name: "Source Sans 3", value: "Source Sans 3", category: "sans-serif" },
  { name: "Nunito", value: "Nunito", category: "sans-serif" },
  { name: "Nunito Sans", value: "Nunito Sans", category: "sans-serif" },
  { name: "Raleway", value: "Raleway", category: "sans-serif" },
  { name: "Work Sans", value: "Work Sans", category: "sans-serif" },
  { name: "Rubik", value: "Rubik", category: "sans-serif" },
  { name: "Quicksand", value: "Quicksand", category: "sans-serif" },
  { name: "Mulish", value: "Mulish", category: "sans-serif" },
  { name: "Barlow", value: "Barlow", category: "sans-serif" },
  { name: "Josefin Sans", value: "Josefin Sans", category: "sans-serif" },
  { name: "Cabin", value: "Cabin", category: "sans-serif" },
  { name: "Karla", value: "Karla", category: "sans-serif" },
  { name: "Exo 2", value: "Exo 2", category: "sans-serif" },
  { name: "Archivo", value: "Archivo", category: "sans-serif" },
  { name: "Manrope", value: "Manrope", category: "sans-serif" },
  { name: "DM Sans", value: "DM Sans", category: "sans-serif" },
  { name: "Outfit", value: "Outfit", category: "sans-serif" },
  { name: "Space Grotesk", value: "Space Grotesk", category: "sans-serif" },
  { name: "Plus Jakarta Sans", value: "Plus Jakarta Sans", category: "sans-serif" },
  { name: "Figtree", value: "Figtree", category: "sans-serif" },
  { name: "Sora", value: "Sora", category: "sans-serif" },
  { name: "Albert Sans", value: "Albert Sans", category: "sans-serif" },
  { name: "Red Hat Display", value: "Red Hat Display", category: "sans-serif" },
  { name: "Lexend", value: "Lexend", category: "sans-serif" },
  // Serif Fonts
  { name: "Playfair Display", value: "Playfair Display", category: "serif" },
  { name: "Merriweather", value: "Merriweather", category: "serif" },
  { name: "Lora", value: "Lora", category: "serif" },
  { name: "PT Serif", value: "PT Serif", category: "serif" },
  { name: "Libre Baskerville", value: "Libre Baskerville", category: "serif" },
  { name: "Crimson Text", value: "Crimson Text", category: "serif" },
  { name: "Cormorant Garamond", value: "Cormorant Garamond", category: "serif" },
  { name: "EB Garamond", value: "EB Garamond", category: "serif" },
  { name: "Source Serif 4", value: "Source Serif 4", category: "serif" },
  { name: "Bitter", value: "Bitter", category: "serif" },
  { name: "Spectral", value: "Spectral", category: "serif" },
  { name: "Cardo", value: "Cardo", category: "serif" },
  { name: "Vollkorn", value: "Vollkorn", category: "serif" },
  { name: "Noto Serif", value: "Noto Serif", category: "serif" },
  { name: "Fraunces", value: "Fraunces", category: "serif" },
  { name: "DM Serif Display", value: "DM Serif Display", category: "serif" },
  { name: "Bodoni Moda", value: "Bodoni Moda", category: "serif" },
  { name: "Cormorant", value: "Cormorant", category: "serif" },
  { name: "Alegreya", value: "Alegreya", category: "serif" },
  { name: "Literata", value: "Literata", category: "serif" },
  // Monospace Fonts
  { name: "IBM Plex Mono", value: "IBM Plex Mono", category: "monospace" },
  { name: "Fira Code", value: "Fira Code", category: "monospace" },
  { name: "JetBrains Mono", value: "JetBrains Mono", category: "monospace" },
  { name: "Source Code Pro", value: "Source Code Pro", category: "monospace" },
  { name: "Roboto Mono", value: "Roboto Mono", category: "monospace" },
  { name: "Space Mono", value: "Space Mono", category: "monospace" },
  { name: "Ubuntu Mono", value: "Ubuntu Mono", category: "monospace" },
  { name: "Inconsolata", value: "Inconsolata", category: "monospace" },
  { name: "Red Hat Mono", value: "Red Hat Mono", category: "monospace" },
  { name: "Overpass Mono", value: "Overpass Mono", category: "monospace" },
  // Display Fonts
  { name: "Bebas Neue", value: "Bebas Neue", category: "display" },
  { name: "Oswald", value: "Oswald", category: "display" },
  { name: "Anton", value: "Anton", category: "display" },
  { name: "Abril Fatface", value: "Abril Fatface", category: "display" },
  { name: "Righteous", value: "Righteous", category: "display" },
  { name: "Staatliches", value: "Staatliches", category: "display" },
  { name: "Bungee", value: "Bungee", category: "display" },
  { name: "Fredoka", value: "Fredoka", category: "display" },
  { name: "Lobster", value: "Lobster", category: "display" },
  { name: "Pacifico", value: "Pacifico", category: "display" },
] as const;
