import type { PresentationCriterion, RubricCriterion } from '../utils/scoring';

export const STUDENT_INFO = {
  institution: 'Universiti Malaysia Kelantan',
  institutionShort: 'UMK',
  faculty: 'Faculty of Creative Technology and Heritage (FTKW)',
  courseCode: 'CMT3222',
  courseTitle: 'Ilustrasi Digital',
  courseTitleEn: 'Digital Illustration',
  assignment: 'Project 4 — Final Presentation (30%)',
  projectTitle: 'Tanjiro × Captain America',
  projectSubtitle: 'Character Concept Art Fusion',
  submissionWeek: 'Week 16',
  name: 'Muhammad Nazri bin Mohd Bostaman',
  matricNo: 'C25A3257',
  tutorialGroup: 'SCK_MM2/2',
  lecturer: 'Mohammad Syukran bin Kamal Ruzzaman',
  defaultPortfolioUrl: 'https://ais-pre-l6s2wkybva4qtkpqldsndz-197916297248.asia-east1.run.app',
  umkLogo: '/assets/portfolio/umk-logo.png',
  portrait: '/assets/portfolio/student-portrait.jpg',
  originalPdfs: {
    assignment1: '/assets/aistudio/CMT3222_ILUSTRASI_DIGITAL__2__fcc6cec4.pdf',
    assignment2: '/assets/aistudio/cmt_3222_assigment_2_done_naz_d1c13090.pdf',
    assignment3: '/assets/aistudio/ass_3_d761ea7b.pdf',
  },
} as const;

export const ASSIGNMENT_2_RUBRIC: RubricCriterion[] = [
  {
    id: 'lineArt',
    title: 'Technical skills in line art',
    weightage: 1,
    maxScale: 15,
    bands: [
      {
        level: 1,
        label: 'Very Poor',
        labelBm: 'Sangat Lemah',
        min: 1,
        max: 3,
        rangeLabel: '1–3',
        description:
          "Failed to submit OR did not follow project instructions. Copyright infringement of other artists' work.",
      },
      {
        level: 2,
        label: 'Poor',
        labelBm: 'Lemah',
        min: 4,
        max: 6,
        rangeLabel: '4–6',
        description: 'Weak line execution and not clean artwork.',
      },
      {
        level: 3,
        label: 'Satisfactory',
        labelBm: 'Memuaskan',
        min: 7,
        max: 9,
        rangeLabel: '7–9',
        description:
          'Good line art skills. Using non-industrial standard applications and hardware.',
      },
      {
        level: 4,
        label: 'Good',
        labelBm: 'Baik',
        min: 10,
        max: 12,
        rangeLabel: '10–12',
        description:
          'Good line art skills. Using industrial standard applications and hardware.',
      },
      {
        level: 5,
        label: 'Very Good',
        labelBm: 'Sangat Baik',
        min: 13,
        max: 15,
        rangeLabel: '13–15',
        description:
          'Good line art skills. Using industrial standard applications and hardware. Use detailing in the artwork.',
      },
    ],
  },
  {
    id: 'colouring',
    title: 'Technical skills in colouring',
    weightage: 1,
    maxScale: 15,
    bands: [
      {
        level: 1,
        label: 'Very Poor',
        labelBm: 'Sangat Lemah',
        min: 1,
        max: 3,
        rangeLabel: '1–3',
        description:
          "Failed to submit OR did not follow project instructions. Copyright infringement of other artists' work.",
      },
      {
        level: 2,
        label: 'Poor',
        labelBm: 'Lemah',
        min: 4,
        max: 6,
        rangeLabel: '4–6',
        description: 'Do not apply two colour schemes.',
      },
      {
        level: 3,
        label: 'Satisfactory',
        labelBm: 'Memuaskan',
        min: 7,
        max: 9,
        rangeLabel: '7–9',
        description: 'Two colour schemes with not clean colouring execution.',
      },
      {
        level: 4,
        label: 'Good',
        labelBm: 'Baik',
        min: 10,
        max: 12,
        rangeLabel: '10–12',
        description: 'Two colour schemes with clean colouring execution.',
      },
      {
        level: 5,
        label: 'Very Good',
        labelBm: 'Sangat Baik',
        min: 13,
        max: 15,
        rangeLabel: '13–15',
        description:
          'Two colour schemes with clean colour execution, based on colour theory.',
      },
    ],
  },
];

