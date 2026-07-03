export type Page = 'home' | 'services' | 'contact';

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  tag: 'Leak Repair' | 'Storm Damage' | 'Tile Replacement' | 'Inspection' | 'Emergency';
  text: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  longDesc: string;
  bulletPoints: string[];
  imageUrl: string;
}

export interface BeforeAfterJob {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImg: string;
  afterImg: string;
}

// Custom assets paths - these resolve to the generated images
export const IMAGES = {
  hero: '/src/assets/images/jrn_hero_roofing_1783040801228.jpg',
  van: '/src/assets/images/jrn_van_street_1783040811181.jpg',
  tileRepair: '/src/assets/images/jrn_tile_repair_1783040822991.jpg',
  // High quality Unsplash backups for other assets to keep the file sizes clean
  placeholderRepairBefore: 'https://images.unsplash.com/photo-1622322316447-750d535b443c?auto=format&fit=crop&w=800&q=80', // damaged roof
  placeholderRepairAfter: 'https://images.unsplash.com/photo-1635424710928-0544e8512eae?auto=format&fit=crop&w=800&q=80',  // clean tiles
  inspection: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', // roofer inspection
  stormClouds: 'https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&w=800&q=80', // roof repair hands
  conservatory: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=800&q=80', // beautiful house glass
};

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Deb Rankin',
    location: 'Newton Abbot, Devon',
    rating: 5,
    date: '3 weeks ago',
    tag: 'Emergency',
    text: 'A loose, dangerous tile was hanging directly over our conservatory glass during a storm. I called JRN and Ben was on-site within the hour. He secured everything safely and sorted the issue immediately. Outstanding response time and peace of mind!'
  },
  {
    id: 'rev-2',
    name: 'Juliet Leonard',
    location: 'Exeter, Devon',
    rating: 5,
    date: '1 month ago',
    tag: 'Inspection',
    text: "Ben has saved our business roofs twice now with extremely fast, economical decisions. As a busy local business, we cannot afford downtime or leaks. JRN Roofing is now permanently on our speed dial for any roof upkeep."
  },
  {
    id: 'rev-3',
    name: 'Gerard Cloherty',
    location: 'Torquay, Devon',
    rating: 5,
    date: '2 months ago',
    tag: 'Storm Damage',
    text: 'After high winds blew off several ridge tiles from our main roof, Ben handled the repair flawlessly. Excellent communication from start to finish, clear pricing, and he left the site completely spotless. High recommended.'
  },
  {
    id: 'rev-4',
    name: 'Marcus Thorne',
    location: 'Plymouth, Devon',
    rating: 4,
    date: '3 months ago',
    tag: 'Tile Replacement',
    text: "Had a persistent small leak in our valley tiles. Ben quickly diagnosed that the previous work had degraded. He replaced the broken slates and repointed the ridge tiles thoroughly. Prompt, friendly and very reliable."
  },
  {
    id: 'rev-5',
    name: 'Sarah Jenkins',
    location: 'Exmouth, Devon',
    rating: 5,
    date: '4 months ago',
    tag: 'Leak Repair',
    text: "Superb emergency repair service. Ben arrived early on a Sunday morning during heavy rain to tarp a sudden ceiling leak, then returned as soon as the weather cleared to replace the cracked slate tiles. Very fair pricing."
  }
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'srv-1',
    title: 'Emergency Roof Repair',
    slug: 'emergency-repairs',
    shortDesc: 'Fast-response storm damage callouts, temporary tarping, and immediate leak stopping.',
    longDesc: 'When water is coming through your ceiling or storm winds have dislodged slate tiles, hours matter. We prioritize emergency roof repairs across South West England with an on-site within-the-hour target for active emergencies.',
    bulletPoints: [
      'Available 24 hours, 7 days a week for active leaks',
      'Immediate emergency tarping to stop internal water damage',
      'Securing loose tile threats to prevent conservatory or pedestrian injury',
      'Full visual inspection and immediate digital photos for insurance claims'
    ],
    imageUrl: IMAGES.tileRepair
  },
  {
    id: 'srv-2',
    title: 'Tile & Slate Replacement',
    slug: 'tile-slate-replacement',
    shortDesc: 'Like-for-like roof tile matching, ridge tile repairs, and slate replacements.',
    longDesc: 'Whether you have a traditional slate roof, concrete interlocking tiles, or heritage clay tiles, we source matching replacements to maintain your roof\'s visual appeal and technical performance. We specialize in robust wind-proofing and ridge re-pointing.',
    bulletPoints: [
      'Accurate like-for-like tile matching (clay, slate, concrete)',
      'Ridge tile re-pointing and dry-ridge conversion options',
      'Replacing individual slipped, cracked, or wind-blown slates',
      'Strengthening tile batten support to prevent future slips'
    ],
    imageUrl: IMAGES.hero
  },
  {
    id: 'srv-3',
    title: 'Roof Inspections & Maintenance',
    slug: 'inspections-maintenance',
    shortDesc: 'Proactive health checks, moss clearing, and gutter alignments to stop leaks before they start.',
    longDesc: 'Catching small issues early saves thousands of pounds in structural dry rot. We offer comprehensive drone-assisted or ladder visual surveys for homeowners, landlords, and busy local businesses who want a clear status on their roof\'s lifespan.',
    bulletPoints: [
      'Full visual health checks on valleys, chimney flashings, and leadwork',
      'Detailed damage logs with high-resolution smartphone photos of problem spots',
      'Clearing debris, structural moss build-up, and unblocking outlets',
      'Gutter leveling and leak-proofing to prevent foundation splash damage'
    ],
    imageUrl: IMAGES.inspection
  },
  {
    id: 'srv-4',
    title: 'Storm Damage Response',
    slug: 'storm-damage',
    shortDesc: '24/7 post-storm repairs, structural roof securing, and detailed insurance-ready documentation.',
    longDesc: 'High Devon winds and rain frequently dislodge ridge capping and slate. Our storm damage response ensures your home is structurally waterproofed in the immediate aftermath, followed by long-term high-tensile slate replacements that can withstand Devon coast gusts.',
    bulletPoints: [
      'Quick-response callouts to secure loose structural timber or ridge tiles',
      'Honest, clear assessments of storm-impacted valleys and lead gutters',
      'Complete insurance-compliant documentation and photo-evidence sheets',
      'Repairing or replacing wind-damaged soffits and fascia boards'
    ],
    imageUrl: IMAGES.stormClouds
  },
  {
    id: 'srv-5',
    title: 'Conservatory & Extension Tie-ins',
    slug: 'conservatory-tie-ins',
    shortDesc: 'Expert weathering seals above glass extensions and flashing repair to stop valley leaks.',
    longDesc: 'Leaking at the junction between a flat extension or conservatory and the main building is one of the most common issues in Devon homes. We specialize in repairing lead flashings, dry valleys, and securing tiles directly above fragile glass roofs so they won\'t fall and break the glazing.',
    bulletPoints: [
      'Securing heavy slate tiles located directly above fragile conservatory roofs',
      'Installing and repairing lead step-flashings and flashing tape seals',
      'Creating watertight weather junctions for new-build back extensions',
      'Unblocking valleys and internal gutters adjacent to conservatory structures'
    ],
    imageUrl: IMAGES.conservatory
  }
];

