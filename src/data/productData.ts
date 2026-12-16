export type CapabilityFlag =
  | "variants"
  | "fabric_measurement"
  | "expiry_tracking"
  | "batch_tracking"
  | "weight_pricing"
  | "serial_tracking"
  | "warranty_tracking"
  | "prescription_records"
  | "gold_rate_pricing"
  | "making_charges"
  | "tables"
  | "kitchen_display"
  | "modifiers"
  | "split_bills"
  | "qr_ordering"
  | "appointments"
  | "staff_commission"
  | "service_packages"
  | "bulk_units"
  | "quotations"
  | "recipes_bom"
  | "barcode_labels"
  | "season_collections"
  | "brands";

export interface CapabilityDefinition {
  id: CapabilityFlag;
  label: string;
  description: string;
}

export const CAPABILITY_CATALOG: Record<CapabilityFlag, CapabilityDefinition> = {
  variants: { id: "variants", label: "Product variants", description: "Size × color matrix with per-variant stock, price, and SKU." },
  fabric_measurement: { id: "fabric_measurement", label: "Fabric measurement", description: "Meters and yards units, roll tracking, and suit-length pricing." },
  expiry_tracking: { id: "expiry_tracking", label: "Expiry tracking", description: "Expiry dates on perishables with FEFO alerts." },
  batch_tracking: { id: "batch_tracking", label: "Batch tracking", description: "Lot and batch numbers tracked across stock and sales." },
  weight_pricing: { id: "weight_pricing", label: "Weight pricing", description: "Scale-friendly selling by kilogram or gram." },
  serial_tracking: { id: "serial_tracking", label: "Serial tracking", description: "Serial and IMEI capture recorded on every sale." },
  warranty_tracking: { id: "warranty_tracking", label: "Warranty tracking", description: "Warranty periods and claims linked per serial." },
  prescription_records: { id: "prescription_records", label: "Prescriptions", description: "Prescription reference attached on medicine sales." },
  gold_rate_pricing: { id: "gold_rate_pricing", label: "Gold-rate pricing", description: "Live gold rate calculation driving weight-based pricing." },
  making_charges: { id: "making_charges", label: "Making charges", description: "Separate making-charge lines on jewelry invoices." },
  tables: { id: "tables", label: "Tables", description: "Floor and table map with open bills per table." },
  kitchen_display: { id: "kitchen_display", label: "Kitchen display", description: "Kitchen display screen for incoming orders." },
  modifiers: { id: "modifiers", label: "Item modifiers", description: "Per-item options such as extra toppings or spice level." },
  split_bills: { id: "split_bills", label: "Split bills", description: "Split an open table bill across guests and payments." },
  qr_ordering: { id: "qr_ordering", label: "QR ordering", description: "Customers browse and order from their phone via table QR." },
  appointments: { id: "appointments", label: "Appointments", description: "Service scheduling book for stylists and therapists." },
  staff_commission: { id: "staff_commission", label: "Staff commission", description: "Automatic commission tracking per staff member." },
  service_packages: { id: "service_packages", label: "Service packages", description: "Prepaid memberships and session balance tracking." },
  bulk_units: { id: "bulk_units", label: "Bulk units", description: "Wholesale and contractor bulk unit pricing tiers." },
  quotations: { id: "quotations", label: "Quotations", description: "Estimate and quotation builder converting straight to sales." },
  recipes_bom: { id: "recipes_bom", label: "Recipes & BOM", description: "Ingredient recipes and bills of material for produced items." },
  barcode_labels: { id: "barcode_labels", label: "Barcode & QR labels", description: "Custom barcode and QR label printing and scanning." },
  season_collections: { id: "season_collections", label: "Seasons & collections", description: "Seasonal drop and collection grouping for catalogs." },
  brands: { id: "brands", label: "Brands", description: "Dedicated brand catalog and brand-level analytics." },
};

export interface BusinessModeItem {
  id: string;
  label: string;
  tagline: string;
  iconName: string;
  capabilities: CapabilityFlag[];
  posAdaptation: string;
  inventoryAdaptation: string;
  status: "Available at Launch" | "Platform Roadmap";
}