export const FINAL_PRESENTATION_CRITERIA: PresentationCriterion[] = [
  {
    id: 'definition',
    clo: 'CLO 1',
    item: 'Definition of Digital Illustration',
    itemBm: 'Definisi Ilustrasi Digital',
    focus: 'Clarity on bitmap vs. vector foundations and communicative purpose.',
    maxScale: 5,
    weightage: 1,
  },
  {
    id: 'statement',
    clo: 'CLO 1',
    item: "Artist's Statement & Abstract",
    itemBm: 'Pernyataan Artis & Abstrak',
    focus: 'Idea, objectives, subject fusion, visual questions, materials, and style.',
    maxScale: 5,
    weightage: 1,
  },
  {
    id: 'process',
    clo: 'CLO 2',
    item: 'Design Process Documentation',
    itemBm: 'Dokumentasi Proses Reka Bentuk',
    focus: 'Progression from references and ideation sketches to final rendered plate.',
    maxScale: 5,
    weightage: 1,
  },
  {
    id: 'visualLanguage',
    clo: 'CLO 2',
    item: 'Visual Language & Literacy',
    itemBm: 'Bahasa Visual & Literasi Visual',
    focus: 'Line weight, silhouette readability, colour theory, and dynamic composition.',
    maxScale: 5,
    weightage: 1,
  },
  {
    id: 'technology',
    clo: 'CLO 2',
    item: 'Technology & Digital Skills',
    itemBm: 'Teknologi & Kemahiran Digital',
    focus: 'Effective application of drawing hardware, vector line work, and cel-shading.',
    maxScale: 5,
    weightage: 1,
  },
  {
    id: 'portfolioQuality',
    clo: 'CLO 3',
    item: 'Final Portfolio & Presentation Craft',
    itemBm: 'Kualiti Portfolio Akhir & Pembentangan',
    focus: 'Visual cohesion, academic formatting, rubric pages, and 5–7 min delivery.',
    maxScale: 5,
    weightage: 1,
  },
];

export const DIGITAL_ILLUSTRATION_DEF = {
  bm: {
    heading: 'Definisi Ilustrasi Digital',
    lead: 'Ilustrasi digital ialah penghasilan imej menggunakan alat digital seperti tablet lukisan dan perisian seperti Photoshop, Photopea atau Illustrator. Ia menyampaikan idea, cerita atau mesej secara visual.',
    types: [
      {
        index: '01',
        name: 'Bitmap',
        subtitle: 'Berasaskan piksel',
        description: 'Lukisan berasaskan piksel, kaya dengan tekstur, gradasi dan cahaya.',
      },
      {
        index: '02',
        name: 'Vektor',
        subtitle: 'Berasaskan lengkung',
        description: 'Bentuk rata berasaskan lengkung yang boleh dibesarkan tanpa pecah.',
      },
    ],
  },
  en: {
    heading: 'Definition of Digital Illustration',
    lead: 'Digital illustration is the creation of imagery using digital tools such as drawing tablets and software including Photoshop, Photopea, or Illustrator. Its core purpose is to communicate ideas, stories, or messages visually.',
    types: [
      {
        index: '01',
        name: 'Bitmap (Raster)',
        subtitle: 'Pixel-based',
        description:
          'Pixel-based painting suited for rich brush textures, nuanced lighting, and tonal atmosphere.',
      },
      {
        index: '02',
        name: 'Vector',
        subtitle: 'Curve-based',
        description:
          'Clean path- and curve-based shapes that scale infinitely without losing edge sharpness.',
      },
    ],
  },
} as const;