export const BEFORE_AFTER_JOBS: BeforeAfterJob[] = [
  {
    id: 'job-1',
    title: 'Emergency Ridge Tile Replacement',
    category: 'Storm Damage',
    description: 'A severe storm tore away three heavy ridge tiles over a kitchen roof, leaving internal timber exposed to heavy South West rain. Ben arrived within 45 minutes, tarped the area, and returned the next morning to lay new matching concrete tiles, completely repointed and secured.',
    beforeImg: 'https://images.unsplash.com/photo-1622322316447-750d535b443c?auto=format&fit=crop&w=800&q=80',
    afterImg: 'https://images.unsplash.com/photo-1635424710928-0544e8512eae?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'job-2',
    title: 'Conservatory Protection & Valley Clear',
    category: 'Extension Tie-In',
    description: 'Water was pooling in the lead valley above a glass conservatory, causing an active drip and threatening slipped tiles. Ben cleared decades of debris, replaced two damaged clay tiles, and installed high-grade step flashing to route water safely away from the fragile glass roof below.',
    beforeImg: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    afterImg: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
  }
];

export const LOCALITIES = [
  'Newton Abbot', 'Exeter', 'Torquay', 'Plymouth', 'Exmouth', 'Barnstaple',
  'Tiverton', 'Teignmouth', 'Bideford', 'Dartmouth', 'Dawlish', 'Totnes',
  'Ivybridge', 'Kingsbridge', 'Tavistock', 'Honiton', 'Ashburton', 'Okehampton'
];
