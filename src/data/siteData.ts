export interface SurveyService {
  id: string;
  code: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  methodology: string[];
  deliverables: string[];
  idealFor: string[];
  schematicType: SchematicType;
}

export interface CoreServiceCard {
  id: string;
  code: string;
  name: string;
  description: string;
  overview: string;
  scopeHighlights: string[];
  deliverables: string[];
  iconKey:
    | "hadbastu"
    | "sketch-11e"
    | "tatkal-podi"
    | "alienation"
    | "topographical"
    | "marking"
    | "measured"
    | "geotechnical"
    | "dgps"
    | "cadastral"
    | "lidar"
    | "alignment"
    | "quantity";
}

export const CORE_SERVICES_CATALOG: CoreServiceCard[] = [
  {
    id: "hadbastu",
    code: "01",
    name: "Hadbastu",
    description: "Boundary fixation and land parcel demarcation survey services.",
    overview:
      "Field measurement and boundary demarcation support to verify physical parcel limits against client-provided land reference records.",
    scopeHighlights: [
      "Site perimeter survey and existing boundary feature capture",
      "Corner point verification and on-site demarcation staking",
      "Area reconciliation against supplied parcel sketches",
    ],
    deliverables: ["Dimensioned boundary drawing (DWG & PDF)", "Parcel area & corner coordinate schedule"],
    iconKey: "hadbastu",
  },
  {
    id: "11e-sketch",
    code: "02",
    name: "11E Sketch",
    description: "Survey sketch preparation for land division and property documentation.",
    overview:
      "Structured field measurement and technical sketch drafting supporting land subdivision and property documentation workflows.",
    scopeHighlights: [
      "Accurate measurement of parent and subdivided parcel boundaries",
      "Clear depiction of access pathways, adjoining limits, and area splits",
      "Clean scaled drawing preparation for client documentation use",
    ],
    deliverables: ["Scaled survey sketch (PDF & DWG)", "Subdivision area calculation sheet"],
    iconKey: "sketch-11e",
  },
  {
    id: "tatkal-podi",
    code: "03",
    name: "Tatkal Podi",
    description: "Field measurement and parcel subdivision survey assistance.",
    overview:
      "Dedicated parcel measurement and boundary marking support for landowners preparing agricultural or non-agricultural subdivision layouts.",
    scopeHighlights: [
      "Total Station field observation of existing land parcel extents",
      "Physical marking of proposed internal division boundaries",
      "Cross-checked perimeter and diagonal measurements",
    ],
    deliverables: ["Subdivision boundary plan (DWG & PDF)", "Marked field reference pegs"],
    iconKey: "tatkal-podi",
  },
  {
    id: "alienation",
    code: "04",
    name: "Alienation",
    description: "Land survey and mapping support for land conversion workflows.",
    overview:
      "Accurate site boundary, access road, and land extent mapping prepared to assist clients during land-use conversion planning.",
    scopeHighlights: [
      "Measurement of total site extent and adjacent road frontage",
      "Documentation of existing structures, utilities, and setbacks",
      "Prepared drawings formatted for planning and consultant review",
    ],
    deliverables: ["Site extent & boundary map (DWG & PDF)", "Area statement in metric and local units"],
    iconKey: "alienation",
  },
  {
    id: "topographical-surveys",
    code: "05",
    name: "Topographical Surveys",
    description: "Mapping of natural terrain, structures, utilities, and spot elevations.",
    overview:
      "Comprehensive digital capture of existing ground features, trees, roads, drainage lines, built structures, and spot Reduced Levels (RL).",
    scopeHighlights: [
      "Traverse control setup and benchmark verification",
      "Detailed planimetric and elevation data capture across the site",
      "Contour generation and clean layered CAD drafting",
    ],
    deliverables: ["Layered AutoCAD drawing (.DWG / .DXF)", "Scaled PDF sheets & CSV/Excel RL table"],
    iconKey: "topographical",
  },
  {
    id: "marking-staking-out-works",
    code: "06",
    name: "Marking / Staking Out Works",
    description: "On-site setting out of plot corners, building grids, columns, and alignments.",
    overview:
      "Translating approved architectural and structural CAD coordinates directly onto the ground for accurate construction execution.",
    scopeHighlights: [
      "Control baseline setup clear of active excavation zones",
      "Column centerlines, footing offsets, and plot corner stakeout",
      "Independent check verification with site engineering staff",
    ],
    deliverables: ["Physical ground markings & reference offsets", "Setting-out coordinate reference sheet"],
    iconKey: "marking",
  },
  {
    id: "measured-drawings",
    code: "07",
    name: "Measured Drawings",
    description: "Field-measured architectural and structural reference CAD drawings.",
    overview:
      "Systematic on-site measurement of existing buildings, interiors, facades, and site layouts to create accurate as-existing CAD documentation.",
    scopeHighlights: [
      "Precise dimension capture of built footprints, columns, and openings",
      "Floor level and ceiling height verification",
      "Clean architectural and structural CAD drafting",
    ],
    deliverables: ["As-existing floor plans & sections (DWG & PDF)", "Key dimension & level summary"],
    iconKey: "measured",
  },
  {
    id: "geotechnical-investigation",
    code: "08",
    name: "Geotechnical Investigation",
    description: "Site survey coordination and ground data support for geotechnical engineering.",
    overview:
      "Borehole location staking, elevation referencing, and site coordination support for soil investigation programs prior to foundation design.",
    scopeHighlights: [
      "Accurate layout marking of proposed borehole and trial pit locations",
      "Reduced Level (RL) recording at every test point",
      "Integration of test locations onto the site topographical base map",
    ],
    deliverables: ["Georeferenced borehole location map (DWG & PDF)", "Test-point coordinate & RL register"],
    iconKey: "geotechnical",
  },
  {
    id: "dgps-surveys",
    code: "09",
    name: "DGPS Surveys",
    description: "Differential GPS positioning for georeferenced control and wide-area mapping.",
    overview:
      "GNSS/DGPS field observation for establishing georeferenced primary control points and mapping extensive land parcels or corridors.",
    scopeHighlights: [
      "Georeferenced base-and-rover coordinate network setup",
      "Large-area perimeter and feature data collection",
      "Seamless tie-in for downstream Total Station and CAD work",
    ],
    deliverables: ["Georeferenced coordinate dataset (CSV/XLSX)", "CAD map & control station register"],
    iconKey: "dgps",
  },
  {
    id: "cadastral-mapping",
    code: "10",
    name: "Cadastral Mapping",
    description: "Land parcel boundary mapping and structured property layout documentation.",
    overview:
      "Detailed mapping of parcel extents, subdivisions, access corridors, and spatial boundaries for estate, institutional, and land records.",
    scopeHighlights: [
      "Field survey of multi-parcel layouts and boundary monuments",
      "Reconciliation of parcel dimensions and area schedules",
      "Clean multi-layer CAD and print-ready parcel sheets",
    ],
    deliverables: ["Cadastral parcel map (DWG & PDF)", "Structured lot area & boundary schedule"],
    iconKey: "cadastral",
  },
  {
    id: "lidar-surveys",
    code: "11",
    name: "Lidar Surveys",
    description: "High-density terrain and surface point-cloud surveying solutions.",
    overview:
      "Dense spatial surface capture supporting detailed terrain modeling, contour extraction, and large-scale engineering planning.",
    scopeHighlights: [
      "Ground control point coordination for spatial alignment",
      "High-density elevation and surface terrain modeling",
      "Contour and cross-section extraction for civil engineering",
    ],
    deliverables: ["Processed terrain contours & CAD surfaces", "Elevation grid & project documentation"],
    iconKey: "lidar",
  },
  {
    id: "alignment-surveys",
    code: "12",
    name: "Alignment Surveys",
    description: "Route, road, and corridor centerline alignment and profile surveys.",
    overview:
      "Linear surveying for highways, access roads, pipelines, and utility corridors including chainage marking, L-sections, and cross-sections.",
    scopeHighlights: [
      "Centerline staking and chainage interval marking along the corridor",
      "Longitudinal and cross-sectional ground level profiling",
      "Corridor feature and crossing utility documentation",
    ],
    deliverables: ["Alignment plan, L-section & X-section CAD drawings", "Chainage coordinate & RL tables"],
    iconKey: "alignment",
  },
  {
    id: "quantity-surveying",
    code: "13",
    name: "Quantity Surveying",
    description: "Earthwork volume, cut-and-fill, and site measurement calculations.",
    overview:
      "Survey-backed earthwork quantity computation comparing pre-excavation, intermediate, and post-grading ground surfaces.",
    scopeHighlights: [
      "Initial ground level (OGL) and finished/progress level surveys",
      "Cut-and-fill volume computation from verified terrain grids",
      "Clear cross-section sheets supporting billing and planning review",
    ],
    deliverables: ["Earthwork cut-and-fill volume report (PDF/XLSX)", "Cross-section comparison CAD drawings"],
    iconKey: "quantity",
  },
];