export const ARTIST_STATEMENT = {
  bm: 'Projek ini ialah seni konsep watak yang menggabungkan Tanjiro Kamado dengan Captain America. Ia meneroka dua sifat wira: belas kasihan dan ketabahan Tanjiro, serta disiplin dan tanggungjawab Steve Rogers. Reka bentuk ini menggabungkan haori berkotak, parut dan pedang Nichirin Tanjiro dengan motif bintang, perisai dan palet merah-putih-biru Captain America. Objektifnya ialah menghasilkan satu reka bentuk kostum asli yang mengekalkan identiti kedua-dua watak. Karya dihasilkan secara digital dalam gaya seni konsep separa anime.',
  en: 'This project is a character concept art study fusing Tanjiro Kamado with Captain America. It explores two heroic virtues: Tanjiro’s compassion and perseverance alongside Steve Rogers’ discipline and sense of responsibility. The design unites elements from Tanjiro’s Taisho-era uniform, Hanafuda earrings, and Nichirin blade with Captain America’s winged star motif, circular shield, and heroic red-ivory-blue palette. The objective is to craft an original hybrid costume that keeps both characters unmistakably recognizable, rendered digitally in a semi-anime concept art style.',
  dimensions: [
    {
      label: 'Core Idea',
      text: 'A cross-universe heroic fusion pairing compassion (Tanjiro Kamado) with tactical duty (Captain America).',
    },
    {
      label: 'Objectives / Mission',
      text: 'Design one cohesive original costume retaining recognizable visual cues from both East and West icons.',
    },
    {
      label: 'Subject & Motifs',
      text: 'Nichirin katana, Hanafuda earrings, winged star mask, circular shield, tactical harness, and cargo trousers.',
    },
    {
      label: 'Creative Question',
      text: 'How can traditional Taisho-era silhouettes coexist naturally with modern superhero tactical gear without clutter?',
    },
    {
      label: 'Materials & Tools',
      text: 'Hand-drawn pencil ideation thumbnails refined digitally with drawing tablet, vector line art, and layered cel-shading.',
    },
    {
      label: 'Visual Style',
      text: 'Semi-anime concept art featuring clean inked contours, hard-edge shadow planes, and bold diagonal graphic framing.',
    },
  ],
} as const;

export interface ReferenceSheet {
  id: string;
  figure: string;
  title: string;
  sourceLabel: string;
  image: string;
  notes: string[];
}

export const REFERENCE_SHEETS: ReferenceSheet[] = [
  {
    id: 'ref-costume',
    figure: 'Fig. 1.1',
    title: 'Costume & Silhouette References',
    sourceLabel: 'Assignment 1 · Page 5',
    image: '/assets/portfolio/a1-ref-01.jpg',
    notes: [
      'Tanjiro checkered haori pattern and Demon Slayer Corps uniform structure.',
      'Hanafuda earrings adapted as a signature dangling mask motif.',
      'Classic Captain America suit, tactical alternate armour, and circular shield rings.',
    ],
  },
  {
    id: 'ref-props',
    figure: 'Fig. 1.2',
    title: 'Props, Turnaround & Taisho Era',
    sourceLabel: 'Assignment 1 · Page 6',
    image: '/assets/portfolio/a1-ref-02.jpg',
    notes: [
      'Nichirin sword geometry: dark blade, diamond-wrapped hilt, round tsuba guard.',
      'Character sheet turnaround layout reference for proportion consistency.',
      'Traditional Taisho-era Japanese garments and initial six-swatch palette study.',
    ],
  },
  {
    id: 'artists-1',
    figure: 'Fig. 1.3',
    title: 'Artist Inspiration: Loish & Ross Tran',
    sourceLabel: 'Assignment 1 · Page 7',
    image: '/assets/portfolio/a1-artists-01.jpg',
    notes: [
      'Lois van Baarle (Loish): expressive curves, soft tonal transitions, and cohesive colour flow.',
      'Ross Tran (RossDraws): energetic anime-inspired lighting, saturated focal contrast, and attitude.',
    ],
  },
  {
    id: 'artists-2',
    figure: 'Fig. 1.4',
    title: 'Artist Inspiration: Jack Kirby & Stanley Lau',
    sourceLabel: 'Assignment 1 · Page 8',
    image: '/assets/portfolio/a1-artists-02.jpg',
    notes: [
      'Jack Kirby: iconic dynamic superhero foreshortening, shield impact, and bold comic action.',
      'Stanley Lau (Artgerm): polished semi-realistic costume rendering and crisp edge control.',
    ],
  },
];

export interface SketchPlate {
  id: string;
  figure: string;
  title: string;
  stage: string;
  image: string;
  caption: string;
  originalPageImage?: string;
}

