
import React from 'react';
import { 
  Settings2, 
  Droplets,
  Construction,
  ShieldCheck,
  Factory,
  Truck,
  Layers,
  Zap,
  Maximize2,
  Warehouse,
  DoorOpen,
  Grid
} from 'lucide-react';

export const HERO_SLIDES = [
  {
    title: "INDUSTRIAL PRECISION",
    highlight: "STEEL SYSTEMS",
    desc: "MAG & DMAG Steel Group: Leading manufacturers of high-performance structural steel solutions and architectural perfection.",
    image: "/images/services/steel-fabrication-1.jpg",
    tag: "Fabrication Excellence"
  },
  {
    title: "ADVANCED DRAINAGE",
    highlight: "ACCESSORIES",
    desc: "Precision-engineered floor drains and scupper outlets designed for extreme heavy-load infrastructure in the GCC.",
    image: "/images/drain.jpg",
    tag: "Drainage Experts"
  },
  {
    title: "REGIONAL CAPACITY",
    highlight: "DOHA & DUBAI",
    desc: "Unparalleled manufacturing hubs in Qatar and UAE delivering high-quality steel systems with zero project delays.",
    image: "/images/banner/banner-1.jpg",
    tag: "Dual-Hub Logistics"
  }
];


export const CATEGORIES = [
  {
    title: 'Structural Steel',
    desc: 'High-precision structural components for major infrastructure projects.',
    icon: <Construction className="w-8 h-8" />
  },
  {
    title: 'Drainage Systems',
    desc: 'Advanced stainless steel and cast iron drainage solutions.',
    icon: <Droplets className="w-8 h-8" />
  },
  {
    title: 'Storage Solutions',
    desc: 'Mezzanine floors and industrial shelving for warehouse optimization.',
    icon: <Warehouse className="w-8 h-8" />
  },
  {
    title: 'Industrial Doors',
    desc: 'Heavy-duty steel doors for energy plants and transformer rooms.',
    icon: <DoorOpen className="w-8 h-8" />
  }
];
export const DRAINAGE_PRODUCTS = [
  {
    title: 'Floor Drains & Cleanouts',
    desc: 'Heavy-duty stainless steel systems for commercial and industrial flooring.',
    image: '/images/products/floor-drains.jpg'
  },
  {
    title: 'Rainwater / Roof Outlets',
    desc: 'High-velocity rainwater management systems.',
    image: '/images/products/rainwater-outlets.jpg'
  },
  {
    title: 'Parking & Area Drains',
    desc: 'Cast iron solutions for heavy traffic infrastructure.',
    image: '/images/products/parking-area-drains.jpg'
  },
  {
    title: 'Manhole Covers',
    desc: 'Ductile iron and recessed covers.',
    image: '/images/products/manhole-covers.jpg'
  },
  {
    title: 'Kitchen Drainage Solutions',
    desc: 'Hygienic drainage for food processing zones.',
    image: '/images/products/kitchen-ablution-drains.jpg'
  },
  {
    title: 'Gratings & Gully',
    desc: 'High load bearing gratings systems.',
    image: '/images/products/gratings-gully.jpg'
  }
];


export const STEEL_SERVICES = [
  {
    title: 'Structural Steel Systems',
    desc: 'Industrial framing, bridges, villas and warehouses.',
    icon: <Construction className="w-8 h-8" />,
    image: '/images/services/structural-steel.jpg'
  },
  {
    title: 'Steel Mezzanine Floors',
    desc: 'Suspended mezzanine systems for warehouses.',
    icon: <Layers className="w-8 h-8" />,
    image: '/images/services/mezzanine-steel.jpg'
  },
  {
    title: 'Prefabricated Buildings',
    desc: 'Fast deployment prefab steel buildings.',
    icon: <Warehouse className="w-8 h-8" />,
    image: '/images/services/prefab-buildings.jpg'
  },
  {
    title: 'Protective Railings',
    desc: 'Industrial safety railings and barriers.',
    icon: <ShieldCheck className="w-8 h-8" />,
    image: '/images/services/protective-railings.jpg'
  },
  {
    title: 'Retractable Systems',
    desc: 'Retractable roofing and shading systems.',
    icon: <Maximize2 className="w-8 h-8" />,
    image: '/images/services/retractable-systems.jpg'
  },
  {
    title: 'Steel Fabrication',
    desc: 'Custom steel fabrication and automation.',
    icon: <Settings2 className="w-8 h-8" />,
    image: '/images/services/steel-fabrication-1.jpg'
  }
];

export const PROCESS_STEPS = [
  { title: 'Technical Design', desc: 'Precision CAD engineering and load analysis.', icon: <Settings2 /> },
  { title: 'Fabrication', desc: 'State-of-the-art manufacturing in Qatar & UAE.', icon: <Factory /> },
  { title: 'Quality Assurance', desc: 'Rigorous NDT testing to international standards.', icon: <ShieldCheck /> },
  { title: 'Logistics', desc: 'Safe delivery and site-specific technical support.', icon: <Truck /> }
];

export const WHY_CHOOSE_US = [
  { title: 'Manufacturer Direct', desc: 'Full control over lead times with our 14+ production lines.', icon: <Factory /> },
  { title: 'Extreme Customization', desc: 'Tailored fabrication based on project blueprints and requirements.', icon: <Maximize2 /> },
  { title: 'Regional Expertise', desc: 'Over 25 years of presence in Doha and Dubai industrial zones.', icon: <Zap /> }
];

export const ACCREDITATIONS = [
  { name: 'ISO 9001:2015', authority: 'Quality Management' },
  { name: 'ASTM International', authority: 'Material Testing' },
  { name: 'Civil Defense Certified', authority: 'Qat & UAE Safety' },
  { name: 'Green Building', authority: 'Sustainability Std' }
];

export const TECHNICAL_SPECS = [
  "SCH 40/80 Pipes", "ASTM A36 Sections", "SS 304/316", "GGG50 Ductile", "Epoxy Coated", 
  "Class F900", "Custom Gratings", "High-Security"
];

export const GALLERY_IMAGES = [
  { url: '/images/about.jpg', title: 'Manufacturing Unit' },
  { url: '/images/drain.jpg', title: 'Drainage Products' },
  { url: '/images/Inspection.jpg', title: 'Quality Inspection' },
  { url: '/images/usp-manufacturing.jpg', title: 'USP Manufacturing' }
];