export type SchematicType =
  | "topographical"
  | "total-station"
  | "boundary"
  | "contour"
  | "layout"
  | "as-built";

export interface ProjectScopeItem {
  id: string;
  title: string;
  category: string;
  serviceId: string;
  schematicType: SchematicType;
  siteType: string;
  deliverableFormat: string;
  scopeSummary: string;
  workflowNotes: string[];
}

export interface DeliverableFormat {
  id: string;
  title: string;
  formatTag: string;
  description: string;
  usage: string;
}

export interface TestimonialSlot {
  id: string;
  sector: string;
  serviceType: string;
  statusLabel: string;
  placeholderGuidance: string;
}

export const BRAND_INFO = {
  name: "GeoAxis Surveys",
  domain: "geoaxissurveys.in",
  industry: "Land Surveying & Geodetic Engineering",
  email: "surveysgeoaxis@gmail.com",
  phoneDisplay: "+91 81050 25743",
  phoneHref: "tel:+918105025743",
  whatsappNumber: "918105025743",
  officeAddress: "Hebbal, Bengaluru, Karnataka, India",
  serviceRegionPlaceholder: "[Primary Service Regions — Available across local & outstation project sites upon scheduling]",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello GeoAxis Surveys, I would like to request a consultation and quotation for a land surveying project.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${text}`;
}

export const SURVEY_SERVICES: SurveyService[] = [
  {
    id: "topographical-survey",
    code: "01",
    name: "Topographical Survey",
    shortDescription:
      "Detailed mapping of natural terrain features, built structures, utilities, road networks, and spot elevations prior to site planning.",
    fullDescription:
      "Topographical surveys establish an accurate digital record of existing ground conditions. We capture man-made structures, trees, drainage paths, utility poles, compound walls, and ground elevations so architects and civil engineers can design with confidence.",
    methodology: [
      "Control station establishment and site reconnaissance",
      "Total Station field capture of ground features and spot levels",
      "Cross-check of traverse closure and benchmark continuity",
      "Drafting of layered CAD drawings with clear feature legends",
    ],
    deliverables: [
      "Layered AutoCAD drawing (.DWG / .DXF)",
      "Print-ready scaled PDF drawing sheets",
      "Raw coordinate point table (Easting, Northing, RL in CSV/Excel)",
    ],
    idealFor: [
      "Architectural concept and master planning",
      "Residential and commercial land development",
      "Drainage, grading, and road alignment engineering",
    ],
    schematicType: "topographical",
  },
  {
    id: "total-station-survey",
    code: "02",
    name: "Total Station Survey",
    shortDescription:
      "Electronic optical distance and angle measurements for high-precision coordinate traverses, engineering control networks, and site stakeout.",
    fullDescription:
      "Using Leica TS03 R500 total station instrumentation, our field crews establish control networks, traverse surveys, and three-dimensional coordinate datasets suitable for demanding civil engineering and construction workflows.",
    methodology: [
      "Instrument stationing, leveling, and backsight orientation",
      "Prism and reflectorless target measurements per field conditions",
      "Digital coordinate logging and independent check-shot verification",
      "Structured point processing and CAD integration",
    ],
    deliverables: [
      "Georeferenced or local-datum coordinate control register",
      "AutoCAD site map with traverse stations and tie dimensions",
      "Digital point export compatible with engineering software",
    ],
    idealFor: [
      "Civil infrastructure and site control networks",
      "Complex urban plots with line-of-sight constraints",
      "Multi-phase construction coordination",
    ],
    schematicType: "total-station",
  },
  {
    id: "boundary-survey",
    code: "03",
    name: "Boundary Survey",
    shortDescription:
      "Accurate measurement and demarcation of property perimeters, corner points, area calculations, and physical site boundaries.",
    fullDescription:
      "Boundary surveys verify actual physical extents of land parcels against available site documents and field monuments. We help landowners, developers, and institutions clearly identify plot corners, setbacks, and area measurements.",
    methodology: [
      "Review of client-supplied plot sketches and reference dimensions",
      "Field measurement of existing walls, fences, and boundary markers",
      "Area computation and perimeter dimension reconciliation",
      "Physical demarcation and corner staking as required on site",
    ],
    deliverables: [
      "Dimensioned boundary plan in DWG and PDF formats",
      "Computed parcel area statement (sq.m, sq.ft, acres/hectares)",
      "Boundary corner coordinate schedule",
    ],
    idealFor: [
      "Land acquisition due diligence and fencing",
      "Subdivision planning and setback verification",
      "Industrial, institutional, and residential plot demarcation",
    ],
    schematicType: "boundary",
  },
  {
    id: "contour-survey",
    code: "04",
    name: "Contour Survey",
    shortDescription:
      "Elevation grid mapping and contour interval plotting to analyze terrain slope, catchment flow, and earthwork cut-and-fill planning.",
    fullDescription:
      "Contour surveys model vertical terrain variations across undulating or sloped land. By collecting dense Reduced Level (RL) observations at planned grid intervals, we produce clean contour intervals that guide earthwork optimization and grading.",
    methodology: [
      "Benchmark (BM) verification or temporary benchmark (TBM) setup",
      "Systematic grid and breakline elevation recording",
      "Contour line generation at project-specified vertical intervals",
      "Longitudinal and cross-sectional profile preparation where needed",
    ],
    deliverables: [
      "Contour map at requested vertical interval (DWG & PDF)",
      "Spot level RL grid sheet and elevation table",
      "Cross-section and slope profile drawings (on request)",
    ],
    idealFor: [
      "Earthwork volume estimation and site grading",
      "Stormwater drainage and retention design",
      "Hilly, agricultural, or large-acreage master layouts",
    ],
    schematicType: "contour",
  },
  {
    id: "layout-building-marking",
    code: "05",
    name: "Layout & Building Marking",
    shortDescription:
      "Precise on-site setting out of building gridlines, column centerlines, footing offsets, road alignments, and plot subdivisions.",
    fullDescription:
      "Translating architectural and structural drawings onto the ground requires disciplined stakeout procedures. Our surveyors mark gridlines, column centers, excavation limits, and reference benchmarks directly on site to keep construction aligned with design.",
    methodology: [
      "Verification of structural CAD drawings and grid coordinate geometry",
      "Control baseline establishment clear of excavation zones",
      "Total Station coordinate stakeout of column centers and offsets",
      "Joint field check and marking handover with site engineer",
    ],
    deliverables: [
      "On-site physical markings (pegs, nails, reference offset lines)",
      "Setting-out coordinate reference sheet",
      "Verified gridline alignment checklist",
    ],
    idealFor: [
      "Commercial buildings and residential apartment towers",
      "Industrial sheds, warehouses, and foundation grids",
      "Plotted residential layout and road centerline marking",
    ],
    schematicType: "layout",
  },
  {
    id: "as-built-survey",
    code: "06",
    name: "As-Built Survey",
    shortDescription:
      "Post-construction measurement and documentation of completed structures, columns, utilities, and floor levels against approved drawings.",
    fullDescription:
      "As-built surveys record the actual built geometry and elevations of structures and site infrastructure after construction stages or completion. They provide project owners and consultants with verified records for compliance, handover, and future expansion.",
    methodology: [
      "Control tie-in to original project coordinate and RL benchmarks",
      "Measurement of completed structural elements, levels, and utilities",
      "Comparison overlay against issued-for-construction (IFC) drawings",
      "Preparation of clean as-built documentation packages",
    ],
    deliverables: [
      "As-built AutoCAD drawing overlay (.DWG / .DXF)",
      "Deviation and level verification tables",
      "Signed handover PDF documentation package",
    ],
    idealFor: [
      "Structural column verticality and slab level audits",
      "Project handover and facility management records",
      "Renovation, retrofit, and expansion planning",
    ],
    schematicType: "as-built",
  },
];

export const PROJECT_SCOPES: ProjectScopeItem[] = [
  {
    id: "scope-topo-campus",
    title: "Pre-Design Topographical & Utility Mapping",
    category: "Topographical Survey",
    serviceId: "topographical-survey",
    schematicType: "topographical",
    siteType: "Commercial / Institutional Site Scope",
    deliverableFormat: "AutoCAD DWG · PDF · CSV Coordinates",
    scopeSummary:
      "Comprehensive ground feature capture including existing buildings, access roads, trees, drainage channels, and spot levels for architectural planning.",
    workflowNotes: [
      "Traverse network verified before detailed feature capture",
      "Structured CAD layers separating terrain, utilities, and structures",
    ],
  },
  {
    id: "scope-building-grid",
    title: "Structural Column & Foundation Grid Marking",
    category: "Layout & Building Marking",
    serviceId: "layout-building-marking",
    schematicType: "layout",
    siteType: "Multi-Storey Building Construction Scope",
    deliverableFormat: "On-Site Stakeout · Reference Coordinate Sheet",
    scopeSummary:
      "Setting out primary structural grid axes, footing corners, and column centerlines directly from approved structural CAD files using Total Station coordinates.",
    workflowNotes: [
      "Protected offset reference stations placed outside excavation",
      "Check measurements verified with site execution team",
    ],
  },
  {
    id: "scope-contour-grading",
    title: "Elevation Grid & Contour Interval Mapping",
    category: "Contour Survey",
    serviceId: "contour-survey",
    schematicType: "contour",
    siteType: "Sloped & Large-Parcel Land Development Scope",
    deliverableFormat: "Contour DWG · RL Spot Level Table · Profiles",
    scopeSummary:
      "Systematic RL grid observation and contour interval generation supporting earthwork balancing, road longitudinal grading, and drainage routing.",
    workflowNotes: [
      "Consistent Temporary Benchmark (TBM) reference across site",
      "Breaklines captured along ridges, embankments, and drains",
    ],
  },
  {
    id: "scope-boundary-parcel",
    title: "Land Parcel Perimeter & Area Demarcation",
    category: "Boundary Survey",
    serviceId: "boundary-survey",
    schematicType: "boundary",
    siteType: "Residential & Industrial Plot Scope",
    deliverableFormat: "Boundary Plan DWG · Area Statement PDF",
    scopeSummary:
      "Field survey of existing boundary features, corner coordinates, setback clearances, and verified land area statements for landholders and planners.",
    workflowNotes: [
      "Perimeter tie measurements and diagonal cross-checks",
      "Clear corner coordinate listing in metric and imperial units",
    ],
  },
  {
    id: "scope-total-station-control",
    title: "Engineering Traverse & Control Network",
    category: "Total Station Survey",
    serviceId: "total-station-survey",
    schematicType: "total-station",
    siteType: "Infrastructure & Civil Corridor Scope",
    deliverableFormat: "Control Register · Traverse Drawing DWG",
    scopeSummary:
      "Establishment of repeatable horizontal and vertical control benchmarks to anchor multi-contractor civil engineering work.",
    workflowNotes: [
      "Closed traverse field workflow with independent check shots",
      "Documented station sketches for long-term site reference",
    ],
  },
  {
    id: "scope-as-built-handover",
    title: "Post-Construction As-Built Verification",
    category: "As-Built Survey",
    serviceId: "as-built-survey",
    schematicType: "as-built",
    siteType: "Completed Structure & Handover Scope",
    deliverableFormat: "As-Built Overlay DWG · Deviation Table",
    scopeSummary:
      "Recording actual constructed column positions, finished floor RLs, and site infrastructure to compile accurate handover drawings.",
    workflowNotes: [
      "Direct overlay comparison against issued design drawings",
      "Clear tabular documentation of observed finished levels",
    ],
  },
];

export const WHY_GEOAXIS_ITEMS = [
  {
    number: "01",
    title: "Disciplined Field Methodology",
    description:
      "Every survey follows structured station setup, backsight verification, and independent check observations before leaving the site.",
  },
  {
    number: "02",
    title: "Precision in Every Measurement",
    description:
      "Careful field observations, systematic coordinate checks, and consistent measurement practices support dependable survey results.",
  },
  {
    number: "03",
    title: "Clean, Ready-to-Use CAD Deliverables",
    description:
      "Drawings are organized with logical layers, readable text annotations, benchmark notes, and clean point tables that architects and engineers can use immediately.",
  },
  {
    number: "04",
    title: "Direct Surveyor Communication",
    description:
      "Speak directly with our survey coordination team via phone, WhatsApp, or formal enquiry to align site scope, schedule, and deliverable formats.",
  },
];

export const DELIVERABLES: DeliverableFormat[] = [
  {
    id: "cad",
    title: "AutoCAD Drawings",
    formatTag: "DWG / DXF",
    description:
      "Layered vector drawings with boundaries, contours, spot levels, utilities, building footprints, and structured title blocks.",
    usage: "Direct import into architectural, structural, and civil design software.",
  },
  {
    id: "pdf",
    title: "Scaled Engineering PDFs",
    formatTag: "PDF Sheets",
    description:
      "Print-ready sheets formatted to standard engineering scales with north arrows, legends, benchmark details, and area schedules.",
    usage: "Immediate review, client approvals, and site printing.",
  },
  {
    id: "coordinates",
    title: "Coordinate & RL Tables",
    formatTag: "CSV / XLSX",
    description:
      "Structured point lists containing Point ID, Easting (X), Northing (Y), Reduced Level (Z/RL), and feature codes.",
    usage: "Earthwork calculations, GIS ingestion, and stakeout verification.",
  },
  {
    id: "stakeout",
    title: "On-Site Demarcation & Handover",
    formatTag: "Field Marking",
    description:
      "Physical ground markings, temporary benchmark references, and joint walk-through handover with the site engineer or client representative.",
    usage: "Immediate excavation, fencing, and structural execution.",
  },
];

export const LEICA_EQUIPMENT_INFO = {
  model: "Leica TS03 R500",
  category: "Manual Total Station",
  overview:
    "GeoAxis Surveys deploys the Leica TS03 R500 manual total station for land surveying, engineering control traverses, topographical mapping, contour capture, and structural setting-out tasks.",
  workflowCapabilities: [
    "Supports standard prism and reflectorless field measurement workflows depending on site access and surface conditions.",
    "Integrated digital data collection for structured point coding and streamlined export to CAD processing workflows.",
    "Designed for reliable field setup, horizontal/vertical angle measurement, and coordinate stakeout across construction and open-terrain sites.",
    "Used alongside optical level verification and established site benchmarks for elevation continuity.",
  ],
  // Transparent specification rows — zero invented numbers
  datasheetRows: [
    {
      parameter: "Instrument Model",
      value: "Leica TS03 R500 (Manual Total Station)",
    },
    {
      parameter: "Angular Accuracy Variant",
      value: "Refer to official Leica Geosystems TS03 datasheet / instrument certificate",
    },
    {
      parameter: "EDM Range (Prism / Reflectorless)",
      value: "Per Leica Geosystems R500 manufacturer specification",
    },
    {
      parameter: "Operating Software & Data Export",
      value: "Leica FlexField onboard workflow; standard coordinate export for CAD",
    },
    {
      parameter: "Calibration & Field Verification",
      value: "Pre-mobilization check & periodic calibration documentation available upon client request",
    },
  ],
};

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: "slot-1",
    sector: "Architectural & Planning Practice",
    serviceType: "Topographical & Contour Survey",
    statusLabel: "Verified client review slot",
    placeholderGuidance:
      "Reserved for an authorized, attributable client testimonial detailing project context, deliverable quality, and schedule adherence.",
  },
  {
    id: "slot-2",
    sector: "Civil & Construction Contractor",
    serviceType: "Layout & Building Marking",
    statusLabel: "Verified client review slot",
    placeholderGuidance:
      "Reserved for verified site-engineer feedback on gridline setting-out coordination and on-site benchmark continuity.",
  },
  {
    id: "slot-3",
    sector: "Land Development & Property Owner",
    serviceType: "Boundary & As-Built Survey",
    statusLabel: "Verified client review slot",
    placeholderGuidance:
      "Reserved for published landowner or developer confirmation once written client release is recorded.",
  },
];
