import { R2 } from '@/lib/r2-assets'

export const COMPANY = {
  legalName: 'Hefei Xinyi Printing Co., Ltd.',
  brand: 'Xinyi Printing',
  founded: 'July 5, 2006',
  address:
    'Units 102 & 103, Building 13, Zhongnan High-Tech Jinxiang Intelligent Manufacturing Industrial Park, Intersection of Fenglehe Avenue and Leiyang Road, Huagang Town, Feixi County, Hefei, Anhui, China',
  phone: '+86 135 0569 4929',
  phoneHref: 'tel:+8613505694929',
  email: 'info@xinyicustomlabels.com',
  emailHref: 'mailto:info@xinyicustomlabels.com',
  markets: ['Europe', 'North America', 'Southeast Asia'],
}

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Cases', href: '/cases' },
  { label: 'Factory', href: '/factory' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]

export const IMG = {
  logo: R2.logo,
  heroFactory: R2.banners[0],
  heroPress: R2.banners[1],
  heroProducts: R2.banners[2],
  cert: R2.certs.highTech,
  rotary: R2.company.rotaryLabelPress,
  entrance: R2.company.entrance,
  offset: R2.company.offsetPress,
  digital: R2.company.digitalColorPress,
  office: R2.company.office,
}

export const IMG_ALT: Record<string, string> = {
  [R2.banners[0]]: 'Xinyi Printing modern glass and steel plant at sunrise',
  [R2.banners[1]]: 'Web press running printed label rolls inside a clean workshop',
  [R2.banners[2]]: 'Instruction manuals, label rolls and color labels arranged on a display',
  [R2.certs.highTech]: 'High-Tech Enterprise Certificate GR202434004956 of Hefei Xinyi Printing Co., Ltd.',
  [R2.certs.rohsPdf]: 'RoHS Attestation of Compliance TRCN-24179HXP01 for coated paper stickers',
  [R2.certs.printingLicense]: 'Printing Business License of Hefei Xinyi Printing Co., Ltd.',
  [R2.certs.businessLicense]: 'Business License of Hefei Xinyi Printing Co., Ltd.',
  [R2.company.entrance]: 'Hefei Xinyi Printing Co., Ltd. plant entrance signboard',
  [R2.company.offsetPress]: 'Sheet-fed offset printing press in the conventional printing workshop',
  [R2.company.pressControl]: 'Roll-fed laminating and protective film coating unit in the workshop',
  [R2.company.foldingMachine]: 'Paper folding machine for pharmaceutical leaflets and inserts',
  [R2.company.office]: 'Order coordination and prepress office at Hefei Xinyi Printing',
  [R2.company.digitalColorPress]: 'Production digital color press for short runs and proofs',
  [R2.company.bookletFinishing]: 'Booklet finishing unit on the post-press binding line',
  [R2.company.highSpeedPrinter]: 'High-speed production printer in the digital printing workshop',
  [R2.company.laminatingMachine]: 'Roll laminating machine for covers and protective finishes',
  [R2.company.rotaryLabelPress]: 'Six-color rotary label printing press line',
  [R2.company.dieCuttingMachine]: 'Label die-cutting station for custom shapes',
  [R2.company.paperCutter]: 'Programmable paper guillotine cutter for manual trimming',
  [R2.company.bindingMachine]: 'Booklet binding machine on the post-press line',
}

export const KPIS = [
  { value: 2006, decimals: 0, prefix: '', suffix: '', group: false, label: 'Established', note: 'Source factory' },
  { value: 3600, decimals: 0, prefix: '', suffix: ' m²', group: true, label: 'Plant Area', note: '6 standardized workshops' },
  { value: 1.2, decimals: 1, prefix: '', suffix: 'M', group: false, label: 'Manuals / Month', note: 'Monthly capacity' },
  { value: 5, decimals: 0, prefix: '', suffix: 'M', group: false, label: 'Label Sets / Month', note: 'Monthly capacity' },
  { value: 80, decimals: 0, prefix: '', suffix: '%', group: false, label: 'Automated Production', note: '15-Day Standard Lead Time' },
]

