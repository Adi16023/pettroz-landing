import type { Metadata } from "next";

/**
 * Search metadata for fintoz.co, taken from "Fintoz SEO India (Revised), Dec 2026".
 * Titles already carry the brand suffix, so they are emitted with `title.absolute`.
 * No meta keywords tag is added, per the document.
 */
export const SITE_URL = "https://fintoz.co";
export const SITE_NAME = "Fintoz";

export type SeoEntry = { title: string; description: string };

/** Build page metadata: unique title and description, canonical URL, Open Graph and X card. */
export function pageMeta(path: string, entry: SeoEntry, extra: Partial<Metadata> = {}): Metadata {
  const { title, description } = entry;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: "en_IN", type: "website" },
    twitter: { card: "summary", title, description },
    ...extra,
  };
}

/** Pages that must stay out of search results (authentication and sign-up). */
export const noIndex: Partial<Metadata> = { robots: { index: false, follow: false } };

/** Fixed pages, keyed by path (doc items 01-12 and 53-59). */
export const pageSeo = {
  "/": {
    title: "Everyday Business Management Solutions | Fintoz",
    description:
      "Simplify everyday business management with Fintoz. Explore Petrozz for petrol pump management and Amigozz for employee attendance and payroll in India.",
  },
  "/products": {
    title: "Products for Everyday Business Management | Fintoz",
    description:
      "Discover Petrozz for petrol pump management and Amigozz for employee attendance and payroll. Find the right Fintoz solution for your business.",
  },
  "/features": {
    title: "Petrol Pump, Attendance & Payroll Features | Fintoz",
    description:
      "Explore Fintoz features for fuel sales, stock, accounting, employee attendance and payroll across Petrozz and Amigozz.",
  },
  "/solutions": {
    title: "Everyday Business Management Solutions for India | Fintoz",
    description:
      "Explore Fintoz solutions for fuel stations, retail shops, offices, factories and other everyday business operations in India.",
  },
  "/pricing": {
    title: "Petrozz & Amigozz Pricing and Plans | Fintoz",
    description:
      "Explore pricing and subscription information for Petrozz petrol pump management and Amigozz attendance and payroll solutions.",
  },
  "/about": {
    title: "About Fintoz – Everyday Business Management | Fintoz",
    description:
      "Meet Fintoz, the company behind Petrozz and Amigozz, developing practical management solutions for everyday business operations in India.",
  },
  "/products/petrozz": {
    title: "Petrol Pump Management Software in India | Petrozz",
    description:
      "Looking for the best software for petrol pump management? Explore Petrozz for fuel billing, DSR, accounting, stock and credit management in India.",
  },
  "/products/amigozz": {
    title: "Attendance & Payroll Software in India | Amigozz",
    description:
      "Simplify employee attendance, staff records, shifts and payroll with Amigozz, designed for everyday workforce management in Indian businesses.",
  },
  "/book-demo": {
    title: "Book a Petrozz or Amigozz Demo | Fintoz",
    description:
      "Request a demo of Petrozz petrol pump management or Amigozz attendance and payroll. Explore the right solution for your business.",
  },
  "/contact": {
    title: "Contact Fintoz – Sales & Support | Fintoz",
    description: "Contact Fintoz for Petrozz and Amigozz product enquiries, pricing, onboarding and support in India.",
  },
  "/faq": {
    title: "Petrozz & Amigozz Frequently Asked Questions | Fintoz",
    description:
      "Find answers to common questions about Fintoz products, petrol pump management, attendance, payroll and subscriptions.",
  },
  "/resources": {
    title: "Business Management Guides & Resources | Fintoz",
    description:
      "Explore practical guides on petrol pump operations, fuel accounting, staff attendance and payroll for Indian businesses.",
  },
  "/help-centre": {
    title: "Help Centre – Petrozz & Amigozz Support | Fintoz",
    description: "Find setup instructions, product support and troubleshooting resources for Petrozz and Amigozz.",
  },
  "/video-tutorials": {
    title: "Petrozz & Amigozz Video Tutorials | Fintoz",
    description:
      "Explore step-by-step video guides to using Petrozz and Amigozz for everyday business operations.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Fintoz",
    description: "Read how Fintoz handles personal and business information across its website and products.",
  },
  "/terms": {
    title: "Terms of Service | Fintoz",
    description: "Read the terms governing access to and use of Fintoz products and services.",
  },
  "/refund-policy": {
    title: "Cancellation & Refund Policy | Fintoz",
    description: "Review the subscription cancellation and refund terms applicable to Fintoz products.",
  },
  "/cookie-policy": {
    title: "Cookie Policy | Fintoz",
    description:
      "Learn about cookies and related technologies used on the Fintoz website and available preferences.",
  },
  "/login": {
    title: "Login to Your Account | Fintoz",
    description: "Access your Fintoz account to manage your business with Petrozz or Amigozz.",
  },
} satisfies Record<string, SeoEntry>;