export const IDEATION_SKETCHES: SketchPlate[] = [
  {
    id: 'thumb-1a',
    figure: 'Fig. 2.1',
    title: 'Dual-Shield Assault Concept',
    stage: 'Exploration 01',
    image: '/assets/portfolio/thumb-1a.jpg',
    caption:
      'Early wide-stance test with twin arm-mounted shield blades, winged "A" mask breakdown, boot side profile, and sword variations.',
  },
  {
    id: 'thumb-1b',
    figure: 'Fig. 2.2',
    title: 'Open-Face Haori Hybrid Leap',
    stage: 'Exploration 02',
    image: '/assets/portfolio/thumb-1b.jpg',
    caption:
      'Airborne leaping pose that later informed the Assignment 2 & 3 silhouette—combining flowing haori folds, star chest emblem, and shield.',
  },
  {
    id: 'thumb-2',
    figure: 'Fig. 2.3',
    title: 'Masked Tactical Turnaround Sheet',
    stage: 'Exploration 03',
    image: '/assets/portfolio/thumb-2.jpg',
    caption:
      'Refined direction replacing the haori with a sleek tactical harness and cargo pants. Includes front/side mask, earring thickness, and shield strap view.',
  },
  {
    id: 'thumb-3a',
    figure: 'Fig. 2.4',
    title: 'Taisho Corps Standing Study',
    stage: 'Exploration 04',
    image: '/assets/portfolio/thumb-3a.jpg',
    caption:
      'Traditional standing posture exploring buttoned Corps tunic, star-accented kimono sleeves, leg wraps, and sandals alongside shield.',
  },
  {
    id: 'thumb-3b',
    figure: 'Fig. 2.5',
    title: 'Dynamic Action Slash Study',
    stage: 'Exploration 05',
    image: '/assets/portfolio/thumb-3b.jpg',
    caption:
      'Low forward lunging composition testing motion rhythm, billowing checkered haori tails, and angled Nichirin draw.',
  },
];

export const FINAL_DRAFT = {
  figure: 'Fig. 3.1',
  title: 'Final Draft — Chosen Tactical Concept',
  sourceLabel: 'Assignment 1 · Page 12',
  image: '/assets/portfolio/final-draft.jpg',
  originalPageImage: '/assets/portfolio/a1-draft-orig.jpg',
  summary:
    'Selected from five explorations, this final pencil draft establishes the core character anatomy and costume hierarchy carried directly into Assignment 2. It streamlines visual clutter into readable shapes: a full-face winged star mask framed by Hanafuda earrings, high-collar shirt secured with an X-harness, rolled sleeves, utility cargo trousers, buckled shin-guard boots, circular shield, and single Nichirin blade.',
  decisions: [
    'Replaced the heavy flowing haori with a clean X-strap tactical harness to improve silhouette readability during dynamic leaps.',
    'Swapped the letter "A" emblem for a crisp five-point star on the mask, uniting hero symbolism without over-complicating small crops.',
    'Retained the Hanafuda earrings on both sides of the mask so the Tanjiro lineage remains unmistakably legible from every angle.',
    'Balanced classic Japanese sandal-inspired footwear straps with rugged tactical shin guards and cargo pockets.',
  ],
};

export interface ColorSwatch {
  hex: string;
  name: string;
  role: string;
}

export const COLOR_SCHEMES: {
  id: 'cool' | 'warm';
  title: string;
  theoryLabel: string;
  description: string;
  fullSheetImage: string;
  alignedImage: string;
  swatches: ColorSwatch[];
  chosenForFinal: boolean;
}[] = [
  {
    id: 'cool',
    title: 'Scheme 1 — Cool Tactical Analogous',
    theoryLabel: 'Analogous · Navy, Cerulean & Neutral Off-White',
    description:
      'Explores a restrained nighttime tactical mood anchored in deep navy and midnight blue, balanced by crisp off-white fabric and sky-blue shield rings and pouches.',
    fullSheetImage: '/assets/portfolio/a2-scheme-cool.png',
    alignedImage: '/assets/portfolio/compare-cool.png',
    chosenForFinal: false,
    swatches: [
      { hex: '#ECE8F1', name: 'Soft Off-White', role: 'Shirt base & shield stripe' },
      { hex: '#1B1615', name: 'Ink Black', role: 'Undersleeve, belt & blade edge' },
      { hex: '#4A9EC3', name: 'Cerulean Blue', role: 'Belt buckle & shield inner ring' },
      { hex: '#19274C', name: 'Deep Navy', role: 'Mask, harness & shield outer ring' },
      { hex: '#F1D0B9', name: 'Warm Skin', role: 'Hand & visible neck/ear tone' },
      { hex: '#F3F3F5', name: 'Crisp White', role: 'Star emblems, cuffs & earrings' },
      { hex: '#212E54', name: 'Midnight Indigo', role: 'Cargo trousers & boot body' },
      { hex: '#50A4C6', name: 'Sky Accent', role: 'Cargo pouches & boot trim' },
    ],
  },
  {
    id: 'warm',
    title: 'Scheme 2 — Warm Heroic Triadic',
    theoryLabel: 'Triadic Contrast · Crimson, Gold & Teal Eye Accent',
    description:
      'Selected for Assignment 3. Uses bold crimson and warm ivory as dominant hues, punctuated by golden-yellow trim and stars, deep burgundy shadows, and bright teal irises for immediate focal pull.',
    fullSheetImage: '/assets/portfolio/a2-scheme-warm.png',
    alignedImage: '/assets/portfolio/compare-warm.png',
    chosenForFinal: true,
    swatches: [
      { hex: '#FFCA05', name: 'Heroic Gold', role: 'Stars, wings, cuffs & pouches' },
      { hex: '#0099B9', name: 'Bright Teal', role: 'Eye iris focal accent' },
      { hex: '#8E2A38', name: 'Deep Crimson', role: 'Mask, harness, trousers & blade' },
      { hex: '#F7E0CC', name: 'Warm Ivory', role: 'Shirt base & shield ring' },
      { hex: '#B73041', name: 'Scarlet Red', role: 'Shield outer & inner rings' },
      { hex: '#3F4E6D', name: 'Slate Indigo', role: 'Shield central star backing' },
      { hex: '#3D1F25', name: 'Dark Burgundy', role: 'Boots, sole & deep grounding' },
      { hex: '#F1D0B8', name: 'Natural Skin', role: 'Hand, neck & ear tone' },
    ],
  },
];