export const WHY = [
  {
    kicker: 'Since July 5, 2006',
    title: 'Direct source printing factory in Hefei',
    body: 'Twenty years focused on instruction manuals, package leaflets and self-adhesive labels—quoted, proofed, printed and packed under one roof.',
    points: ['Direct factory pricing & prepress file checks', 'Pre-production sample approval before mass runs', 'Dedicated OEM / ODM export production team'],
  },
  {
    kicker: '3,600 m² Facility',
    title: 'Six workshops & four production lines',
    body: 'Dedicated digital, offset, rotary label, post-press binding, inspection and finished-goods warehousing zones.',
    points: ['Clean separation of leaflet folding & label die-cutting', 'Counted bundles & neutral export cartons'],
  },
  {
    kicker: '80% Automated',
    title: 'Digital, web & six-color rotary fleet',
    body: 'Four high-speed digital printers, one double-sided web press, one six-color rotary label press and automated binding lines.',
    points: ['Consistent color registration on high-volume runs', 'Variable barcode, QR code and serial printing'],
  },
  {
    kicker: '15-Day Standard Delivery',
    title: '1.2M manuals & 5M label sets monthly',
    body: 'Scalable capacity for both urgent pilot batches and recurring export container schedules.',
    points: ['Prioritized scheduling for urgent orders', 'Workshop progress photos during production'],
  },
  {
    kicker: 'Export Compliance',
    title: 'Serving Europe, North America & Southeast Asia',
    body: 'Cross-border export experience with full documentation: test reports, certificates of origin and RoHS attestation TRCN-24179HXP01.',
    points: ['80 g coated paper sticker covered by RoHS EU 2015/863', 'EXW, FOB and CIF quotation options'],
  },
]

export type CaseStudy = {
  slug: string
  sector: string
  icon: 'appliances' | 'pharma' | 'food' | 'cosmetics' | 'automotive'
  headline: string
  manual: string
  label: string
  summary: string
  requirements: string[]
}

export const CASES: CaseStudy[] = [
  {
    slug: 'home-appliances',
    sector: 'Home Appliances',
    icon: 'appliances',
    headline: 'Matched user manuals, wiring diagrams & energy rating labels',
    manual: 'appliance-user-manuals',
    label: 'energy-efficiency-labels',
    summary: 'Appliance exporters need model-matched multilingual user manuals, durable matte silver or PET nameplates, energy labels and flammable-gas warnings delivered on one synchronized schedule.',
    requirements: ['Saddle-stitched multilingual user manuals with diagrams & QR codes', 'Matte silver & PET rating plates and circuit diagrams up to 285 × 285 mm', 'Market-specific energy rating bars & safety warning labels'],
  },
  {
    slug: 'pharmaceuticals',
    sector: 'Pharmaceuticals',
    icon: 'pharma',
    headline: 'High-legibility folded inserts & medicine bottle roll labels',
    manual: 'pharmaceutical-package-inserts',
    label: 'pharmaceutical-labels',
    summary: 'Dosage tables and regulatory text must remain razor-sharp on thin folded package inserts and compact bottle or carton labels without ink bleed.',
    requirements: ['Crisp small-print black text on thin folded leaflet stock', 'Counted, tightly folded bundles ready for cartoning lines', 'Roll or sheet pharmaceutical labels on coated, synthetic or PET stock'],
  },
  {
    slug: 'food-packaging',
    sector: 'Food & Beverage',
    icon: 'food',
    headline: 'Food-compliant full-color labels & outer carton traceability',
    manual: 'pharmaceutical-package-inserts',
    label: 'food-labels',
    summary: 'Packaged foods require vivid shelf labels on compliant stocks paired with serialized outer-carton barcode labels for export logistics.',
    requirements: ['Coated and synthetic papers meeting food production requirements', 'Single-design personalization and custom die-cut outlines', 'Outer carton labels with variable barcodes, QR codes and batch numbers'],
  },
  {
    slug: 'cosmetics',
    sector: 'Cosmetics & Personal Care',
    icon: 'cosmetics',
    headline: 'Clear PET no-label look & custom die-cut feature badges',
    manual: 'pharmaceutical-package-inserts',
    label: 'clear-pet-labels',
    summary: 'Glass bottles and personal care containers rely on moisture-resistant transparent PET labels and bright shaped badges that hold clean color registration.',
    requirements: ['Transparent PET labels in sheets or machine-ready rolls', 'Custom die-cut round, wave and shaped full-color badges', 'Consistent registration across multi-SKU cosmetic lines'],
  },
  {
    slug: 'automotive-industrial',
    sector: 'Automotive & Electrical Parts',
    icon: 'automotive',
    headline: 'Variable-data part IDs, blank thermal rolls & hazard labels',
    manual: 'appliance-user-manuals',
    label: 'barcode-qr-code-labels',
    summary: 'Component and electrical accessory makers pair installation manuals with variable QR/barcode tags, small accessory markings and blank on-demand thermal rolls.',
    requirements: ['Sequential barcodes, QR codes and running serial numbers', 'Die-cut electrical accessory dots and durable matte silver tags', 'Blank thermal/PET rolls and orange hazardous waste labels'],
  },
]