export const BUSINESS_MODES: BusinessModeItem[] = [
  {
    id: "fashion",
    label: "Fashion & Apparel",
    tagline: "Clothing, footwear, and multi-variant boutiques",
    iconName: "Shirt",
    capabilities: ["variants", "barcode_labels", "season_collections", "brands"],
    posAdaptation: "Variant picker matrix lets cashiers select size and color in one tap.",
    inventoryAdaptation: "Tracks per-variant SKUs, brand catalogs, and seasonal drops.",
    status: "Available at Launch",
  },
  {
    id: "textile",
    label: "Textile & Fabric",
    tagline: "Unstitched fabric sold by meter, yard, and roll",
    iconName: "Layers",
    capabilities: ["fabric_measurement", "barcode_labels", "season_collections", "brands"],
    posAdaptation: "Instant suit-length, meter, and yard calculations right inside the cart.",
    inventoryAdaptation: "Individual roll-length ledger tracking from initial cut to remainder.",
    status: "Available at Launch",
  },
  {
    id: "grocery",
    label: "Grocery & Supermarket",
    tagline: "Fresh goods, batch expiry alerts, and weight scales",
    iconName: "ShoppingBasket",
    capabilities: ["expiry_tracking", "weight_pricing", "batch_tracking", "barcode_labels"],
    posAdaptation: "Rapid barcode scanning with scale-ready decimal weight entry.",
    inventoryAdaptation: "First-expired first-out batch awareness and low-stock monitoring.",
    status: "Platform Roadmap",
  },
  {
    id: "restaurant",
    label: "Restaurant & Café",
    tagline: "Floor tables, modifiers, split bills, and kitchen display",
    iconName: "UtensilsCrossed",
    capabilities: ["tables", "kitchen_display", "modifiers", "split_bills", "qr_ordering"],
    posAdaptation: "Table-linked open tabs, custom dish modifiers, and guest split billing.",
    inventoryAdaptation: "Menu modifiers and kitchen routing synced per order ticket.",
    status: "Platform Roadmap",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    tagline: "Medicines, lot batches, expiry tracking, and prescriptions",
    iconName: "Pill",
    capabilities: ["expiry_tracking", "batch_tracking", "prescription_records", "barcode_labels", "brands"],
    posAdaptation: "Captures prescription references alongside batch-checked dispensing.",
    inventoryAdaptation: "Batch numbers, expiry registers, and manufacturer brand grouping.",
    status: "Platform Roadmap",
  },
  {
    id: "electronics",
    label: "Electronics & Mobile",
    tagline: "IMEI & serial capture with warranty period tracking",
    iconName: "Smartphone",
    capabilities: ["serial_tracking", "warranty_tracking", "barcode_labels", "variants", "brands"],
    posAdaptation: "Prompts for serial or IMEI capture on high-value device checkout.",
    inventoryAdaptation: "Variant configurations plus warranty linkage per serial unit.",
    status: "Platform Roadmap",
  },
  {
    id: "bakery",
    label: "Bakery & Sweets",
    tagline: "Fresh bakes, weight pricing, and production recipes",
    iconName: "CakeSlice",
    capabilities: ["expiry_tracking", "weight_pricing", "recipes_bom"],
    posAdaptation: "Combines by-weight sweets and per-piece boxed assortments.",
    inventoryAdaptation: "Tracks shelf-life windows and recipe bills of material.",
    status: "Platform Roadmap",
  },
  {
    id: "jewelry",
    label: "Jewelry",
    tagline: "Live gold rate, karat weight, and making charges",
    iconName: "Gem",
    capabilities: ["gold_rate_pricing", "weight_pricing", "making_charges"],
    posAdaptation: "Separates metal weight valuation from transparent making charges.",
    inventoryAdaptation: "Precision weight-based stock control without rounding drift.",
    status: "Platform Roadmap",
  },
  {
    id: "salon",
    label: "Salon, Spa & Services",
    tagline: "Appointments, prepaid packages, and staff commissions",
    iconName: "Scissors",
    capabilities: ["appointments", "staff_commission", "service_packages"],
    posAdaptation: "Redeems client package balances and assigns stylist commissions.",
    inventoryAdaptation: "Manages service menus alongside retail shelf products.",
    status: "Platform Roadmap",
  },
  {
    id: "hardware",
    label: "Hardware & Building Material",
    tagline: "Bulk contractor tiers and convert-to-sale quotations",
    iconName: "Hammer",
    capabilities: ["bulk_units", "quotations", "barcode_labels"],
    posAdaptation: "Applies wholesale contractor tiers and converts quotes into bills.",
    inventoryAdaptation: "Handles bulk units, pack conversions, and fast SKU search.",
    status: "Platform Roadmap",
  },
  {
    id: "books",
    label: "Books, Stationery & Gifts",
    tagline: "Focused retail with instant barcode label printing",
    iconName: "BookOpen",
    capabilities: ["barcode_labels"],
    posAdaptation: "Streamlined checkout for fast-moving gift and book counters.",
    inventoryAdaptation: "Clean catalog organization with instant shelf label output.",
    status: "Available at Launch",
  },
  {
    id: "general",
    label: "General Store",
    tagline: "Clean universal retail POS for everyday shops",
    iconName: "ShoppingBag",
    capabilities: ["barcode_labels", "brands"],
    posAdaptation: "Zero clutter counter view built for high-volume everyday checkout.",
    inventoryAdaptation: "Fast CSV bulk import, brand filtering, and stock alerts.",
    status: "Available at Launch",
  },
];