export interface DevStage {
  id: 'lineart' | 'cool' | 'warm' | 'final';
  step: string;
  label: string;
  shortLabel: string;
  assignment: string;
  image: string;
  notes: string;
}

export const DEVELOPMENT_STAGES: DevStage[] = [
  {
    id: 'lineart',
    step: 'Stage 01',
    label: 'Clean Vector Line Art',
    shortLabel: 'Line Art',
    assignment: 'Assignment 2 · Page 4',
    image: '/assets/portfolio/compare-lineart.png',
    notes:
      'Translated the static standing draft into a dynamic airborne leap pose. Crisp uniform-weight contour paths establish cloth folds, overlapping harness straps, foreshortened shield rings, and raised Nichirin katana.',
  },
  {
    id: 'cool',
    step: 'Stage 02',
    label: 'Flat Colour Study — Cool Scheme',
    shortLabel: 'Cool Scheme',
    assignment: 'Assignment 2 · Page 5',
    image: '/assets/portfolio/compare-cool.png',
    notes:
      'Applied clean flat fills strictly within closed contour layers using an analogous cool palette (navy, midnight indigo, cerulean) to test stealthy tactical readability.',
  },
  {
    id: 'warm',
    step: 'Stage 03',
    label: 'Flat Colour Study — Warm Scheme',
    shortLabel: 'Warm Scheme',
    assignment: 'Assignment 2 · Page 6',
    image: '/assets/portfolio/compare-warm.png',
    notes:
      'Tested a high-energy warm crimson and gold triadic scheme with contrasting teal eyes. The crimson/ivory/gold separation delivered stronger emotional warmth and heroic punch, earning selection for Assignment 3.',
  },
  {
    id: 'final',
    step: 'Stage 04',
    label: 'Final Cel-Shading & Graphic Backdrop',
    shortLabel: 'Final Render',
    assignment: 'Assignment 3 · Page 1',
    image: '/assets/portfolio/compare-final.png',
    notes:
      'Added directional hard-edge cel-shading across garment folds, specular metallic bands on the shield and Nichirin sword, soft contact grounding shadow underneath, and diagonal geometric speed panels.',
  },
];

export const ASSIGNMENT_3_METADATA = [
  { label: 'Course / Assignment', value: 'CMT3222 · Assignment 3 (Final Artwork)' },
  { label: 'Title', value: 'Tanjiro × Captain America — Dynamic Hero Plate' },
  { label: 'Artist', value: 'Muhammad Nazri bin Mohd Bostaman (C25A3257)' },
  { label: 'Chosen Palette', value: 'Scheme 2 — Crimson (#8E2A38), Ivory (#F7E0CC), Gold (#FFCA05)' },
  { label: 'Rendering Approach', value: 'Crisp vector line art with cel-shading & specular highlights' },
  { label: 'Visual Language', value: 'Diagonal action rhythm, figure-ground contrast, heroic silhouette' },
];