export const EQUIPMENT = [
  { qty: '4 Units', name: 'High-Speed Digital Printers', note: 'Color & monochrome short runs, proofs & variable codes' },
  { qty: '1 Unit', name: 'Double-Sided Web Press', note: 'High-speed dual-side printing for manuals & leaflets' },
  { qty: '1 Unit', name: 'Six-Color Rotary Label Press', note: 'Roll-to-roll full-color labels up to 285 × 285 mm' },
  { qty: 'Multi-Line', name: 'Post-Press Binding & Finishing', note: 'Folding, saddle stitching, lamination, die-cutting & trimming' },
]

export const LINES = [
  { name: 'Digital & Variable-Data Line', detail: 'Rapid sampling, multilingual short runs and serialized QR/barcode printing.' },
  { name: 'Offset & Web Manual Line', detail: 'High-volume instruction booklets and thin folded pharmaceutical inserts.' },
  { name: 'Six-Color Rotary Label Line', detail: 'Continuous self-adhesive label printing, lamination and precision die-cutting.' },
  { name: 'Post-Press Binding & QC Line', detail: 'Folding, binding, programmable guillotines, inspection and export packing.' },
]

export const WORKSHOPS = [
  { name: 'Digital Printing Workshop', detail: '4 high-speed color & mono digital presses for rapid proofs, short runs and variable data.' },
  { name: 'Conventional Printing Workshop', detail: 'Sheet-fed offset presses and 1 double-sided web press for bulk manuals and leaflets.' },
  { name: 'Label Printing Workshop', detail: '1 six-color rotary label press and precision die-cutting units for roll and sheet labels.' },
  { name: 'Post-Press Binding Workshop', detail: 'Paper folding, saddle stitching, roll laminating and programmable guillotine trimming.' },
  { name: 'Quality Inspection Workshop', detail: 'In-process color, text legibility, registration and die-cut verification against approved samples.' },
  { name: 'Sorting & Finished-Goods Warehouse', detail: 'Counted bundling, neutral export packaging and coordinated 15-day standard dispatch.' },
]

export const FACTORY_GALLERY = [
  { group: 'Rotary Label Printing & Die-Cutting', src: R2.company.rotaryLabelPress, title: 'Six-color rotary label press line', caption: 'Rotary label press running continuous self-adhesive webs in the label workshop.' },
  { group: 'Rotary Label Printing & Die-Cutting', src: R2.company.dieCuttingMachine, title: 'Precision label die-cutting station', caption: 'Dedicated die-cutting machine producing custom shapes, sheets and machine-ready rolls.' },
  { group: 'Digital Printing Workshop', src: R2.company.digitalColorPress, title: 'Production digital color press', caption: 'Digital color press for fast sample proofs, short runs and multi-SKU batches.' },
  { group: 'Digital Printing Workshop', src: R2.company.highSpeedPrinter, title: 'High-speed production printer', caption: 'High-speed monochrome and variable-data production printing unit.' },
  { group: 'Conventional Printing Workshop', src: R2.company.offsetPress, title: 'Sheet-fed offset printing press', caption: 'Conventional press for high-volume instruction manuals and fine-text leaflets.' },
  { group: 'Conventional Printing Workshop', src: R2.company.pressControl, title: 'Roll-fed laminating unit', caption: 'In-line protective film lamination machine for instruction manuals and printed covers.' },
  { group: 'Post-Press Binding & Finishing', src: R2.company.foldingMachine, title: 'Automatic paper folding machine', caption: 'Precision folding line for pharmaceutical inserts and multi-fold leaflets.' },
  { group: 'Post-Press Binding & Finishing', src: R2.company.bindingMachine, title: 'Booklet binding machine', caption: 'Post-press binding line for multi-page appliance and equipment manuals.' },
  { group: 'Post-Press Binding & Finishing', src: R2.company.bookletFinishing, title: 'Booklet finishing unit', caption: 'In-line trimming and finishing station for clean spine presentation.' },
  { group: 'Post-Press Binding & Finishing', src: R2.company.laminatingMachine, title: 'Roll laminating machine', caption: 'Protective film lamination for durable covers and coated labels.' },
  { group: 'Post-Press Binding & Finishing', src: R2.company.paperCutter, title: 'Programmable paper guillotine', caption: 'Programmable high-accuracy cutter for flat sheets and finished booklets.' },
]

