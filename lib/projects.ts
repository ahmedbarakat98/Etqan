// shortcut: sample projects so the map is not empty. Replace them with real ones
// (and drop `sample`) before launch: the popup labels sample entries as such.
export type Project = {
  title: string;
  category: string;
  location: string;
  year: number;
  description: string;
  image: string;
  lng: number;
  lat: number;
  sample?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "Urban Growth Monitoring Platform",
    category: "Urban Planning",
    location: "Cairo, Egypt",
    year: 2024,
    description:
      "Satellite change detection and a web dashboard that track informal urban expansion and land-use change across Greater Cairo.",
    image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=600&h=360&fit=crop",
    lng: 31.24,
    lat: 30.04,
    sample: true,
  },
  {
    title: "Heritage Site Digital Twin",
    category: "Digital Twin",
    location: "Giza, Egypt",
    year: 2023,
    description:
      "Drone photogrammetry and a 3D GIS model that help site managers plan visitor routes and monitor structural condition.",
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&h=360&fit=crop",
    lng: 31.13,
    lat: 29.98,
    sample: true,
  },
  {
    title: "Coastal Flood Risk Atlas",
    category: "Environment",
    location: "Alexandria, Egypt",
    year: 2024,
    description:
      "Sea-level and storm-surge scenarios modelled on a high-resolution elevation model to rank vulnerable neighbourhoods.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=360&fit=crop",
    lng: 29.92,
    lat: 31.2,
    sample: true,
  },
  {
    title: "National Spatial Data Portal",
    category: "Spatial Data Infrastructure",
    location: "Baghdad, Iraq",
    year: 2023,
    description:
      "A central geoportal and metadata catalogue that lets ministries publish, find and share authoritative spatial datasets.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=360&fit=crop",
    lng: 44.36,
    lat: 33.31,
    sample: true,
  },
  {
    title: "Infrastructure Asset Inventory",
    category: "Asset Management",
    location: "Basra, Iraq",
    year: 2022,
    description:
      "Field survey apps and an enterprise geodatabase covering roads, bridges and utility assets with condition scoring.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=360&fit=crop",
    lng: 47.78,
    lat: 30.51,
    sample: true,
  },
  {
    title: "BIM–GIS Building Permits",
    category: "BIM Integration",
    location: "Dubai, UAE",
    year: 2025,
    description:
      "Automated checks of submitted BIM models against zoning rules on a city-wide GIS base, cutting review time for permits.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=360&fit=crop",
    lng: 55.27,
    lat: 25.2,
    sample: true,
  },
  {
    title: "Fiber Network Rollout Planning",
    category: "Telecom",
    location: "Tripoli, Libya",
    year: 2024,
    description:
      "FTTH route optimisation and a network inventory that plan cabinet placement and trenching across the capital.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=360&fit=crop",
    lng: 13.19,
    lat: 32.89,
    sample: true,
  },
  {
    title: "Solar Farm Site Selection",
    category: "Energy",
    location: "Tunis, Tunisia",
    year: 2023,
    description:
      "Multi-criteria suitability analysis combining irradiance, slope, grid distance and land use to shortlist solar sites.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=360&fit=crop",
    lng: 10.18,
    lat: 36.81,
    sample: true,
  },
  {
    title: "Precision Agriculture Monitoring",
    category: "Agriculture",
    location: "Al-Kharj, Saudi Arabia",
    year: 2025,
    description:
      "Vegetation indices from satellite imagery and field sensors that flag crop stress and pest outbreaks early.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=360&fit=crop",
    lng: 47.33,
    lat: 24.15,
    sample: true,
  },
];