export const VISUAL_LANGUAGE_NOTES = [
  {
    title: 'Silhouette & Line Weight',
    detail:
      'Clear outer contour separation lets the airborne limbs, raised katana, and round shield read cleanly at thumbnail or poster scale.',
  },
  {
    title: 'Colour Theory & Focal Contrast',
    detail:
      'Warm crimson and ivory dominate the body while complementary teal eyes and metallic gold accents pull attention directly to the face and shield star.',
  },
  {
    title: 'Diagonal Dynamic Composition',
    detail:
      'Angled geometric slashes behind the figure echo the downward sweep of the blade and legs, creating forward momentum without obscuring the costume.',
  },
  {
    title: 'Hard-Edge Cel-Shading & Materiality',
    detail:
      'Differentiated soft matte cloth folds on the trousers from crisp reflective specular bands on the vibranium shield and steel Nichirin edge.',
  },
];

export const TECHNOLOGY_SKILLS = [
  {
    title: 'Traditional-to-Digital Ideation',
    detail:
      'Rapid pencil thumbnailing to test silhouette options before committing to clean digital construction and turnaround sheets.',
  },
  {
    title: 'Vector Line & Precision Curves',
    detail:
      'Clean, scalable Bézier line art built for sharp rendering at print and screen resolutions with zero pixel jagging.',
  },
  {
    title: 'Colour Blocking & Swatch Discipline',
    detail:
      'Structured flat colour layers paired with exact documented hex palettes to compare analogous and triadic schemes objectively.',
  },
  {
    title: 'Digital Lighting & Graphic Framing',
    detail:
      'Layered cel-shadow shapes, metallic rim bands, grounding cast shadow, and angled poster geometry for finished presentation.',
  },
];

export const REFLECTION = {
  bm: 'Melalui kursus CMT3222 Ilustrasi Digital, saya mempelajari bahawa ilustrasi digital bukan sekadar melukis dengan cantik, tetapi satu proses penyelesaian masalah visual yang tersusun. Bermula daripada memahami definisi bitmap dan vektor serta membuat rujukan imej dalam Tugasan 1, saya sedar betapa pentingnya lakaran thumbnail untuk meneroka pelbagai siluet sebelum memilih reka bentuk akhir. Dalam Tugasan 2, cabaran utama saya ialah mengekalkan ketebalan garisan yang kemas serta membandingkan dua skema warna berdasarkan teori warna—sejuk dan panas—untuk melihat kesannya terhadap mood watak. Akhir sekali, Tugasan 3 mengajar saya bagaimana pencahayaan cel-shading, kilatan logam pada perisai dan pedang, serta komposisi latar pepenjuru dapat menghidupkan sesebuah watak menjadi karya portfolio yang lebih profesional.',
  en: 'Through CMT3222 Digital Illustration, I learned that digital illustration is not merely about drawing nicely—it is a structured visual problem-solving process. Starting from understanding bitmap versus vector fundamentals and gathering focused references in Assignment 1, I discovered how valuable thumbnail sketches are for testing silhouettes before committing to a final draft. In Assignment 2, my main challenge was keeping line art crisp while thoughtfully comparing two colour schemes—cool analogous and warm triadic—to see how colour theory alters heroic mood. Finally, Assignment 3 taught me how directional cel-shading, metallic specular bands across the shield and Nichirin blade, and diagonal geometric framing transform flat line work into a cohesive, portfolio-ready illustration.',
  takeaways: [
    {
      label: 'Assignment 1 · Ideation',
      detail: 'Learned how focused reference boards and five thumbnail studies sharpen originality before rendering.',
    },
    {
      label: 'Assignment 2 · Line & Colour',
      detail: 'Built disciplined clean contours and tested two contrasting hex-documented colour schemes side by side.',
    },
    {
      label: 'Assignment 3 · Final Render',
      detail: 'Applied light direction, material highlights, cast shadow grounding, and dynamic graphic composition.',
    },
  ],
};