export const ABOUT_GALLERY = [
  { src: R2.company.entrance, title: 'Factory entrance', caption: 'Hefei Xinyi Printing Co., Ltd. signboard at Jinxiang Intelligent Manufacturing Industrial Park.' },
  { src: R2.company.office, title: 'Prepress & order office', caption: 'Dedicated staff coordinating artwork checks, sample approvals and export schedules.' },
]

export type CertItem = {
  id: string
  title: string
  number: string
  detail: string
  description: string
  image: string
  secondaryImage?: string
  secondaryLabel?: string
}

export const CERTS: CertItem[] = [
  {
    id: 'high-tech',
    title: 'High-Tech Enterprise Certificate',
    number: 'GR202434004956',
    detail: 'Issued Nov 28, 2024 · Hefei Xinyi Printing Co., Ltd.',
    description: 'Recognized High-Tech Enterprise certificate held by Hefei Xinyi Printing Co., Ltd. (Certificate No. GR202434004956, issued November 28, 2024).',
    image: R2.certs.highTech,
  },
  {
    id: 'rohs',
    title: 'RoHS Attestation of Compliance',
    number: 'TRCN-24179HXP01',
    detail: 'EU 2015/863 · EN IEC 63000:2018 · Issued Jun 27, 2024',
    description: 'Attestation of Compliance covering Copperplate Paper Sticker (80 g coated face paper, 60 g glassine base paper, hot-melt adhesive) under RoHS Directive (EU) 2015/863 amending Directive 2011/65/EU and EN IEC 63000:2018. Base of attestation: EC Declaration of Conformity No. WYN20240625HCF-1.',
    image: R2.certs.rohsPdf,
  },
  {
    id: 'printing-license',
    title: 'Printing Business License',
    number: 'Official Printing Permit',
    detail: 'Holder: Hefei Xinyi Printing Co., Ltd.',
    description: 'Official Printing Business License authorizing Hefei Xinyi Printing Co., Ltd. to conduct packaging, label and technical manual printing operations.',
    image: R2.certs.printingLicense,
    secondaryImage: R2.certs.printingLicenseAlt,
    secondaryLabel: 'Second photo of Printing Business License',
  },
  {
    id: 'business-license',
    title: 'Business License',
    number: 'Established July 5, 2006',
    detail: 'Holder: Hefei Xinyi Printing Co., Ltd.',
    description: 'Official corporate Business License of Hefei Xinyi Printing Co., Ltd., registered at Zhongnan High-Tech Jinxiang Intelligent Manufacturing Industrial Park, Feixi County, Hefei, Anhui.',
    image: R2.certs.businessLicense,
    secondaryImage: R2.certs.businessLicenseCopy,
    secondaryLabel: 'Duplicate copy of Business License',
  },
]