export type ModuleCategory = "Point of Sale" | "Inventory & Labels" | "Analytics & Finance" | "Security & Sync";

export interface ProductModule {
  id: string;
  title: string;
  subtitle: string;
  category: ModuleCategory;
  description: string;
  highlights: string[];
  screenshotDark: string;
  screenshotLight?: string;
}

export const PRODUCT_MODULES: ProductModule[] = [
  {
    id: "pos-checkout",
    title: "Offline-First POS & Split Tender",
    subtitle: "Milliseconds at the counter — zero internet dependency",
    category: "Point of Sale",
    description:
      "Every checkout commits directly to a local SQLite database inside an atomic transaction. Cashiers can hold multiple carts, switch retail or wholesale pricing with manager PIN override, add custom line items, and accept split payments across Cash, Card, Bank, and Digital wallets.",
    highlights: [
      "Split-payment rows across Cash, Card, Bank, and Digital / UPI",
      "Hold & resume unlimited active customer carts",
      "Branded thermal receipt layout with store QR and tax breakdown",
      "Integer minor-unit math prevents floating-point rounding drift",
    ],
    screenshotDark: "/screenshots/pos-dark.png",
    screenshotLight: "/screenshots/pos-light.png",
  },
  {
    id: "phone-scanner",
    title: "Zero-Hardware Wi-Fi Phone Scanner",
    subtitle: "Pair any smartphone camera over local Wi-Fi in seconds",
    category: "Point of Sale",
    description:
      "No dedicated Bluetooth scanner required to start selling. Open the scanner modal, scan the pairing QR with any phone on the same Wi-Fi, and barcodes or SKUs stream directly into the active desktop cart over an authenticated local bridge.",
    highlights: [
      "No third-party mobile app installation needed to scan",
      "Token-authenticated local HTTP bridge for instant SKU delivery",
      "Supports live camera scanning plus quick manual SKU & quantity push",
      "Works seamlessly alongside USB HID barcode hardware",
    ],
    screenshotDark: "/screenshots/scanner-dark.png",
  },
  {
    id: "business-modes",
    title: "12-Mode Capability Engine",
    subtitle: "One install reshapes itself around your store type",
    category: "Point of Sale",
    description:
      "Instead of shipping bloated menus, InventoriMan drives every screen from modular capability flags. Choose from 12 industry presets—or pick Custom Hybrid—to toggle variants, fabric roll tracking, barcode labels, or brand sidebars automatically.",
    highlights: [
      "Instant reshaping of POS pickers, product forms, and navigation",
      "Custom Hybrid mode lets mixed businesses toggle individual flags",
      "Single unified codebase built for boutiques, multi-branch retail, and more",
      "Owner-locked mode switching with complete audit trail",
    ],
    screenshotDark: "/screenshots/modes-dark.png",
  },
  {
    id: "inventory-labels",
    title: "Precision Inventory & Label Studio",
    subtitle: "Multi-brand catalogs, bulk CSV import, and thermal labels",
    category: "Inventory & Labels",
    description:
      "Manage products, variants, roll lengths, brands, and low-stock thresholds from a unified workspace. Onboard existing catalogs in seconds with intelligent CSV bulk import, then generate continuous roll or sheet-grid Barcode and QR labels directly from Inventory.",
    highlights: [
      "Batch print Barcode or QR labels in continuous or grid layouts",
      "Bulk CSV import with automatic brand creation and stock logs",
      "Purchase Orders & Supplier management with direct stock receiving",
      "Full stock adjustment ledger recording every unit moved",
    ],
    screenshotDark: "/screenshots/inventory-dark.png",
    screenshotLight: "/screenshots/inventory-light.png",
  },
  {
    id: "label-studio",
    title: "Built-In Barcode & QR Label Printer",
    subtitle: "Tag shelves and garments without external label software",
    category: "Inventory & Labels",
    description:
      "Select any set of items in Inventory, customize label quantities per SKU, toggle between linear Barcodes and compact QR codes, show or hide retail pricing, and print cleanly to thermal rolls or A4 sticker sheets.",
    highlights: [
      "Supports both Code128 Barcodes and scannable QR tags",
      "Continuous thermal roll and multi-column grid sheet modes",
      "Per-product label quantity controls before printing",
      "Matches printed SKU directly to POS & phone scanner lookup",
    ],
    screenshotDark: "/screenshots/labels-dark.png",
  },
  {
    id: "dashboard-reports",
    title: "Real-Time Profit Dashboard & 7-Tab Reports",
    subtitle: "Know net profit, brand velocity, staff output, and shift cash",
    category: "Analytics & Finance",
    description:
      "Monitor live store revenue, cost of goods, net profit, and margin percentage across customizable date ranges. Dive into 7 dedicated reporting views—Sales, Brands, Products, Tax, Staff Comparison, Cash Shifts, and one-click CSV / A4 Print exports.",
    highlights: [
      "Real-time revenue vs. net profit margin tracking",
      "Staff performance comparison across previous and current periods",
      "Cash drawer shift summaries with opening float & paid-out reconciliation",
      "Smart Returns, Exchanges & Store Credit linked to original receipts",
    ],
    screenshotDark: "/screenshots/dashboard-dark.png",
    screenshotLight: "/screenshots/dashboard-light.png",
  },
  {
    id: "reports-suite",
    title: "Audit-Ready Financial & Tax Reporting",
    subtitle: "Print A4 summaries or export clean CSVs for accounting",
    category: "Analytics & Finance",
    description:
      "Break down every payment channel (Cash, Card, Bank, Digital) alongside item-level cost and tax totals. Reconcile daily registers without spreadsheets or manual end-of-night calculators.",
    highlights: [
      "Date presets for Today, This Week, This Month, This Year, or All Time",
      "Taxable sales and tax-collected breakdown ready for filing",
      "One-click CSV download or clean A4 print layout",
      "Customer directory with complete per-customer order history",
    ],
    screenshotDark: "/screenshots/reports-dark.png",
  },
  {
    id: "sync-security",
    title: "Cloud Sync, Conflict Queue & Encrypted Backups",
    subtitle: "Offline resilience paired with multi-tenant cloud integrity",
    category: "Security & Sync",
    description:
      "Every offline sale and inventory change writes to a deterministic sync queue using UUID v4 keys. When connectivity returns, delta changes sync cleanly to Supabase with tenant isolation, conflict review screens, PIN-gated staff permissions, and password-encrypted backups.",
    highlights: [
      "Role-Based Access Control (Owner, Admin, Manager, Cashier) with PIN login",
      "Cryptographic Ed25519 offline license verification with grace window",
      "Dedicated Sync Conflicts resolution screen prevents silent overwrites",
      "Password-encrypted local database backup & one-click restore",
    ],
    screenshotDark: "/screenshots/cloud-sync-dark.png",
    screenshotLight: "/screenshots/cloud-sync-light.png",
  },
];

