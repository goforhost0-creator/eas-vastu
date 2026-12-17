export const brand = {
  name: 'Energy Aacharyaa Shilpa',
  tagline: 'Commercial & Industrial Vastu',
}

export const contact = {
  email: 'energyaacharyaashilpa@gmail.com',
  phone: '+91 73021 96333',
  phoneHref: '+917302196333',
  location: 'India',
  serviceAreas: ['Pan-India on-site audits', 'Remote CAD / blueprint reviews', 'International video consultations'],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'About', href: '#about' },
]

export const stats = [
  { value: '15+', label: 'Years Expertise' },
  { value: '450+', label: 'Industrial Audits' },
  { value: '100%', label: 'Zero Demolition' },
  { value: '94%', label: 'Retention & Growth' },
]

export type ServiceIcon = 'factory' | 'office' | 'warehouse' | 'hotel' | 'retail' | 'institution'

export type Service = {
  id: string
  icon: ServiceIcon
  name: string
  focus: string[]
  badges: string[]
  callout: string
}

export const services: Service[] = [
  {
    id: 'factories',
    icon: 'factory',
    name: 'Factories & Manufacturing Units',
    focus: ['Machinery layout', 'Raw material to dispatch flow', 'Cash flow zones', 'Workforce productivity'],
    badges: ['Heavy Engineering', 'Production Efficiency', 'Worker Synergy'],
    callout: 'Eliminate machinery breakdowns & boost output without demolition.',
  },
  {
    id: 'offices',
    icon: 'office',
    name: 'Corporate Headquarters & Offices',
    focus: ['Executive cabins', 'Financial / accounts zone', 'Employee energy alignment', 'Decision-making clarity'],
    badges: ['Leadership Alignment', 'Retention', 'Cash Flow Optimization'],
    callout: 'Foster innovation & team productivity.',
  },
  {
    id: 'warehouses',
    icon: 'warehouse',
    name: 'Warehouses & Logistics Hubs',
    focus: ['Entry / exit optimization', 'Inventory zoning', 'Dispatch efficiency', 'Dead-stock prevention'],
    badges: ['Supply Chain Flow', 'Turnover Speed'],
    callout: 'Enhance dispatch speed and reduce bottleneck energy.',
  },
  {
    id: 'hospitality',
    icon: 'hotel',
    name: 'Hotels & Hospitality',
    focus: ['Reception placement', 'Kitchen fire-zone alignment', 'Guest energy flow', 'Banquet & bar Vastu'],
    badges: ['Guest Experience', 'Kitchen Alignment', 'High Occupancy'],
    callout: 'Increase repeat footfall and brand reputation.',
  },
  {
    id: 'retail',
    icon: 'retail',
    name: 'Retail Showrooms & Commercial Outlets',
    focus: ['Billing desk positioning', 'Entrance directional energy', 'Visual merchandising zones', 'Footfall-to-sale conversion'],
    badges: ['High Conversion', 'Cash Flow', 'Customer Retention'],
    callout: 'Maximize customer walk-ins and sales velocity.',
  },
  {
    id: 'institutions',
    icon: 'institution',
    name: 'Hospitals & Educational Institutions',
    focus: ['Operation theatre / lab alignment', 'Patient recovery energy', 'Principal / admin cabins', 'Student retention & focus'],
    badges: ['Healing Zones', 'Admin Stability', 'Safety Compliance'],
    callout: 'Ensure healing energy and institutional trust.',
  },
]

export const steps = [
  {
    title: 'Spatial Layout Audit & Blueprint Study',
    body: 'Floor plans, CAD drawings and site photographs are studied to establish the true centre and all 16 directional zones of the property.',
    output: 'Directional grid overlay',
  },
  {
    title: 'Scientific Energy & Compass Assessment',
    body: 'On-site compass readings map every functional area — machinery, cash, leadership, water and fire — against its ideal zone.',
    output: 'Zone-wise defect report',
  },
  {
    title: 'Zero-Demolition Remedy Mapping',
    body: 'Corrections use micro-elements, colour therapy, metal strips and placement shifts. No walls broken, no production paused.',
    output: 'Remedy blueprint',
  },
  {
    title: 'Implementation & ROI Review',
    body: 'We guide on-site execution with your facility team, then return to review outcomes against the objectives agreed at the start.',
    output: 'Follow-up review',
  },
]

export const comparison = [
  {
    criterion: 'ROI Focus',
    traditional: 'Generic prosperity rules applied uniformly',
    ours: 'Corrections prioritised by impact on revenue, output and cash flow',
  },
  {
    criterion: 'Structural Changes',
    traditional: 'Often demands breaking walls or shifting entrances',
    ours: 'Colour, metal, element and placement corrections only — zero civil work',
  },
  {
    criterion: 'Blueprint Integration',
    traditional: 'Hand-drawn sketches and approximate directions',
    ours: 'Directional grid overlaid on your architectural drawings',
  },
  {
    criterion: 'Business KPIs',
    traditional: 'Outcomes described vaguely',
    ours: 'Objectives — attrition, breakdowns, sales — defined upfront and reviewed',
  },
  {
    criterion: 'Personalisation',
    traditional: 'Same remedy for every owner and every site',
    ours: "Remedies customised to the promoter's chart and the property's function",
  },
]

export const caseStudies = [
  {
    sector: 'Manufacturing',
    title: 'Auto-components plant',
    challenge: 'Repeated breakdowns on the main press line and rising overtime costs.',
    remedy: 'Heavy machinery re-sequenced along the south-west axis; boiler fire zone balanced with metal strips.',
    outcome: 'Steadier production cycles with no shutdown required for the changes.',
  },
  {
    sector: 'Corporate',
    title: 'IT services headquarters',
    challenge: 'High attrition in the delivery team and slow leadership decisions.',
    remedy: "MD cabin moved to the command zone; team seating realigned by function; colour corrections in the north-east.",
    outcome: 'Calmer floor energy and clearer decision-making reported by leadership.',
  },
  {
    sector: 'Hospitality',
    title: 'Boutique business hotel',
    challenge: 'Low repeat bookings and frequent kitchen staff turnover.',
    remedy: 'Reception desk re-oriented; kitchen fire zone aligned to the south-east; lobby elemental balancing.',
    outcome: 'Warmer guest arrival experience and a more settled kitchen team.',
  },
]