export const PATENT_CERTS: CertItem[] = [
  {
    id: 'patent-01',
    title: 'Flatbed Printing Press for Sticky Notes',
    number: 'ZL 2023 2 0921177.X',
    detail: 'Utility Model Patent · Filed Apr 23, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent held by Hefei Xinyi Printing Co., Ltd. for precision flatbed printing of sticky notes and paper pads.',
    image: R2.certs.patents[0],
  },
  {
    id: 'patent-02',
    title: 'Adhesive Binding Machine for Sticky Notes',
    number: 'ZL 2023 2 0921176.5',
    detail: 'Utility Model Patent · Filed Apr 23, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent covering automated adhesive binding mechanisms for high-consistency sticky note blocks.',
    image: R2.certs.patents[1],
  },
  {
    id: 'patent-03',
    title: 'Case-Making & Binding Machine for Sticky Notes',
    number: 'ZL 2023 2 0921180.1',
    detail: 'Utility Model Patent · Filed Apr 23, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for automated cover-casing and forming of custom sticky note and booklet sets.',
    image: R2.certs.patents[2],
  },
  {
    id: 'patent-04',
    title: 'Ink Drying Device',
    number: 'ZL 2023 2 1081064.X',
    detail: 'Utility Model Patent · Filed May 8, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for rapid, uniform ink curing and drying across high-speed printing presses.',
    image: R2.certs.patents[3],
  },
  {
    id: 'patent-05',
    title: 'Book Adhesive Binding Machine',
    number: 'ZL 2023 2 1090548.0',
    detail: 'Utility Model Patent · Filed May 8, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for precision adhesive bookbinding of technical manuals and multi-page booklets.',
    image: R2.certs.patents[4],
  },
  {
    id: 'patent-06',
    title: 'Paper Gluing Device',
    number: 'ZL 2023 2 1388172.1',
    detail: 'Utility Model Patent · Filed Jun 2, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for controlled, even adhesive coating in paper converting and packaging production.',
    image: R2.certs.patents[5],
  },
  {
    id: 'patent-07',
    title: 'Paper Creasing Machine',
    number: 'ZL 2023 2 1821819.5',
    detail: 'Utility Model Patent · Filed Jul 11, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for accurate paper creasing and scoring of folded manuals, inserts and cartons.',
    image: R2.certs.patents[6],
  },
  {
    id: 'patent-08',
    title: 'Paper Hot Foil Stamping Device',
    number: 'ZL 2023 2 1821823.1',
    detail: 'Utility Model Patent · Filed Jul 11, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for precision hot foil stamping finishes on custom labels and packaging.',
    image: R2.certs.patents[7],
  },
  {
    id: 'patent-09',
    title: 'Paper Spine-Heating Binding Machine',
    number: 'ZL 2023 2 1821803.4',
    detail: 'Utility Model Patent · Filed Jul 11, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for thermal spine-finishing and durable binding of manuals and booklets.',
    image: R2.certs.patents[8],
  },
  {
    id: 'patent-10',
    title: 'Paper Lamination Equipment',
    number: 'ZL 2023 2 1388169.X',
    detail: 'Utility Model Patent · Filed Jun 2, 2023 · CNIPA',
    description: 'CNIPA Utility Model Patent for smooth protective film lamination across printed labels, covers and sheets.',
    image: R2.certs.patents[9],
  },
]

export const PROCESS = [
  { title: 'Artwork & Spec Review', text: 'Share your PDF/AI artwork, dimensions (up to 285 × 285 mm), paper or film stock, roll/sheet format and quantity.' },
  { title: 'Pre-Production Sample Approval', text: 'We produce physical proofs for your confirmation on color, text legibility, adhesive stock and folding or die-cut fit.' },
  { title: 'Automated Printing & Finishing', text: 'Mass production runs across our digital, offset, six-color rotary label and post-press binding lines at 80% automation.' },
  { title: 'Inspection & 15-Day Dispatch', text: 'Every batch is checked against your approved sample, packed in counted export cartons and shipped with compliance paperwork.' },
]

export const FAQ_GROUPS = [
  {
    group: 'Pricing & Trade Terms',
    items: [
      { id: 'faq-12', q: 'Do you offer tiered pricing?', a: 'Yes. We provide tiered pricing based on order quantity, label or manual size, material stock and finishing requirements.' },
      { id: 'faq-13', q: 'Does the price include packaging, shipping, or taxes?', a: 'Default quotations include standard neutral export packaging and exclude international freight and taxes. We can quote EXW, FOB or CIF terms on request.' },
      { id: 'faq-14', q: 'Do you offer long-term cooperation pricing or bulk discounts?', a: 'Yes. For recurring bulk orders we provide structured volume discounts and stable contract pricing.' },
    ],
  },
  {
    group: 'Sampling, Scheduling & Production Updates',
    items: [
      { id: 'faq-19', q: 'Do you support sample approval before mass production?', a: 'Yes. All custom orders go through pre-production sample confirmation before mass printing begins.' },
      { id: 'faq-23', q: 'Will lead time be extended during peak seasons?', a: 'We plan raw materials and production capacity in advance for peak periods, and notify buyers early if any schedule adjustment is needed.' },
      { id: 'faq-24', q: 'Do you support urgent or expedited production?', a: 'Yes. Urgent orders can be prioritized in our production schedule based on specifications and current line load.' },
      { id: 'faq-25', q: 'Can you provide production progress updates?', a: 'Yes. We share milestone updates and can send workshop production photos during printing and finishing.' },
    ],
  },
]
