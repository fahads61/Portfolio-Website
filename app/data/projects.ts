export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  category: 'fullstack' | 'ecommerce';
  gradient: {
    from: string;
    to: string;
  };
}

export const projects: Project[] = [
  // React Next and Full Stack Projects
  {
    id: '1',
    title: 'Chart Champs',
    description: 'Advanced data visualization and analytics platform',
    url: 'https://chartchamps.com',
    category: 'fullstack',
    gradient: { from: '#667EEA', to: '#764BA2' },
  },
  {
    id: '2',
    title: 'Echo Street Capital',
    description: 'Professional financial services web application',
    url: 'https://echostreetcapital.com',
    category: 'fullstack',
    gradient: { from: '#2E3192', to: '#1BFFFF' },
  },
  {
    id: '3',
    title: 'Tru Market Fulfillment',
    description: 'Comprehensive logistics and fulfillment solution',
    url: 'https://trumarketfulfillment.com',
    category: 'fullstack',
    gradient: { from: '#ED8936', to: '#F6AD55' },
  },
  {
    id: '4',
    title: 'Global Logistics International',
    description: 'International shipping and logistics platform',
    url: 'https://gloiballogisticsinternational.com',
    category: 'fullstack',
    gradient: { from: '#38B2AC', to: '#4FD1C5' },
  },
  {
    id: '5',
    title: 'Country Dairy Farms',
    description: 'Agricultural business management system',
    url: 'https://countrydairyfarms.com',
    category: 'fullstack',
    gradient: { from: '#48BB78', to: '#68D391' },
  },
  {
    id: '6',
    title: 'SCAFA',
    description: 'Modern corporate website with interactive features',
    url: 'https://scafa.ae',
    category: 'fullstack',
    gradient: { from: '#4299E1', to: '#667EEA' },
  },

  // Ecommerce and Wordpress Projects
  {
    id: '7',
    title: 'JenPharm',
    description: 'Healthcare and pharmaceutical e-commerce platform',
    url: 'https://jenpharm.com',
    category: 'ecommerce',
    gradient: { from: '#F56565', to: '#FC8181' },
  },
  {
    id: '8',
    title: 'Grass-fields',
    description: 'Fashion and apparel online store',
    url: 'https://grass-fields.co.uk',
    category: 'ecommerce',
    gradient: { from: '#9F7AEA', to: '#B794F4' },
  },
  {
    id: '9',
    title: 'Organic N Pure',
    description: 'Organic products e-commerce solution',
    url: 'https://organicnpure.pk',
    category: 'ecommerce',
    gradient: { from: '#48BB78', to: '#9AE6B4' },
  },
  {
    id: '10',
    title: 'Hair Energy',
    description: 'Beauty and hair care product marketplace',
    url: 'https://hairenergyofficial.com',
    category: 'ecommerce',
    gradient: { from: '#ED64A6', to: '#F687B3' },
  },
  {
    id: '11',
    title: 'Plush Natural',
    description: 'Natural skincare products online store',
    url: 'https://plush-natural.com',
    category: 'ecommerce',
    gradient: { from: '#F6AD55', to: '#FBD38D' },
  },
];