export interface PresentationSlide {
  id: string;
  index: number;
  topicTag: string;
  title: string;
  subtitle?: string;
  durationHint: string;
  image?: string;
  secondaryImage?: string;
  bullets: string[];
  speakerNotes: string;
}

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 'slide-cover',
    index: 1,
    topicTag: 'Cover',
    title: 'Tanjiro × Captain America',
    subtitle: 'CMT3222 Digital Illustration · Project 4 Final Presentation (30%)',
    durationHint: '0:00 – 0:25',
    image: '/assets/portfolio/a3-final.png',
    bullets: [
      'Student: Muhammad Nazri bin Mohd Bostaman (C25A3257)',
      'Tutorial Group: SCK_MM2/2',
      'Lecturer: Mohammad Syukran bin Kamal Ruzzaman',
      'Universiti Malaysia Kelantan · Faculty of Creative Technology and Heritage (FTKW)',
    ],
    speakerNotes:
      'Salam and good day to my lecturer and FTKW evaluators. I am Muhammad Nazri bin Mohd Bostaman, matric number C25A3257. Today I will present my creative journey for CMT3222 Digital Illustration: a character concept art fusion of Tanjiro Kamado and Captain America.',
  },
  {
    id: 'slide-def',
    index: 2,
    topicTag: 'i. Definition',
    title: 'Definition of Digital Illustration',
    subtitle: 'Visual communication through bitmap and vector media',
    durationHint: '0:25 – 1:05',
    bullets: [
      'Digital illustration creates visual stories, ideas, and messages using digital tablets and industry software (Photoshop, Photopea, Illustrator).',
      'Bitmap (Raster): Pixel-based artwork ideal for rich textures, gradients, and lighting atmosphere.',
      'Vector: Curve- and path-based artwork that scales infinitely without pixel degradation.',
    ],
    speakerNotes:
      'First, my definition of digital illustration. It is the craft of building imagery with digital tools such as drawing tablets and software like Photoshop, Photopea, or Illustrator to communicate ideas or stories visually. In practice, we work with two foundations: bitmap for rich pixel texture and lighting, and vector for razor-sharp scalable curves.',
  },
  {
    id: 'slide-statement',
    index: 3,
    topicTag: "ii. Artist's Statement",
    title: "Artist's Statement & Abstract",
    subtitle: 'Idea, objectives, subject, creative question, materials, and style',
    durationHint: '1:05 – 2:00',
    image: '/assets/portfolio/final-draft.jpg',
    bullets: [
      'Idea: Fuse Tanjiro’s compassion and perseverance with Steve Rogers’ discipline and duty.',
      'Objective: Craft one original costume preserving unmistakable identity cues from both icons.',
      'Question: How can Taisho-era silhouettes coexist cleanly with modern tactical gear?',
      'Style & Materials: Semi-anime concept art; pencil thumbnails refined into digital vector lines and cel-shading.',
    ],
    speakerNotes:
      'Moving to my artist statement. This project asks whether two very different heroes—Tanjiro Kamado from Demon Slayer and Captain America—can merge into one cohesive original design. My objective was to unite compassion and tactical discipline, combining the Nichirin sword and Hanafuda earrings with the winged star mask and shield in a semi-anime concept art style.',
  },
  {
    id: 'slide-refs',
    index: 4,
    topicTag: 'iii. Design Process',
    title: 'Visual Research & Reference Board',
    subtitle: 'Costumes, props, Taisho garments, and master artists',
    durationHint: '2:00 – 2:45',
    image: '/assets/portfolio/a1-ref-01.jpg',
    secondaryImage: '/assets/portfolio/a1-ref-02.jpg',
    bullets: [
      'Studied Tanjiro’s Corps uniform, checkered haori, Hanafuda earrings, and Taisho-era garments.',
      'Referenced both classic and tactical Captain America suits plus circular shield geometry.',
      'Artistic benchmarks: Loish, Ross Tran, Jack Kirby, and Stanley Lau (Artgerm).',
    ],
    speakerNotes:
      'Before sketching, I compiled reference sheets covering costumes, weapons, and historical Taisho-era clothing. I also studied four professional artists—Loish for colour flow, Ross Tran for anime energy, Jack Kirby for classic superhero foreshortening, and Stanley Lau for polished costume rendering.',
  },
  {
    id: 'slide-sketches',
    index: 5,
    topicTag: 'iii. Design Process',
    title: 'Ideation Thumbnails & Iterations',
    subtitle: 'Five pencil studies testing silhouette, gear, and action',
    durationHint: '2:45 – 3:25',
    image: '/assets/portfolio/thumb-1b.jpg',
    secondaryImage: '/assets/portfolio/thumb-2.jpg',
    bullets: [
      'Explored twin shield-blades, traditional haori hybrid, and sleek tactical harness variants.',
      'Selected the airborne leaping pose rhythm from Exploration 02.',
      'Carried the masked tactical silhouette and shield strap turnaround from Exploration 03 forward.',
    ],
    speakerNotes:
      'Next are my pencil ideation sketches. Exploring five concepts allowed me to reject cluttered ideas like twin sword-shields and instead pair the sleek masked tactical suit from Exploration 03 with the energetic airborne leap from Exploration 02.',
  },
  {
    id: 'slide-draft',
    index: 6,
    topicTag: 'iii. Design Process',
    title: 'Final Draft to Clean Line Art',
    subtitle: 'Refining the static draft into an airborne action pose',
    durationHint: '3:25 – 4:05',
    image: '/assets/portfolio/final-draft.jpg',
    secondaryImage: '/assets/portfolio/compare-lineart.png',
    bullets: [
      'Streamlined costume into readable shapes: X-harness, rolled sleeves, cargo pants, shin guards.',
      'Replaced the "A" emblem with a unified five-point star on the winged mask.',
      'Re-posed from neutral standing stance into a dynamic leap holding blade and shield high.',
    ],
    speakerNotes:
      'Comparing the Assignment 1 final draft on the left to Assignment 2 line art on the right shows the biggest creative breakthrough: translating the chosen tactical costume into a dynamic mid-air leap with crisp, balanced vector contours.',
  },
  {
    id: 'slide-schemes',
    index: 7,
    topicTag: 'iv. Visual Language',
    title: 'Two Colour Schemes & Theory',
    subtitle: 'Cool analogous study versus warm triadic heroic palette',
    durationHint: '4:05 – 4:50',
    image: '/assets/portfolio/a2-scheme-cool.png',
    secondaryImage: '/assets/portfolio/a2-scheme-warm.png',
    bullets: [
      'Scheme 1 (Cool Analogous): Navy, midnight indigo, and cerulean deliver a restrained stealth mood.',
      'Scheme 2 (Warm Triadic): Deep crimson, ivory, and gold create bold heroic urgency with teal eyes.',
      'Scheme 2 was chosen for Assignment 3 due to stronger figure-ground energy and focal clarity.',
    ],
    speakerNotes:
      'For visual language and colour theory in Assignment 2, I tested two contrasting schemes on the exact same line art. Scheme 1 uses cool analogous blues for a tactical mood. Scheme 2 pairs deep crimson, ivory, and gold with contrasting teal eyes. Scheme 2 stood out immediately and became the foundation for my final artwork.',
  },
  {
    id: 'slide-final',
    index: 8,
    topicTag: 'iv. Visual Language',
    title: 'Assignment 3 — Final Render & Visual Literacy',
    subtitle: 'Cel-shading, metallic highlights, and diagonal speed composition',
    durationHint: '4:50 – 5:40',
    image: '/assets/portfolio/a3-final.png',
    bullets: [
      'Consistent top-left light source defines crisp hard-edge shadow planes across fabric folds.',
      'Specular reflective bands differentiate steel blade and shield from matte cargo trousers.',
      'Diagonal geometric crimson and peach-gold panels amplify downward leap momentum.',
    ],
    speakerNotes:
      'Here is Assignment 3, my final rendered artwork. I used hard-edge cel-shading across the clothing folds, crisp specular highlights on the metal shield and Nichirin sword to distinguish material textures, and diagonal geometric backing shapes that echo the character’s motion axis.',
  },
  {
    id: 'slide-tech',
    index: 9,
    topicTag: 'v. Technology & Skills',
    title: 'Technology & Digital Skills Used',
    subtitle: 'From pencil paper to layered digital production',
    durationHint: '5:40 – 6:15',
    image: '/assets/portfolio/compare-final.png',
    bullets: [
      'Hybrid workflow: paper thumbnailing transitioned into digital tablet drawing.',
      'Vector contour accuracy for crisp, resolution-independent line work.',
      'Exact hex palette management, clean flat-fill layering, directional cel-shading, and poster framing.',
    ],
    speakerNotes:
      'In terms of technology and digital skills, I combined traditional pencil sketching for fast ideation with digital tablet software for vector line precision, organized flat-colour layers documented with hex swatches, directional shading, and clean graphic layout for both web and PDF presentation.',
  },
  {
    id: 'slide-reflection',
    index: 10,
    topicTag: 'Reflection',
    title: 'Course Reflection & Closing',
    subtitle: 'Key growth across CMT3222 Ilustrasi Digital',
    durationHint: '6:15 – 6:45',
    bullets: [
      'Learned to treat digital illustration as structured visual problem solving, not just decoration.',
      'Understood how research, iteration, and colour theory directly strengthen storytelling impact.',
      'Ready to apply disciplined silhouette, line, and lighting workflows to future FTKW projects.',
      'Thank you for evaluating my CMT3222 final portfolio.',
    ],
    speakerNotes:
      'To conclude, CMT3222 transformed how I approach illustration. I learned to slow down during ideation, test colour theory purposefully, and finish with confident lighting and composition. Thank you very much for your time and feedback.',
  },
];