/** Feature pages, keyed by slug (doc items 13-36 for Petrozz, 60-70 for Amigozz where a page exists). */
export const featureSeo: Record<string, SeoEntry> = {
  "fuel-sales-billing": {
    title: "Petrol Pump Billing & POS Software | Petrozz",
    description:
      "Manage fuel sales, nozzle readings, payment records and billing workflows at your petrol pump with Petrozz.",
  },
  "dsr-daily-closing": {
    title: "Petrol Pump Daily Sales Report (DSR) Software | Petrozz",
    description:
      "Organise daily sales reports, shift closing, fuel sales and payment reconciliation with Petrozz.",
  },
  "tank-fuel-stock": {
    title: "Petrol Pump Fuel Stock Management Software | Petrozz",
    description:
      "Track petrol and diesel stock, tank readings, fuel deliveries and inventory movements with Petrozz.",
  },
  "fuel-purchases": {
    title: "Petrol Pump Fuel Purchase Management | Petrozz",
    description: "Manage fuel purchase records, suppliers, deliveries and purchase costs with Petrozz.",
  },
  "stock-variation": {
    title: "Petrol Pump Stock Reconciliation Software | Petrozz",
    description: "Review fuel stock differences and reconcile physical and recorded inventory with Petrozz.",
  },
  "lubricants-products": {
    title: "Lubricant & Petrol Pump Inventory Software | Petrozz",
    description:
      "Organise lubricant sales, product purchases and inventory alongside fuel station operations with Petrozz.",
  },
  "pump-shift-management": {
    title: "Petrol Pump Shift Management Software | Petrozz",
    description: "Organise staff shifts, shift-wise sales, nozzle readings and daily handovers with Petrozz.",
  },
  "cng-ev-operations": {
    title: "CNG Station & EV Operations Management | Petrozz",
    description:
      "Explore supported CNG and EV operations workflows for sales records and business reporting in Petrozz.",
  },
  "cash-drawer-management": {
    title: "Petrol Pump Cash Reconciliation Software | Petrozz",
    description: "Track cash collections, opening balances, expenses and shift handovers with Petrozz.",
  },
  "capital-profit-loss": {
    title: "Petrol Pump Profit & Loss Management | Petrozz",
    description: "Review fuel margins, operating expenses and profitability using Petrozz financial reporting.",
  },
  "financial-accounting": {
    title: "Petrol Pump Accounting Software in India | Petrozz",
    description:
      "Organise petrol pump sales, purchases, expenses, payments and customer balances with Petrozz accounting tools.",
  },
  "banking-payment-management": {
    title: "Petrol Pump Banking & Payment Management | Petrozz",
    description:
      "Organise bank deposits, payment records, collections and banking transactions with Petrozz.",
  },
  "pos-settlement": {
    title: "Petrol Pump POS & Payment Reconciliation | Petrozz",
    description:
      "Review card, UPI and POS payment settlements against petrol pump sales records with Petrozz.",
  },
  "expense-management": {
    title: "Petrol Pump Expense Management Software | Petrozz",
    description:
      "Track operating expenses, daily payments and business spending at your petrol pump with Petrozz.",
  },
  "gst-tax-records": {
    title: "Petrol Pump GST & Tax Records Management | Petrozz",
    description:
      "Organise applicable GST records, tax details and invoices for fuel station operations with Petrozz.",
  },
  "tally-invoicing": {
    title: "Petrol Pump Invoicing & Tally Workflows | Petrozz",
    description:
      "Manage invoices and explore supported Tally-compatible accounting workflows with Petrozz.",
  },
  "credit-customers": {
    title: "Petrol Pump Credit Customer Management | Petrozz",
    description:
      "Manage credit sales, customer ledgers, outstanding balances and payment collections with Petrozz.",
  },
  loyalty: {
    title: "Petrol Pump Customer Loyalty Management | Petrozz",
    description:
      "Organise customer records and supported loyalty workflows for repeat petrol pump customers with Petrozz.",
  },
  "ocr-data-capture": {
    title: "Petrol Pump OCR & Document Management | Petrozz",
    description:
      "Explore OCR-assisted reading and document capture to organise petrol pump records with Petrozz.",
  },
  "whatsapp-sms-automation": {
    title: "Petrol Pump WhatsApp & SMS Notifications | Petrozz",
    description:
      "Explore supported messaging workflows for petrol pump owners, staff and customers with Petrozz.",
  },
  "vehicle-service-reminders": {
    title: "Vehicle Service Reminder Management | Petrozz",
    description:
      "Organise vehicle service records and supported customer reminder workflows with Petrozz.",
  },
  "reports-analytics": {
    title: "Petrol Pump Reporting & Analytics Software | Petrozz",
    description:
      "Review fuel sales, stock, expenses, collections and business performance through Petrozz reports.",
  },
  "multi-outlet": {
    title: "Multi-Outlet Petrol Pump Management Software | Petrozz",
    description:
      "Manage multiple petrol pumps and review outlet-wise sales, stock and financial records with Petrozz.",
  },
  "pump-attendance-payroll": {
    title: "Petrol Pump Staff Attendance & Payroll | Petrozz",
    description:
      "Organise petrol pump employee attendance, shifts and salary records with Petrozz workforce tools.",
  },

  // Amigozz feature pages that already exist on the site (doc items 60-70).
  "advanced-attendance": {
    title: "Employee Attendance Management Software | Amigozz",
    description:
      "Explore attendance management with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
  payroll: {
    title: "Payroll Software For Small Businesses | Amigozz",
    description:
      "Explore payroll management with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
  "gps-geofencing": {
    title: "GPS Attendance App for Employees | Amigozz",
    description:
      "Explore gps attendance with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
  "selfie-face": {
    title: "Face Recognition Attendance App | Amigozz",
    description:
      "Explore face recognition attendance with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
  "shifts-rosters": {
    title: "Employee Shift Scheduling Software | Amigozz",
    description:
      "Explore shift management with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
  "leave-management": {
    title: "Employee Leave Management Software | Amigozz",
    description:
      "Explore leave management with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
  overtime: {
    title: "Employee Overtime Management Software | Amigozz",
    description:
      "Explore overtime management with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
  "employee-management": {
    title: "Employee Management Software India | Amigozz",
    description:
      "Explore employee management with Amigozz, designed to simplify workforce records and everyday employee management for Indian businesses.",
  },
};

/** Solution and fuel-brand pages, keyed by slug (doc items 37-52). */
export const solutionSeo: Record<string, SeoEntry> = {
  "individual-petrol-pumps": {
    title: "Software for Petrol Pump Owners in India | Petrozz",
    description:
      "Manage daily fuel sales, billing, stock, expenses and credit customers at your fuel station. Explore Petrozz for Indian businesses.",
  },
  "multi-outlet-petrol-pumps": {
    title: "Multi-Station Petrol Pump Management | Petrozz",
    description:
      "Organise sales, stock, accounting and reports across multiple petrol pumps. Explore Petrozz for Indian businesses.",
  },
  "retail-shops": {
    title: "Staff Attendance & Payroll for Retail Shops | Amigozz",
    description:
      "Organise staff attendance, shifts and salaries across retail stores. Explore Amigozz for Indian businesses.",
  },
  offices: {
    title: "Employee Attendance & Payroll for Offices | Amigozz",
    description:
      "Manage office employee attendance, leave and salary records. Explore Amigozz for Indian businesses.",
  },
  "factories-manufacturing": {
    title: "Factory Attendance & Payroll Software | Amigozz",
    description:
      "Organise factory worker attendance, shifts, overtime and payroll records. Explore Amigozz for Indian businesses.",
  },
  "restaurants-hospitality": {
    title: "Restaurant Staff Attendance & Payroll | Amigozz",
    description:
      "Manage restaurant employee attendance, shifts, weekly offs and salaries. Explore Amigozz for Indian businesses.",
  },
  "warehouses-field": {
    title: "Attendance App for Field Staff & Warehouses | Amigozz",
    description:
      "Track employee attendance and working hours across field teams and warehouses. Explore Amigozz for Indian businesses.",
  },
  "multi-branch-companies": {
    title: "Multi-Branch Attendance & Payroll Software | Amigozz",
    description:
      "Organise employee attendance and payroll across multiple business locations. Explore Amigozz for Indian businesses.",
  },
};

/** Fuel dealership pages. Independent software: the copy states that and implies no affiliation. */
export function brandSeo(name: string): SeoEntry {
  return {
    title: `Petrol Pump Software for ${name} Dealers | Petrozz`,
    description: `Manage ${name} fuel station sales, stock, daily reports and accounting with Petrozz, independent petrol pump management software for Indian dealers.`,
  };
}

/** Structured data helper: renders as a JSON-LD script body (escapes `<` so it cannot close the tag). */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  slogan: "Made for Everyday Business",
  email: "contact@fintoz.co",
  areaServed: "IN",
  sameAs: [
    "https://www.linkedin.com/company/fintoz",
    "https://www.instagram.com/fintoz.app/",
    "https://www.facebook.com/people/Fintoz/61596945103795/",
    "https://www.youtube.com/channel/UCfQdmRuC2-7-OynnxPhB-UQ",
    "https://x.com/fintozapp",
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** SoftwareApplication for a product page. No ratings or prices: none are published on the site. */
export function productLd(opts: { name: string; path: string; category: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: opts.name,
    url: `${SITE_URL}${opts.path}`,
    applicationCategory: opts.category,
    operatingSystem: "Web",
    description: opts.description,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}