export interface ComparisonRow {
  criterion: string;
  inventoriman: string;
  cloudOnlyPos: string;
  legacyOfflinePos: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "When the internet drops",
    inventoriman: "Runs 100% locally on SQLite — zero lag, zero lost sales.",
    cloudOnlyPos: "Browser freezes, spinner blocks checkout, queues fail.",
    legacyOfflinePos: "Works offline, but traps data on one PC with no cloud visibility.",
  },
  {
    criterion: "Multi-industry adaptability",
    inventoriman: "Capability engine reshapes UI across 12 modes + Custom Hybrid.",
    cloudOnlyPos: "Rigid single-vertical templates or costly add-on plugins.",
    legacyOfflinePos: "Hardcoded screens built for one shop type only.",
  },
  {
    criterion: "Barcode hardware cost",
    inventoriman: "Built-in Wi-Fi Phone Scanner turns any smartphone into a live scanner.",
    cloudOnlyPos: "Requires dedicated Bluetooth/USB hardware or separate app fees.",
    legacyOfflinePos: "Requires legacy tethered USB/serial scanners only.",
  },
  {
    criterion: "Remote owner visibility",
    inventoriman: "Companion mobile app syncs sales, stock alerts & shift status.",
    cloudOnlyPos: "Web admin works only while store terminals stay online.",
    legacyOfflinePos: "No mobile access — owner must call the shop or visit in person.",
  },
  {
    criterion: "Financial precision",
    inventoriman: "Integer minor-unit math inside atomic SQLite transactions.",
    cloudOnlyPos: "Prone to browser floating-point drift or duplicate retries.",
    legacyOfflinePos: "Often lacks strict audit logs and multi-tender split ledger.",
  },
  {
    criterion: "Conflict & sync safety",
    inventoriman: "UUID v4 change-log queue with explicit conflict review UI.",
    cloudOnlyPos: "Last-write-wins overwrites offline edits silently.",
    legacyOfflinePos: "Manual USB thumb-drive exports or brittle local network shares.",
  },
  {
    criterion: "Label printing & CSV import",
    inventoriman: "Native Barcode/QR Label Studio and auto-brand CSV importer built in.",
    cloudOnlyPos: "Requires third-party label software or extra paid tiers.",
    legacyOfflinePos: "Clunky Crystal Reports templates and rigid CSV columns.",
  },
  {
    criterion: "Data ownership & backups",
    inventoriman: "Local-first encrypted backups + strict per-store RLS cloud isolation.",
    cloudOnlyPos: "Vendor lock-in; no local encrypted database export.",
    legacyOfflinePos: "Unencrypted local files vulnerable to hardware failure.",
  },
];

export interface VideoChapter {
  id: string;
  label: string;
  timeSeconds: number;
  caption: string;
}

export const VIDEO_CHAPTERS: VideoChapter[] = [
  { id: "modes", label: "12 Business Modes", timeSeconds: 0, caption: "Flip capabilities to reshape the entire POS" },
  { id: "pos", label: "Offline POS", timeSeconds: 5, caption: "Millisecond checkout with split tender & hold carts" },
  { id: "scanner", label: "Phone Scanner", timeSeconds: 10, caption: "Zero-hardware Wi-Fi barcode scanning" },
  { id: "labels", label: "Inventory & Labels", timeSeconds: 15, caption: "Bulk CSV import & built-in Barcode/QR studio" },
  { id: "analytics", label: "Profit & Reports", timeSeconds: 20, caption: "Real-time margins, shifts, and 7-tab exports" },
  { id: "mobile", label: "Mobile & Trial", timeSeconds: 25, caption: "Watch your store from anywhere — Coming Soon" },
];

export const MOBILE_APP_CAPABILITIES = [
  {
    title: "Live Synced Sales & Margins",
    description: "Check today's revenue, order count, average ticket size, and net profit margin right from your phone.",
  },
  {
    title: "Honest Sync Freshness Indicator",
    description: "Every screen displays an exact 'Last synced' timestamp so you always know how fresh your store snapshot is.",
  },
  {
    title: "Low-Stock & Expiry Alerts",
    description: "Spot fast-moving SKUs running low or upcoming batch alerts before shelves go empty.",
  },
  {
    title: "Shift, Refund & Purchase Oversight",
    description: "Review cashier shift closures, large refunds, and pending purchase orders across branches from anywhere.",
  },
];
