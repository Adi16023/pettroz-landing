export const brand = {
  name: "Fintoz",
  tagline: "Smarter Business. Simpler Management.",
  supportEmail: "hello@petrozz.com",
};

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/features", label: "Features" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const products = {
  pump: {
    slug: "petrol-pump-management",
    href: "/products/petrol-pump-management",
    name: "Petrozz Petrol Pump Management",
    short: "Complete fuel station operations, accounting, inventory, and staff management.",
    title: "Run Your Petrol Pump Smarter.",
    heroKicker: "PETROZZ PETROL PUMP MANAGEMENT",
    hero: "Everything You Need to Run Your Petrol Pump. In One Place.",
    description:
      "Manage daily fuel sales, billing, tank stock, purchases, credit customers, business finances, attendance, payroll, and reports through one intelligent petrol pump management platform.",
    highlights: [
      "Petrol Pump Billing & Fuel Sales",
      "Daily Sales Report (DSR) & Shift Closing",
      "Fuel Tank, Dip Reading & Stock Management",
      "Fuel Purchases & Stock Variation",
      "Lubricant & Product Management",
      "Credit Customer & Fleet Accounts",
      "Cash Drawer & Daily Reconciliation",
      "Daily Profit & Loss, Accounting & Expenses",
      "OCR-Assisted Nozzle Reading & Invoice Capture",
      "POS, Payment & Bank Settlement Reconciliation",
      "GST Records, Tally Workflows & QR Invoicing",
      "Banking, WhatsApp, SMS & Service Reminders",
      "Attendance, HR, Payroll, Reports & Multi-Outlet Management",
    ],
  },
  attendance: {
    slug: "attendance-payroll",
    href: "/products/attendance-payroll",
    name: "Amigozz Attendance & Payroll",
    short: "Advanced attendance, HR, workforce scheduling, leave, and salary management.",
    title: "Manage Your Workforce with Confidence.",
    heroKicker: "AMIGOZZ ATTENDANCE & PAYROLL",
    hero: "Smart Attendance. Effortless Payroll. Better Workforce Management.",
    description:
      "Simplify employee attendance, shift scheduling, leave, overtime, and payroll. Enable GPS and selfie verification, automate salary calculations, and manage your workforce from anywhere. Designed for businesses of all sizes.",
    highlights: [
      "GPS-Based Attendance & Geofencing",
      "Face Recognition & Selfie Verification",
      "Mobile Employee Attendance",
      "Biometric Device Integration",
      "Shift Scheduling & Roster Management",
      "Staff Leave & Holiday Management",
      "Automated Salary Calculation & Payroll",
      "Payslip Generation",
      "Overtime, Allowances & Salary Deductions",
      "Employee Database & Role-Based Access",
      "Late Arrival & Absence Tracking",
      "Attendance Reports & Workforce Analytics",
      "Attendance Notifications & Alerts",
      "Employee Self-Service & Multi-Branch Management",
    ],
  },
};

export const pumpModules = [
  {
    slug: "fuel-sales-billing",
    name: "Fuel Sales & Billing",
    problem: "Counters run slow when every sale is handwritten and payment mix is messy.",
    intro: "Track petrol, diesel, premium fuel, and other product sales from a fast POS.",
    items: [
      "Fast POS billing",
      "Cash, UPI, card, and credit payments",
      "Fuel-wise sales records",
      "Nozzle-wise sales tracking",
      "Opening and closing meter readings",
      "Automatic fuel quantity calculation",
      "Shift-wise sales tracking",
      "Fuel price management",
      "Sales adjustments and corrections",
      "Daily sales summaries",
      "A4 and thermal invoice printing",
      "Digital invoice sharing",
      "Sales history and filters",
    ],
  },
  {
    slug: "dsr-daily-closing",
    name: "DSR & Daily Closing",
    problem: "Shift close should not wait on a stack of registers.",
    intro: "Simplify Daily Sales Reports and shift closing.",
    items: [
      "Daily sales summaries",
      "Shift-wise closing",
      "Cash reconciliation",
      "Collection summaries",
      "Payment method breakdown",
      "Shortage/excess alerts",
      "Printable reports",
      "Daily Sales Report records",
      "Date-wise sales summaries",
    ],
  },
  {
    slug: "tank-fuel-stock",
    name: "Tank & Fuel Stock Management",
    problem: "Owners need tank-wise stock they can trust.",
    intro: "Maintain fuel stock visibility across tanks and shifts.",
    items: [
      "Tank-wise stock tracking",
      "Multiple fuel tank records",
      "Opening and closing stock",
      "Dip readings",
      "Tank calibration chart configuration",
      "Dip-to-volume calculations",
      "Fuel receipts",
      "Fuel transfers",
      "Book stock versus physical stock",
      "Stock variation tracking and reconciliation",
      "Inventory adjustments",
      "Dip reading history and tank-wise reports",
      "Tank movement history",
      "ATG integration where supported",
    ],
  },
  {
    slug: "fuel-purchases",
    name: "Fuel Purchases",
    problem: "Purchase paperwork is easy to lose and hard to reconcile.",
    intro: "Record and monitor fuel purchases.",
    items: [
      "Supplier-wise purchases",
      "Supplier profiles",
      "Fuel quantity and rates",
      "Purchase invoices",
      "Credit purchases",
      "Tank allocation",
      "Receipt confirmation",
      "Fuel delivery records",
      "Stock addition from recorded purchases",
      "Supplier payment tracking",
      "Purchase history",
      "Supplier-wise reports",
    ],
  },
  {
    slug: "stock-variation",
    name: "Stock Variation",
    problem: "Shortage and excess hide until month-end.",
    intro: "Identify fuel shortages and excess quantities.",
    items: [
      "Expected vs actual stock",
      "Petrol/diesel-wise variation",
      "Quantity variation in litres",
      "Variation value in rupees",
      "Tank-wise and shift-wise filters",
      "Stock adjustment approvals",
      "Variation history",
      "Financial impact reporting",
    ],
  },
  {
    slug: "lubricants-products",
    name: "Lubricants & Products",
    problem: "Shop stock sits outside the pump system.",
    intro: "Manage shop products and lubricant inventory.",
    items: [
      "Product catalog",
      "Product categories and brands",
      "Purchase and selling prices",
      "Batch and expiry tracking",
      "Stock In / Stock Out",
      "Lubricant sales records",
      "Customer-wise purchase history",
      "Vehicle information",
      "Low-stock alerts",
      "Repeat purchase history",
      "Inventory valuation",
      "Product-wise profitability",
    ],
  },
  {
    slug: "credit-customers",
    name: "Credit Customers",
    problem: "Credit books drift from what was actually issued.",
    intro: "Manage fuel supplied on credit.",
    items: [
      "Customer accounts",
      "Credit limits",
      "Outstanding balances",
      "Credit invoices",
      "Payment collections",
      "Due date and overdue tracking",
      "Credit utilisation monitoring",
      "Fleet accounts and vehicle-wise transactions",
      "Statements",
      "Due reminders",
      "Customer payment history",
    ],
  },
  {
    slug: "capital-profit-loss",
    name: "Capital & Profit/Loss",
    problem: "It is hard to see what the pump actually made.",
    intro: "Understand the actual financial performance of the petrol pump.",
    items: [
      "Owner investments",
      "Owner withdrawals",
      "Business loans",
      "Supplier credit liabilities",
      "Customer receivables",
      "Cash and bank balances",
      "Daily sales revenue and purchase costs",
      "Product-wise fuel margins",
      "Petrol and diesel gross profit",
      "Lubricant and shop profitability",
      "Operating expenses",
      "Net business profit/loss",
      "Daily and monthly profit/loss summaries",
      "Date-wise performance comparisons",
      "Revenue and expense analysis",
    ],
  },
  {
    slug: "pump-attendance-payroll",
    name: "Attendance & Payroll",
    problem: "Staff registers sit apart from the desk.",
    intro: "Manage petrol pump employees without separate manual registers.",
    items: [
      "Staff attendance",
      "GPS/geofencing and selfie attendance",
      "Shift scheduling",
      "Employee management",
      "Staff roles and access permissions",
      "Leave management",
      "Overtime",
      "Salary calculation",
      "Payslips",
      "Payroll processing",
      "Employee-wise reports",
    ],
  },
  {
    slug: "loyalty",
    name: "Customer Loyalty",
    problem: "Repeat customers have no reason to stay identified.",
    intro: "Reward repeat customers.",
    items: [
      "Loyalty membership",
      "Physical and digital loyalty cards",
      "QR-based member identification",
      "Points earning",
      "Rewards and redemptions",
      "Loyalty tiers",
      "Promotional offers",
      "Loyalty transaction history",
    ],
  },
  {
    slug: "reports-analytics",
    name: "Reports & Analytics",
    problem: "Operations stay in the day book instead of becoming insight.",
    intro: "Turn operational records into useful business insights.",
    items: [
      "Sales reports",
      "Fuel stock reports",
      "Purchase reports",
      "Supplier-wise reports",
      "Stock variation reports",
      "Nozzle-wise performance reports",
      "Shift-wise sales reports",
      "Cash management reports",
      "Credit collection reports",
      "Expense and POS settlement reports",
      "Date-wise comparisons",
      "Business performance summaries",
      "Profit & Loss reports",
      "Staff and payroll reports",
      "Daily and monthly sales summaries",
      "Excel/PDF exports",
    ],
  },
  {
    slug: "multi-outlet",
    name: "Multi-Outlet Management",
    problem: "Each pump becomes its own spreadsheet island.",
    intro: "Manage multiple petrol pumps through one account.",
    items: [
      "Multiple outlets",
      "Outlet-level data separation",
      "Outlet-wise dashboards and financial summaries",
      "Location-wise sales and expense reports",
      "Consolidated reporting",
      "Branch-specific staff access",
      "Central administration",
      "Role-based permissions",
      "Outlet performance comparisons",
    ],
  },
];

export const additionalPumpModules = [
  {
    slug: "cash-drawer-management",
    name: "Cash Drawer & Reconciliation",
    problem: "Cash movements can be difficult to verify when collections and handovers are recorded separately.",
    intro: "Keep opening balances, collections, expenses, and shift handovers in an organised record.",
    items: [
      "Opening and closing cash balances",
      "Cash received from sales",
      "Cash withdrawals and expenses",
      "Shift-wise cash handover records",
      "Expected-versus-actual cash comparison",
      "Shortage and excess tracking",
      "Daily cash reconciliation",
      "Cash movement history",
    ],
  },
  {
    slug: "financial-accounting",
    name: "Accounting & Financial Records",
    problem: "Scattered transaction records make it harder to understand income, expenses, and balances.",
    intro: "Organise everyday accounting records for purchases, payments, collections, and expenses.",
    items: [
      "Daily accounting entries",
      "Income and expense records",
      "Cash and bank transactions",
      "Customer credit entries",
      "Supplier payment records",
      "Purchase and sales records",
      "Payment-wise transaction records",
      "Financial reconciliation",
      "Customer and supplier ledgers",
      "Date-wise financial reports",
    ],
  },
  {
    slug: "banking-payment-management",
    name: "Banking & Payment Management",
    problem: "Bank deposits and business payments are easier to review when recorded together.",
    intro: "Maintain organised records of bank activity, deposits, and payment transactions.",
    items: [
      "Multiple bank account records",
      "Cash-to-bank deposit entries",
      "Bank transaction history",
      "Daily banking summaries",
      "Fuel purchase payment records",
      "Payment mode records",
      "Payment-wise transaction history",
      "Bank reconciliation",
      "Deposit history",
      "Bank-wise reports",
    ],
  },
  {
    slug: "pos-settlement",
    name: "POS & Payment Settlement",
    problem: "Recorded digital collections may not always match the settlements received.",
    intro: "Compare transaction and settlement information through supported payment integrations.",
    items: [
      "POS transaction records",
      "Digital payment collection records",
      "Settlement amount monitoring",
      "Expected-versus-actual settlement comparison",
      "Pending or failed transaction tracking",
      "Transaction reference records",
      "Settlement difference reports",
      "Reconciliation and settlement history",
    ],
  },
  {
    slug: "ocr-data-capture",
    name: "OCR & Document Data Capture",
    problem: "Repeatedly entering readings and invoice details can add avoidable manual work.",
    intro: "Use OCR-assisted capture for supported readings and documents, with review before saving.",
    items: [
      "Supported nozzle reading capture",
      "Opening and closing reading extraction",
      "Supported invoice and receipt data extraction",
      "Review extracted information before saving",
      "Manual correction of extracted values",
      "Original image references",
      "Document reading history",
    ],
  },
  {
    slug: "gst-tax-records",
    name: "GST & Tax Records",
    problem: "Applicable tax information needs to stay connected to purchase and expense records.",
    intro: "Organise tax details for applicable products and transactions in the accounting workflow.",
    items: [
      "Tax configuration for applicable transactions",
      "Tax rate configuration",
      "Taxable and non-taxable classification",
      "Purchase tax records",
      "Applicable expense tax records",
      "Invoice tax details",
      "Tax summaries and record history",
      "Accounting data export",
    ],
  },
  {
    slug: "tally-invoicing",
    name: "Tally & Invoice Workflows",
    problem: "Re-entering the same accounting information can slow down back-office work.",
    intro: "Maintain invoice records and supported accounting data exchange with compatible workflows.",
    items: [
      "Tally-compatible data exchange where supported",
      "Invoice generation and customer records",
      "Supplier invoice management",
      "QR codes on supported invoices",
      "Invoice payment status",
      "Purchase invoice records",
      "Accounting data export",
      "Invoice history",
    ],
  },
  {
    slug: "pump-shift-management",
    name: "Petrol Pump Shift Management",
    problem: "Shift handovers need clear records of duties, readings, sales, and collections.",
    intro: "Organise station duties and review shift activity from opening through handover.",
    items: [
      "Shift opening and closing records",
      "Shift creation and scheduling",
      "Employee duty assignments",
      "Shift-wise nozzle readings and sales",
      "Cash and payment handovers",
      "Shift reconciliation",
      "Previous shift history",
      "Detailed duty summaries",
      "Permission-based shift edits",
    ],
  },
  {
    slug: "expense-management",
    name: "Expense Management",
    problem: "Small daily expenses can be difficult to verify without categories and supporting records.",
    intro: "Record operating expenses with relevant transaction details and supporting documents.",
    items: [
      "Daily expense entries",
      "Expense categories and subcategories",
      "Employee-wise expense records",
      "Receipt and bill references",
      "Receipt and bill photo uploads",
      "GPS-based expense capture where configured",
      "Payment mode tracking",
      "Approval workflows where configured",
      "Expense history and summaries",
      "Date-wise expense reports",
    ],
  },
  {
    slug: "vehicle-service-reminders",
    name: "Vehicle Service Reminders",
    problem: "Service follow-ups are easy to miss when vehicle and purchase records are disconnected.",
    intro: "Organise customer vehicle history and schedule reminders through supported channels.",
    items: [
      "Customer contact and vehicle records",
      "Vehicle registration details",
      "Lubricant change history",
      "Next service date tracking",
      "Upcoming and overdue reminders",
      "WhatsApp or SMS reminders where supported",
      "Reminder scheduling",
      "Customer follow-up history",
    ],
  },
  {
    slug: "whatsapp-sms-automation",
    name: "WhatsApp & SMS Notifications",
    problem: "Important updates can take time to send when every follow-up is manual.",
    intro: "Use supported messaging workflows for relevant customer, staff, and owner updates.",
    items: [
      "Digital bill sharing where supported",
      "Customer transaction notifications",
      "Credit payment reminders",
      "Daily shift summaries",
      "Owner notifications",
      "Lubricant and service reminders",
      "Message scheduling where supported",
      "Communication history",
    ],
  },
  {
    slug: "cng-ev-operations",
    name: "CNG & EV Operations",
    problem: "Stations offering multiple energy types need clear records for each configured operation.",
    intro: "Organise CNG and EV activity separately where these operations are configured.",
    items: [
      "CNG sales records where configured",
      "EV charging transaction records where configured",
      "Energy-type sales tracking",
      "Payment and collection records",
      "Date-wise transaction history",
      "Station-level operational summaries",
    ],
  },
];

export const attendanceModules = [
  {
    slug: "advanced-attendance",
    name: "Advanced Attendance Management",
    problem: "Owners need to know who is working, wherever they work.",
    intro: "Know who’s working. Anytime. Anywhere.",
    items: [
      "Live employee attendance dashboard",
      "Mobile check-in and check-out",
      "GPS location capture",
      "Geofencing restrictions",
      "Selfie-based attendance",
      "Optional face verification",
      "Biometric device integrations",
      "Manual attendance entry",
      "Missing-punch correction requests",
      "Late and early-exit tracking",
      "Half-day attendance",
      "Holiday and weekly-off tracking",
      "Attendance register",
      "Attendance approval workflows",
      "Attendance reports",
    ],
  },
  {
    slug: "gps-geofencing",
    name: "GPS & Geofencing Attendance",
    problem: "Punches should happen at the right place.",
    intro: "Define approved work locations and permitted attendance boundaries.",
    items: [
      "Branch-specific geofences",
      "Configurable location radius",
      "Location verification during attendance",
      "Attendance location history",
      "Location-based exception flags",
      "Multiple work locations",
      "Field employee attendance support",
    ],
  },
  {
    slug: "selfie-face",
    name: "Selfie & Face Verification",
    problem: "Proxy punches undermine the register.",
    intro: "Add confidence to every attendance punch.",
    items: [
      "Selfie capture",
      "Employee photo comparison where enabled",
      "Face verification integration",
      "Verification status",
      "Suspected proxy attendance alerts",
      "Manager review of exceptions",
    ],
  },
  {
    slug: "shifts-rosters",
    name: "Shifts & Rosters",
    problem: "Rotating crews need a roster that stays current.",
    intro: "Every shift. Every employee. Perfectly organized.",
    items: [
      "Morning, evening, night, and rotating shifts",
      "Custom shift templates",
      "Weekly and monthly rosters",
      "Shift assignments",
      "Shift changes and swaps",
      "Weekly offs",
      "Break management",
      "Overnight shift support",
      "Shift alerts",
    ],
  },
  {
    slug: "employee-management",
    name: "Employee Management",
    problem: "HR files live in folders no one can search.",
    intro: "All employee information in one secure place.",
    items: [
      "Employee profiles",
      "Departments and designations",
      "Employee IDs",
      "Joining and employment information",
      "Branch assignment",
      "Salary configuration",
      "Document storage",
      "Bank details with restricted access",
      "Reporting managers",
      "Active/inactive status",
      "Employee access controls",
    ],
  },
  {
    slug: "leave-management",
    name: "Leave Management",
    problem: "Leave still travels on paper and WhatsApp.",
    intro: "Leave requests without the paperwork.",
    items: [
      "Apply for leave",
      "Manager approvals",
      "Leave balances",
      "Casual, sick, annual, and configurable leave types",
      "Holiday calendar",
      "Half-day leave",
      "Leave accrual",
      "Carry-forward rules",
      "Leave encashment where applicable",
      "Leave reports",
    ],
  },
  {
    slug: "overtime",
    name: "Overtime Management",
    problem: "Extra hours get lost before payroll.",
    intro: "Track extra hours. Calculate pay correctly.",
    items: [
      "Automatic overtime tracking",
      "Overtime requests",
      "Manager approvals",
      "Configurable overtime rates",
      "Shift-based overtime",
      "Overtime earnings",
      "Payroll integration",
    ],
  },
  {
    slug: "payroll",
    name: "Payroll Management",
    problem: "Salary still starts from a spreadsheet.",
    intro: "From attendance to salary. Automatically.",
    items: [
      "Monthly, daily, and hourly salary structures",
      "Basic salary and allowances",
      "Attendance-linked salary calculation",
      "Overtime earnings",
      "Leave without pay deductions",
      "Salary advances and recoveries",
      "Loans and deductions",
      "Bonuses and incentives",
      "PF, ESI, professional tax, and TDS settings where applicable",
      "Payroll calculation and approval",
      "Payslip generation",
      "PDF payslips",
      "Payroll payment tracking",
      "Payroll history",
      "Salary reports",
    ],
  },
  {
    slug: "employee-app",
    name: "Employee Mobile App",
    problem: "Staff cannot see their own attendance or slips.",
    intro: "Everything employees need. In their pocket.",
    items: [
      "Check in and check out",
      "Submit GPS/selfie attendance",
      "View attendance history",
      "Check upcoming shifts",
      "Apply for leave",
      "Track leave balances",
      "Submit attendance corrections",
      "Request overtime",
      "View salary slips",
      "Receive notifications",
      "Update permitted profile information",
    ],
  },
];

export const allFeatures = [
  ...pumpModules.map((m) => ({ ...m, product: "pump" as const })),
  ...additionalPumpModules.map((m) => ({ ...m, product: "pump" as const })),
  ...attendanceModules.map((m) => ({ ...m, product: "attendance" as const })),
];

export const featureThemes = {
  pump: [
    {
      id: "station-operations",
      title: "Station operations",
      description: "From the first sale to tank stock and shift handovers.",
      slugs: [
        "fuel-sales-billing",
        "dsr-daily-closing",
        "tank-fuel-stock",
        "fuel-purchases",
        "stock-variation",
        "lubricants-products",
        "pump-shift-management",
        "cng-ev-operations",
      ],
    },
    {
      id: "money-accounts",
      title: "Money and accounts",
      description: "Cash, settlements, expenses and financial records in one place.",
      slugs: [
        "cash-drawer-management",
        "capital-profit-loss",
        "financial-accounting",
        "banking-payment-management",
        "pos-settlement",
        "expense-management",
        "gst-tax-records",
        "tally-invoicing",
      ],
    },
    {
      id: "customers-automation",
      title: "Customers and automation",
      description: "Credit accounts, loyalty and supported digital follow-ups.",
      slugs: [
        "credit-customers",
        "loyalty",
        "ocr-data-capture",
        "whatsapp-sms-automation",
        "vehicle-service-reminders",
      ],
    },
    {
      id: "visibility",
      title: "Visibility across the business",
      description: "Reports, multi-outlet control and workforce in the same platform.",
      slugs: ["reports-analytics", "multi-outlet", "pump-attendance-payroll"],
    },
  ],
  attendance: [
    {
      id: "attendance-capture",
      title: "Attendance capture",
      description: "Know who’s at work with location and verification workflows.",
      slugs: ["advanced-attendance", "gps-geofencing", "selfie-face", "employee-app"],
    },
    {
      id: "scheduling-leave",
      title: "Scheduling and leave",
      description: "Keep every shift covered and leave requests organised.",
      slugs: ["shifts-rosters", "leave-management", "overtime"],
    },
    {
      id: "people-pay",
      title: "People and pay",
      description: "Employee records through to accurate payroll.",
      slugs: ["employee-management", "payroll"],
    },
  ],
} as const;

export const featureShowcaseHighlights = {
  pump: [
    "Sales, billing and daily closing in one desk",
    "Tank stock, dips and purchases you can reconcile",
    "Cash, credit and settlement records together",
    "Reports across shifts, outlets and dates",
  ],
  attendance: [
    "GPS and verification-ready check-ins",
    "Shifts, leave and overtime in one workflow",
    "Payroll built from attendance records",
    "Employee self-service on mobile",
  ],
} as const;

export const solutions = [
  {
    slug: "individual-petrol-pumps",
    name: "Individual Petrol Pumps",
    blurb: "Simplify daily billing, stock management, shift closing, credit sales, and financial tracking.",
    product: "pump" as const,
  },
  {
    slug: "multi-outlet-petrol-pumps",
    name: "Multi-Outlet Petrol Pump Operators",
    blurb: "Manage multiple fuel stations through centralized dashboards, outlet-wise reports, and controlled employee access.",
    product: "pump" as const,
  },
  {
    slug: "retail-shops",
    name: "Retail Shops",
    blurb: "Manage employee attendance, shifts, payroll, and leave without complicated spreadsheets.",
    product: "attendance" as const,
  },
  {
    slug: "offices",
    name: "Offices",
    blurb: "Track employee attendance, working hours, holidays, leave, and salary processing.",
    product: "attendance" as const,
  },
  {
    slug: "factories-manufacturing",
    name: "Factories & Manufacturing",
    blurb: "Handle workforce attendance, rotating shifts, overtime, location verification, and payroll.",
    product: "attendance" as const,
  },
  {
    slug: "restaurants-hospitality",
    name: "Restaurants & Hospitality",
    blurb: "Manage rotating shifts, attendance, weekly offs, employee leave, and payroll.",
    product: "attendance" as const,
  },
  {
    slug: "warehouses-field",
    name: "Warehouses & Field Teams",
    blurb: "Track multi-location attendance with GPS verification, shift management, and workforce reporting.",
    product: "attendance" as const,
  },
  {
    slug: "multi-branch-companies",
    name: "Multi-Branch Companies",
    blurb: "Run company-wide policies with branch managers, consolidated payroll, and role-based access.",
    product: "attendance" as const,
  },
];

export const petrolPumpSolutions = [
  {
    name: "Petrol Pump Owners",
    blurb: "Get better visibility into daily sales, cash collections, fuel stock, expenses, customer credit and overall financial performance.",
    helps: [
      "Get a consolidated view of daily business operations",
      "Monitor sales, collections and financial performance",
      "Keep track of fuel stock and inventory",
      "Understand daily cash movements and expenses",
      "Review customer outstanding balances",
      "Monitor employee activities and shift performance",
      "Access organised reports for better decision-making",
    ],
    idealFor: "Petrol pump owners, dealers, and business proprietors.",
  },
  {
    name: "Petrol Pump Managers",
    blurb: "Coordinate employees, shifts, sales, cash collections and inventory through organised daily records.",
    helps: [
      "Monitor daily sales and shift activities",
      "Review nozzle readings and operational records",
      "Coordinate employee duties and responsibilities",
      "Manage shift opening and closing",
      "Review cash handovers and reconciliation",
      "Track expenses and operational activities",
      "Access previous shift records and reports",
    ],
    idealFor: "Station managers, supervisors, and operations administrators.",
  },
  {
    name: "Independent Petrol Pumps",
    blurb: "Manage an independent fuel station without relying on disconnected registers, spreadsheets and complicated systems.",
    helps: [
      "Organise fuel sales and daily business records",
      "Monitor tank stock and dip readings",
      "Maintain cash and banking records",
      "Manage customer credit and collections",
      "Track purchases and operating expenses",
      "Organise employee duties and shifts",
      "Understand daily business performance",
    ],
    idealFor: "Independently operated and privately managed fuel stations.",
  },
  {
    name: "Multi-Outlet Petrol Pump Businesses",
    blurb: "Bring information from different locations together in a centralised business view.",
    helps: [
      "Monitor multiple petrol pump outlets",
      "Access location-wise business information",
      "Compare outlet sales performance",
      "Review location-wise expenses and financial summaries",
      "Monitor staff and operational activities",
      "Maintain centralised business reports",
      "Improve visibility across locations",
    ],
    idealFor: "Petrol pump groups and businesses operating multiple outlets.",
  },
  {
    name: "Fuel Station Teams",
    blurb: "Organise information and responsibilities across teams working together at a fuel station.",
    helps: [
      "Coordinate employees, roles, and shifts",
      "Maintain structured operational records",
      "Improve sales and inventory visibility",
      "Organise daily cash handovers",
      "Monitor business activities",
      "Access relevant reports",
      "Maintain role-based access to information",
    ],
    idealFor: "Station managers, supervisors, cashiers, and operations teams.",
  },
];

export const fuelStationBrands = [
  {
    slug: "indianoil",
    name: "IndianOil",
    label: "IndianOil petrol pump solutions",
    image: "/brands/iocl.png",
    summary: "Smart business management software for IndianOil petrol pump dealers.",
  },
  {
    slug: "bpcl",
    name: "BPCL",
    label: "BPCL petrol pump solutions",
    image: "/brands/bpcl.png",
    summary: "Smart business management software for BPCL petrol pump dealers.",
  },
  {
    slug: "hpcl",
    name: "HPCL",
    label: "HPCL petrol pump solutions",
    image: "/brands/hpcl.png",
    summary: "Smart business management software for HPCL petrol pump dealers.",
  },
  {
    slug: "nayara-energy",
    name: "Nayara Energy",
    label: "Nayara Energy petrol pump solutions",
    image: "/brands/nayara.jpg",
    summary: "Smart business management software for Nayara Energy petrol pump dealers.",
  },
  {
    slug: "jio-bp",
    name: "Jio-bp",
    label: "Jio-bp fuel station solutions",
    image: "/brands/jio-bp.webp",
    summary: "Smart business management software for Jio-bp fuel station dealers.",
  },
  {
    slug: "shell",
    name: "Shell",
    label: "Shell fuel station solutions",
    image: "/brands/shell.png",
    summary: "Smart business management software for Shell fuel station dealers.",
  },
  {
    slug: "reliance",
    name: "Reliance",
    label: "Reliance petrol pump solutions",
    image: "/brands/reliance.png",
    summary: "Smart business management software for Reliance petrol pump dealers.",
  },
  {
    slug: "mrpl",
    name: "MRPL",
    label: "MRPL petrol pump solutions",
    image: "/brands/mrpl.jpg",
    summary: "Smart business management software for MRPL petrol pump dealers.",
  },
];

/**
 * Shared brand article copy. Only the brand name changes in the headline/byline;
 * the article body is identical for all 8 fuel brands.
 */
export const fuelBrandPageContent = {
  dek: "How dealers are replacing registers and spreadsheets with one connected platform for sales, stock, credit, staff and accounts.",
  pullQuote:
    "Operate the way fuel stations actually run—shift by shift, tank by tank, customer by customer.",
  sections: [
    {
      heading: "The daily reality of running a petrol pump",
      paragraphs: [
        "Running a petrol pump is not only about selling petrol and diesel. Every day brings nozzle readings, tank dips, cash and UPI collections, credit sales to transporters, staff shifts, expenses, purchases and closing reports that have to line up before the next shift opens.",
        "When those activities live in handwritten registers, Excel sheets and disconnected tools, owners and managers spend more time chasing numbers than running the business. Small differences in stock, cash or credit can take hours to find—and often surface only after the damage is done.",
        "Dealers across India face the same pressure: keep the forecourt moving, keep records clean, and keep a clear view of profitability without adding more paperwork.",
      ],
    },
    {
      heading: "Why manual systems fall short",
      paragraphs: [
        "Manual registers are familiar, but they rarely give a complete picture. Sales may be written in one book, dips in another, credit in a third, and payroll somewhere else entirely. By the time figures are consolidated, the shift has already closed and the chance to correct a mistake has passed.",
        "Spreadsheets help for a while, then become fragile. Formulas break, versions multiply across phones and desktops, and there is no single source of truth for tank stock, outstanding balances or outlet-wise performance. Multi-outlet groups feel this pain even more sharply.",
        "Generic accounting software can record vouchers, but it does not understand nozzle-wise sales, fuel variance, shift handovers or fleet credit the way a fuel retail business needs. The result is duplicate entry and delayed decisions.",
      ],
    },
    {
      heading: "A platform built around station work",
      paragraphs: [
        "Petrozz is petrol pump management software designed for fuel retail dealers. It brings sales, inventory, cash, credit, employees and reports into connected workflows so the same day’s work is visible in one place.",
        "Whether you operate a single station or several outlets, the goal is the same: replace scattered records with organised digital information, reduce repetitive entry, and give owners and managers a clearer view of what happened on the forecourt.",
        "The platform is built for how dealers actually work—opening meters, recording dips, reconciling collections, issuing credit, reviewing DSR and comparing outlets—not for abstract office processes.",
      ],
    },
    {
      heading: "Sales, billing and daily closing",
      paragraphs: [
        "Fuel sales move quickly. Petrozz helps stations organise petrol, diesel and other product sales alongside cash, UPI, card and credit payments so the day’s mix is easier to review.",
        "Shift closing becomes more structured when nozzle readings, collections and credit sales sit together. Managers can review shortages or excesses against recorded activity instead of reconstructing the shift from memory and paper slips.",
        "Daily Sales Report (DSR) style summaries draw on configured operational records so owners can see how the day performed without waiting for someone to retype every register into a spreadsheet.",
      ],
    },
    {
      heading: "Tank stock, dips and variance",
      paragraphs: [
        "Fuel inventory is the heart of station control. Petrozz supports tank-wise stock tracking, opening and closing stock, dip readings, deliveries and stock variation so dealers can watch movement across petrol and diesel tanks.",
        "When purchases, sales and dips are recorded in the same system, variance is easier to investigate. That helps reduce unexplained losses and builds confidence in the stock figure used for ordering and reconciliation.",
        "Stations that also sell lubricants and shop products can keep those inventories organised alongside fuel, instead of treating the shop as a separate, invisible business.",
      ],
    },
    {
      heading: "Credit customers, fleets and collections",
      paragraphs: [
        "Many stations depend on transporters, fleet owners and local businesses who fuel on credit. Managing limits, outstanding balances, statements and collections on paper creates delayed follow-ups and weak cash flow.",
        "Petrozz helps dealers maintain credit customer accounts with clearer visibility into balances and payment activity. Vehicle-wise and customer-wise histories support conversations that used to depend on incomplete notebooks.",
        "Better receivables discipline does not require harsher relationships—it requires accurate records that both the station and the customer can trust.",
      ],
    },
    {
      heading: "Cash, payments and financial clarity",
      paragraphs: [
        "Cash drawer movements, expenses, banking and supported POS settlements all affect the real profit of a station. When these sit in separate places, owners struggle to answer a simple question: how did we do today?",
        "Petrozz brings financial records into the same operational context as sales and stock. Dealers can review collections, expenses and accounting activity without rebuilding the day from scratch.",
        "Supported invoice and Tally-compatible workflows help reduce duplicate entry where integration and configuration allow, so bookkeeping stays closer to what actually happened on the forecourt.",
      ],
    },
    {
      heading: "People, shifts and multi-outlet control",
      paragraphs: [
        "Stations run on people. Shift rosters, attendance, leave and payroll affect both service quality and cost. Amigozz Attendance & Payroll capabilities—available as a standalone product or included on eligible pump plans—help organise employee records and working hours.",
        "For groups running more than one outlet, multi-outlet views make it easier to compare sales, stock and performance without calling every manager for a WhatsApp summary. Role-based access keeps local teams focused while owners retain a central picture.",
        "Growth should not mean more chaos. A connected platform lets expanding dealers add outlets and staff without multiplying registers and spreadsheets.",
      ],
    },
    {
      heading: "Who this is for",
      paragraphs: [
        "Petrol pump owners who want clearer daily visibility without living inside paperwork. Station managers who need structured shift handovers and cleaner operational records. Multi-outlet operators who want one dashboard across locations.",
        "It is also useful for dealers serving fleet and credit customers, and for growing fuel businesses that need processes that can scale as volume and complexity increase.",
        "If your station still depends on registers for dips, credit and closing, this is the kind of system designed to take that load into a single, reviewable digital record.",
      ],
    },
    {
      heading: "What dealers typically gain",
      paragraphs: [
        "Less time spent on repetitive entry and end-of-day reconstruction. Better stock accuracy through tank-wise records and variance review. Faster collections because credit balances are easier to track.",
        "Stronger business visibility—sales, cash, inventory and people—in one place, with reports that support decisions instead of delaying them. And a clearer path to grow without adding administrative headcount for every new outlet.",
        "Software does not replace judgment on the forecourt. It gives dealers cleaner information so judgment can be faster and more confident.",
      ],
    },
  ],
  closing:
    "If you are evaluating petrol pump management software for your stations, book a demo with Petrozz. We will walk through sales, stock, credit, shifts and reports using the workflows that matter for your outlets.",
  disclaimer:
    "Petrozz is independently built for fuel retail businesses and is not affiliated with, endorsed by, or officially partnered with the oil marketing company named on this page. Brand names are referenced only to describe the dealer audience this software serves and do not imply integration with proprietary oil-company systems.",
};

export const homeIntroduction = [
  "Manage daily fuel sales and DSR.",
  "Monitor tank stock and dip readings.",
  "Track cash, banking and supported POS settlements.",
  "Manage credit customers and collections.",
  "Monitor employee attendance and shifts.",
  "Understand recorded daily profit and loss.",
  "Access business reports from one platform.",
];

export const homeReasons = [
  { title: "Centralised business management", text: "Organise sales, inventory, accounting, staff, customers and payments in connected workflows." },
  { title: "Accurate daily records", text: "Keep digital records of nozzle readings, fuel sales, cash collections and stock movements." },
  { title: "Smarter financial tracking", text: "Review recorded revenue, expenses, cash balances, supported settlements and profit and loss." },
  { title: "Simplified staff operations", text: "Manage employees, attendance, payroll, shifts and role-based permissions." },
  { title: "Better customer management", text: "Maintain credit accounts, customer details, lubricant purchase history and service reminders." },
  { title: "Actionable business reports", text: "Review sales, expenses, inventory and overall business performance." },
];

export const homeProductsIntro = {
  eyebrow: "Our products",
  heading: "Two Products. One Smarter Business.",
  description: "Purpose-built software to simplify petrol pump operations and workforce management.",
  cards: [
    {
      product: "pump" as const,
      label: "Petrozz Petrol Pump Management",
      title: "Complete Control Over Your Fuel Station.",
      text: "Manage sales, inventory, accounting, cash, credit customers and daily petrol pump operations — all in one platform.",
      href: "/products/petrol-pump-management",
      cta: "Explore Product",
    },
    {
      product: "attendance" as const,
      label: "Amigozz Attendance & Payroll",
      title: "Manage Your Workforce with Ease.",
      text: "Simplify employee attendance, shifts, leave, working hours and payroll with one organised workforce management solution.",
      href: "/products/attendance-payroll",
      cta: "Explore Product",
    },
  ],
};

export const homeAdvantage = {
  eyebrow: "What makes us different",
  heading: "The Petrozz Advantage. Built Beyond Everyday Management.",
  description:
    "Beyond everyday pump management — financial tracking, GST billing, credit documentation, and automated reminders in one platform.",
  closing:
    "From cash accountability and fuel-wise profitability to credit documentation and customer retention, Petrozz delivers capabilities designed to make everyday petrol pump management smarter.",
  cta: { href: "/features", label: "Explore the Petrozz Advantage" },
  items: [
    {
      number: "01",
      title: "Expected vs Actual Cash Control",
      subtitle: "Know Exactly Where Your Cash Stands.",
      text: "Compare expected cash with actual cash during shift closing. Track collections, withdrawals and cash differences to maintain better control over daily cash handling.",
    },
    {
      number: "02",
      title: "Fuel-Wise Profit & Loss",
      subtitle: "Understand Profitability Across Every Fuel Type.",
      text: "Track sales, purchase costs and profit for individual fuel types. Get better financial visibility and understand how each fuel category contributes to your business.",
    },
    {
      number: "03",
      title: "QR-Based B2B Credit Management",
      subtitle: "Make Business Credit Transactions Easier.",
      text: "Simplify B2B credit transactions with QR-based customer identification and streamlined credit entries. Manage customer accounts, outstanding balances and collections more efficiently.",
    },
    {
      number: "04",
      title: "GST-Enabled Billing & Invoicing",
      subtitle: "Flexible Billing with GST Support.",
      text: "Generate organised invoices with applicable GST details for eligible products and services. Manage business billing, customer invoices and digital invoice records from one platform.",
    },
    {
      number: "05",
      title: "B2C Customer Engagement",
      subtitle: "Build Relationships Beyond Every Transaction.",
      text: "Maintain customer information and engage customers with relevant product updates, lubricant offers, service notifications and promotional communication.",
    },
    {
      number: "06",
      title: "Tally & Accounting Workflows",
      subtitle: "Keep Your Business Accounts Connected.",
      text: "Simplify accounting processes with Tally-compatible workflows and organised financial records. Make it easier to manage relevant accounting and GST documentation.",
    },
    {
      number: "07",
      title: "Centralised Document Management",
      subtitle: "Every Important Document. Organised in One Place.",
      text: "Keep your business documents organised and easily accessible through a centralised document management system. Manage purchase invoices, supplier records, customer documents, credit agreements, GST records, licences, vehicle-related documents and other important business files without searching through scattered folders.",
    },
    {
      number: "08",
      title: "Automated Service Due Management",
      subtitle: "Never Miss a Customer's Next Service Due Date.",
      text: "Maintain service schedules and due-date records for customers across different service requirements. Track upcoming, due and overdue services and organise timely follow-ups through supported WhatsApp and SMS notifications.",
    },
    {
      number: "09",
      title: "Advanced Lube Management",
      subtitle: "Turn Every Lube Sale into a Long-Term Customer Relationship.",
      text: "Manage lubricant inventory, customer-wise purchase history, vehicle details and service schedules. Combine product management with automated reminders and targeted offers to encourage repeat visits.",
    },
  ],
};

export const homeProfit = {
  eyebrow: "Fuel-wise profitability",
  heading: "Know Your Profit. Fuel by Fuel.",
  description:
    "Go beyond tracking total sales. Understand the revenue, purchase costs and actual profitability of every fuel type — all in one place.",
  cta: { href: "/features/financial-accounting", label: "Explore Fuel-Wise Profit & Loss" },
  items: [
    {
      title: "Fuel-wise Profitability",
      text: "Track sales, purchase costs and profit separately for each fuel type.",
    },
    {
      title: "Margin Analysis",
      text: "Understand your profit margins and identify which fuel contributes more to your business.",
    },
    {
      title: "Performance Comparison",
      text: "Compare fuel-wise performance across different days, weeks and months.",
    },
    {
      title: "Better Financial Decisions",
      text: "Get a clearer picture of your business performance and make informed decisions with accurate financial insights.",
    },
  ],
};

export const homeSmartAutomation = {
  eyebrow: "Less manual work. More automation.",
  heading: "Let Petrozz Handle the Follow-ups. You Focus on Your Business.",
  description:
    "Running a petrol pump involves countless daily activities, customer follow-ups and routine updates. Petrozz helps simplify these tasks through smart automation, timely notifications and connected digital workflows.",
  closing:
    "From customer reminders to everyday business updates, Petrozz connects important workflows and helps reduce repetitive manual work.",
  cta: { href: "/features/ocr-data-capture", label: "Discover Smart Automation" },
  items: [
    {
      title: "Automated Service Reminders",
      text: "Keep customers informed about upcoming lubricant changes and vehicle service requirements through scheduled WhatsApp and SMS reminders, where enabled.",
    },
    {
      title: "Customer Follow-ups & Offers",
      text: "Reconnect with customers through service notifications, promotional offers and relevant product updates to encourage repeat visits.",
    },
    {
      title: "Digital Invoice Sharing",
      text: "Make billing more convenient with digital invoices that can be shared with customers through supported communication channels.",
    },
    {
      title: "Automated Shift Summaries",
      text: "Keep business owners informed with organised daily shift summaries and operational updates through supported notification workflows.",
    },
    {
      title: "OCR-Assisted Data Capture",
      text: "Reduce repetitive manual entry with assisted reading of nozzle meter readings and purchase documents. Review captured information before saving.",
    },
    {
      title: "Credit Due Notifications",
      text: "Stay on top of outstanding customer accounts with due-date tracking and timely payment reminders.",
    },
    {
      title: "Payment & Settlement Reconciliation",
      text: "Simplify payment monitoring by comparing recorded transactions with available settlement information through supported payment integrations.",
    },
    {
      title: "Organised Business Document Workflows",
      text: "Keep important invoices, purchase documents and business records accessible without searching through scattered files.",
    },
  ],
};

export const homeRoles = {
  eyebrow: "Built for your team",
  heading: "Every Role. One Connected Workflow.",
  description: "Give the right access, the right tools and a smoother way to work together.",
  roles: [
    {
      name: "Owner",
      text: "Complete business visibility and control.",
      image: "/roles/owner.jpg",
      icon: "owner" as const,
    },
    {
      name: "Manager",
      text: "Daily operations, shifts and team coordination.",
      image: "/roles/manager.jpg",
      icon: "manager" as const,
    },
    {
      name: "Cashier",
      text: "Billing, collections and cash handovers.",
      image: "/roles/cashier.jpg",
      icon: "cashier" as const,
    },
    {
      name: "Pump Operator",
      text: "Record fuel sales and support daily operations.",
      image: "/roles/pump-operator.jpg",
      icon: "operator" as const,
    },
    {
      name: "HR / Admin",
      text: "Attendance, leave and payroll management.",
      image: "/roles/hr-admin.jpg",
      icon: "hr" as const,
    },
  ],
};

export const homeSections = [
  {
    id: "automation",
    title: "Smarter automation",
    heading: "Turn everyday manual tasks into smarter digital workflows.",
    description: "Use supported automation to reduce repeated entry and routine checks.",
    href: "/features/ocr-data-capture",
    link: "Explore automation features",
    items: [
      { title: "OCR-assisted reading", text: "Extract supported nozzle readings and document information from images, then review values before saving." },
      { title: "Payment reconciliation", text: "Compare supported POS transactions and settlement records to identify differences." },
      { title: "WhatsApp and SMS", text: "Share digital bills, payment reminders and shift summaries through supported integrations." },
      { title: "Lubricant and service reminders", text: "Schedule customer follow-ups using configured vehicle and service records." },
      { title: "Daily business summaries", text: "Review organised sales, cash, expense and operational information." },
    ],
  },
  {
    id: "financial-control",
    title: "Financial control",
    heading: "Know your numbers. Understand your business.",
    description: "Bring everyday financial records together to support clearer business decisions.",
    href: "/features/financial-accounting",
    link: "Explore accounting and financial management",
    items: [
      { title: "Sales and revenue", text: "Track daily sales, revenue and configured product-wise fuel margins." },
      { title: "Profit and loss", text: "Review daily summaries using recorded sales, purchase costs, margins and expenses." },
      { title: "Cash and banking", text: "Reconcile cash drawers and track bank deposits and transactions." },
      { title: "Payments", text: "Monitor supported POS settlements and payment differences." },
      { title: "Credit and suppliers", text: "Review customer balances, supplier purchases and payments." },
      { title: "Expenses and tax records", text: "Organise expenses and applicable GST-related accounting records." },
    ],
  },
  {
    id: "staff-management",
    title: "Staff management",
    heading: "Manage your employees. Simplify workforce operations.",
    description: "Organise staff records and day-to-day workforce coordination.",
    href: "/features/advanced-attendance",
    link: "Explore Attendance & Payroll",
    items: [
      { title: "GPS attendance", text: "Record supported location-based attendance." },
      { title: "Face and selfie verification", text: "Use verification workflows where enabled and configured." },
      { title: "Shift scheduling", text: "Plan employee shifts and responsibilities." },
      { title: "Leave and permissions", text: "Manage leave, holidays and role-based access." },
      { title: "Salary and payroll", text: "Organise salary calculations, payroll and payslip records." },
      { title: "Workforce reporting", text: "Review employee attendance and performance reports." },
    ],
  },
  {
    id: "customer-management",
    title: "Customer management",
    heading: "Build better customer relationships beyond every transaction.",
    description: "Connect customer information with credit activity, purchases and timely follow-ups.",
    href: "/features/credit-customers",
    link: "Explore customer management",
    items: [
      { title: "Customer database", text: "Keep customer profiles and transaction histories organised." },
      { title: "Credit accounts", text: "Track credit sales, collections and outstanding balances." },
      { title: "Vehicle history", text: "Connect customer records with vehicle-wise transactions." },
      { title: "Lubricant purchase history", text: "Record customer purchases of lubricants and other configured products." },
      { title: "Payment reminders", text: "Track due amounts and follow-ups." },
      { title: "Service reminders", text: "Schedule lubricant change and vehicle service reminders." },
      { title: "WhatsApp and SMS", text: "Use supported channels for customer communications." },
    ],
  },
  {
    id: "reports-analytics",
    title: "Business reports and analytics",
    heading: "Your petrol pump performance, clearly presented.",
    description: "Review operational and financial records across configured dates and activities.",
    href: "/features/reports-analytics",
    link: "Explore reports and analytics",
    items: [
      { title: "Sales", text: "Daily and monthly, fuel product-wise and nozzle-wise sales." },
      { title: "Inventory", text: "Tank stock, dip readings and fuel stock reports." },
      { title: "Shifts", text: "Shift-wise summaries and operational records." },
      { title: "Purchases and suppliers", text: "Supplier activity and purchase records." },
      { title: "Settlements", text: "Supported payment settlement reports." },
      { title: "Comparisons", text: "Date-wise comparisons and business performance summaries." },
    ],
  },
  {
    id: "multi-outlet-management",
    title: "Multi-outlet management",
    heading: "Manage multiple petrol pumps from one centralised platform.",
    description: "Bring configured outlet information together while keeping location-level operations visible.",
    href: "/features/multi-outlet",
    link: "Explore multi-outlet management",
    items: [
      { title: "Outlet-wise sales", text: "Review sales by station or location." },
      { title: "Location reports", text: "Access location-wise operational records." },
      { title: "Centralised dashboard", text: "See a consolidated view of configured business information." },
      { title: "Expenses and finances", text: "Review outlet expenses and financial summaries." },
      { title: "Employee access", text: "Configure staff permissions by role and location." },
      { title: "Consolidated reporting", text: "Bring business records together for easier review." },
      { title: "Performance comparison", text: "Compare outlet information across locations." },
    ],
  },
];

export const homeJourney = [
  { title: "Simplify daily operations", text: "Bring sales, billing, inventory and shift management together." },
  { title: "Improve financial visibility", text: "Track cash, banking, payments, expenses and recorded profit and loss." },
  { title: "Reduce manual work", text: "Use digital records, OCR-assisted entry and supported automation." },
  { title: "Stay connected", text: "Keep customers, employees and owners informed through supported notifications and reports." },
  { title: "Make better decisions", text: "Use organised business information to understand performance and identify areas for improvement." },
];

export type FaqItem = {
  q: string;
  a: string;
  topic: string;
};

const homeFaqLibrary: FaqItem[] = [
  { q: "What is Fintoz?", topic: "About Fintoz", a: "Fintoz builds business software for Indian businesses. Our products are Petrozz, petrol pump management for fuel station owners, and Amigozz, a standalone attendance & payroll product for any business." },
  { q: "What is Petrozz?", topic: "About Petrozz", a: "Petrozz, powered by Fintoz, is a petrol pump management platform designed to help fuel station owners organise sales, DSR, inventory, accounting, employees, payments, customers and business reports." },
  { q: "Which petrol pump brands can use Petrozz?", topic: "Supported brands", a: "Petrozz is designed for IndianOil, BPCL, HPCL, Nayara Energy, Jio-bp, Shell and independent petrol pumps. Brand references do not imply affiliation or access to proprietary oil-company systems." },
  { q: "Does Petrozz support daily sales reports?", topic: "Daily sales reports", a: "The platform is designed to organise DSR information, including configured nozzle readings, fuel sales, payment records and shift summaries." },
  { q: "Can I manage multiple fuel tanks and nozzles?", topic: "Tanks & nozzles", a: "Configured tank and nozzle records can be used to organise readings, stock and sales information." },
  { q: "Can Petrozz calculate daily petrol pump profit and loss?", topic: "Profit & loss", a: "Daily summaries use recorded sales, fuel costs, margins and expenses. Results depend on complete and correctly configured records." },
  { q: "Does Petrozz support cash drawer management?", topic: "Cash management", a: "Cash records can include opening and closing balances, collections, withdrawals, handovers and reconciliation." },
  { q: "Can I integrate POS payment systems?", topic: "POS payments", a: "Payment and settlement workflows depend on supported provider integrations, API availability and account permissions." },
  { q: "Does Petrozz support Tally?", topic: "Tally", a: "Tally-compatible accounting workflows and data exchange depend on the integration method and supported Tally version." },
  { q: "Can I manage employee attendance and payroll?", topic: "Attendance & payroll", a: "Attendance & Payroll is designed to organise attendance, shifts, leave and salary calculations. Available features depend on the product and plan." },
  { q: "Can customers receive bills through WhatsApp?", topic: "WhatsApp bills", a: "Supported WhatsApp and SMS workflows can be used for digital bills, reminders and notifications, subject to integration availability." },
  { q: "Can I manage multiple petrol pump outlets?", topic: "Multiple outlets", a: "Multi-outlet features are designed to bring configured location-wise business information and reports together." },
  { q: "Is Petrozz suitable for independent petrol pumps?", topic: "Independent pumps", a: "Yes. The petrol pump management product is designed for independent fuel stations as well as stations operating under major oil marketing brands." },
  { q: "Can I use Attendance & Payroll without petrol pump software?", topic: "Standalone workforce", a: "Yes. Attendance & Payroll is a standalone product for businesses managing a workforce." },
  { q: "How do I find out about pricing?", topic: "Pricing", a: "Visit the pricing page or book a demo to discuss the right configuration, employee or outlet limits, integrations and support." },
];

const pricingFaqLibrary: FaqItem[] = [
  { q: "Can I purchase Attendance & Payroll separately?", topic: "Pricing", a: "Yes. Attendance & Payroll is a standalone product. You do not need Petrol Pump Management." },
  { q: "Is Attendance & Payroll included in Petrol Pump Management?", topic: "Pricing", a: "Complete Attendance & Payroll functionality is available within eligible Petrozz Petrol Pump Management subscriptions." },
  { q: "Can I upgrade my plan later?", topic: "Pricing", a: "Yes. Plans can be upgraded as outlets, employees, or modules grow. Speak with sales for the right path." },
  { q: "Is there a limit on employees?", topic: "Pricing", a: "Attendance & Payroll plans are sized by team. Limits are confirmed during demo and onboarding — we do not publish invented caps here." },
  { q: "Can I add multiple branches?", topic: "Pricing", a: "Yes. Multi-outlet pump plans and multi-branch attendance plans are available." },
  { q: "Is biometric integration available?", topic: "Pricing", a: "Biometric device integration is supported where enabled on the plan." },
  { q: "Does GPS/selfie attendance work on mobile?", topic: "Pricing", a: "Yes. Employees can clock in with GPS and selfie verification on the mobile app, subject to company policy and consent." },
  { q: "Can I request a demo before subscribing?", topic: "Pricing", a: "Yes. Book a free product demo — no subscription required to see the software." },
  { q: "Is onboarding support available?", topic: "Pricing", a: "Yes. Onboarding support is part of getting a workspace live." },
];

export const featureFaqs = [
  { q: "What is petrol pump management software?", a: "It is a digital platform for organising daily sales, nozzle readings, fuel inventory, accounting, cash collections, employees, customers and business reports." },
  { q: "Which petrol pump brands does Petrozz support?", a: "Petrozz is designed for stations across IndianOil, BPCL, HPCL, Nayara Energy, Jio-bp, Shell and independent operators. Brand references do not imply affiliation." },
  { q: "Can Petrozz generate a Daily Sales Report (DSR)?", a: "DSR capabilities are designed to bring together configured nozzle readings, fuel quantities, payment records and shift-wise summaries." },
  { q: "Can I manage multiple fuel tanks?", a: "Configured tanks can have separate inventory records, dip readings, stock calculations and reconciliation." },
  { q: "Can Petrozz calculate daily profit and loss?", a: "Daily summaries use recorded sales, purchase costs, margins and expenses; accuracy depends on complete and correctly configured records." },
  { q: "Can I manage credit customers?", a: "Customer accounts can organise credit sales, outstanding balances, collections, due dates and transaction histories." },
  { q: "Can Amigozz manage employee attendance and payroll?", a: "Attendance & Payroll capabilities are designed to organise employee records, attendance, shifts, salary calculations and payroll summaries." },
  { q: "Can I monitor multiple petrol pump outlets?", a: "Multi-outlet management is designed to provide location-wise operational and financial information in a centralised view." },
];

/** Five FAQs shown on the homepage. */
export const homeFaqs = homeFaqLibrary.slice(0, 5);

/** Five FAQs shown on the pricing page. */
export const pricingFaqs = pricingFaqLibrary.slice(0, 5);

/** Full FAQ library for /faq (home, pricing, and feature FAQs). */
export const allFaqs: FaqItem[] = [
  ...homeFaqLibrary,
  ...pricingFaqLibrary,
  ...featureFaqs.map((faq) => ({ ...faq, topic: "Features" })),
];

export const solutionFinancialAreas = [
  { title: "Cash management", text: "Review daily collections, withdrawals, handovers and closing balances." },
  { title: "Daily profit and loss", text: "Understand recorded sales revenue, fuel margins and operating expenses." },
  { title: "Payment reconciliation", text: "Compare supported digital payment and POS settlement records." },
  { title: "Accounting management", text: "Organise business transactions, income, expenses, purchases and collections." },
  { title: "Credit management", text: "Monitor customer balances, credit activity and payment collections." },
  { title: "Banking management", text: "Organise bank deposits, payments and financial reconciliation." },
];

export const solutionWorkforceAreas = [
  { title: "Attendance management", text: "Maintain employee attendance through supported mobile, GPS and verification workflows." },
  { title: "Shift and workforce scheduling", text: "Organise employee duties, working schedules and shift responsibilities." },
  { title: "Leave management", text: "Maintain leave, holiday and absence records." },
  { title: "Payroll management", text: "Organise salary calculations, overtime, allowances and deductions." },
  { title: "Employee management", text: "Maintain employee profiles, roles and access permissions." },
  { title: "Workforce reporting", text: "Review attendance summaries and employee-related reports." },
];

export const solutionCustomerAreas = [
  { title: "Credit customers", text: "Maintain customer accounts, credit transactions, collections and outstanding balances." },
  { title: "Fleet management", text: "Organise fleet accounts and vehicle-wise transaction histories." },
  { title: "Lubricant customers", text: "Maintain customer details and lubricant purchase history." },
  { title: "Service reminders", text: "Schedule lubricant and vehicle service reminders from configured records." },
  { title: "Customer communication", text: "Use supported WhatsApp and SMS workflows for bills, reminders and notifications." },
];

export const solutionRequirements = [
  { title: "Better daily control", text: "Organise sales, DSR, shifts and daily operational records." },
  { title: "Financial visibility", text: "Bring cash, banking, expenses, accounting and profit reporting together." },
  { title: "Inventory control", text: "Monitor fuel stock, tank readings, purchases and stock variations." },
  { title: "Workforce coordination", text: "Organise employee attendance, shifts, leave and payroll." },
  { title: "Customer management", text: "Maintain credit accounts, fleet records and customer follow-ups." },
  { title: "Business monitoring", text: "Review reports and monitor configured operations across locations." },
];

export const solutionReasons = [
  { title: "Business-focused", text: "Solutions organised around everyday operational requirements." },
  { title: "Clear workflows", text: "A structured experience for owners, managers and employees." },
  { title: "Connected operations", text: "Bring different business activities together in one platform." },
  { title: "Better decisions", text: "Use organised information and reports to understand performance." },
  { title: "Supported automation", text: "Reduce repetitive work through supported digital workflows." },
  { title: "Flexible management", text: "Explore configurations for different business sizes and operating needs." },
];

export const fuelBrandLogos = [
  { name: "IndianOil", image: "/brands/iocl.png" },
  { name: "BPCL", image: "/brands/bpcl.png" },
  { name: "HPCL", image: "/brands/hpcl.png" },
  { name: "Nayara Energy", image: "/brands/nayara.jpg" },
  { name: "Jio-bp", image: "/brands/jio-bp.webp" },
  { name: "Shell", image: "/brands/shell.png" },
  { name: "Reliance", image: "/brands/reliance.png" },
  { name: "MRPL", image: "/brands/mrpl.jpg" },
];

export const solutionAreas = [
  {
    title: "Financial management",
    text: "Organise cash, banking, expenses, accounting, customer credit, and daily profit-and-loss records.",
  },
  {
    title: "Workforce management",
    text: "Coordinate attendance, shifts, leave, payroll, and employee access through the standalone workforce product or eligible pump plans.",
  },
  {
    title: "Customer management",
    text: "Maintain credit accounts, vehicle and lubricant purchase history, and follow-ups through supported channels.",
  },
  {
    title: "Business monitoring",
    text: "Review operational and financial reports across configured dates, outlets, and business activities.",
  },
];

export const why = [
  { title: "Easy to Use", text: "Simple screens designed for everyday business owners and employees." },
  { title: "All-in-One Management", text: "Reduce switching between multiple systems." },
  { title: "Real-Time Visibility", text: "Understand daily operations from anywhere." },
  { title: "Smart Automation", text: "Reduce repetitive work and manual calculation." },
  { title: "Multi-Branch Ready", text: "Manage one location or multiple business outlets." },
  { title: "Role-Based Access", text: "Give every employee the right permissions." },
  { title: "Reliable Reporting", text: "Make informed decisions using clear business data." },
  { title: "Support When Needed", text: "Get help through the Fintoz support system." },
];

export const helpArticles = [
  { slug: "account-setup", title: "Account setup", category: "Getting Started" },
  { slug: "business-setup", title: "Business setup", category: "Getting Started" },
  { slug: "adding-outlets", title: "Adding outlets and branches", category: "Getting Started" },
  { slug: "first-time-configuration", title: "First-time configuration", category: "Getting Started" },
  { slug: "fuel-sales-billing", title: "Fuel sales and billing", category: "Petrol Pump Management" },
  { slug: "daily-closing", title: "Daily closing", category: "Petrol Pump Management" },
  { slug: "fuel-purchase-entry", title: "Fuel purchase entry", category: "Petrol Pump Management" },
  { slug: "tank-dip", title: "Tank and dip management", category: "Petrol Pump Management" },
  { slug: "stock-variation", title: "Stock variation", category: "Petrol Pump Management" },
  { slug: "credit-customers", title: "Credit customers", category: "Petrol Pump Management" },
  { slug: "capital-pnl", title: "Capital and Profit & Loss", category: "Petrol Pump Management" },
  { slug: "reports", title: "Reports", category: "Petrol Pump Management" },
  { slug: "adding-employees", title: "Adding employees", category: "Attendance & Payroll" },
  { slug: "gps-attendance", title: "GPS attendance", category: "Attendance & Payroll" },
  { slug: "selfie-verification", title: "Selfie verification", category: "Attendance & Payroll" },
  { slug: "geofencing", title: "Geofencing configuration", category: "Attendance & Payroll" },
  { slug: "biometric", title: "Biometric integration", category: "Attendance & Payroll" },
  { slug: "shift-scheduling", title: "Shift scheduling", category: "Attendance & Payroll" },
  { slug: "leave-policies", title: "Leave policies", category: "Attendance & Payroll" },
  { slug: "payroll-processing", title: "Payroll processing", category: "Attendance & Payroll" },
  { slug: "payslips", title: "Payslips", category: "Attendance & Payroll" },
  { slug: "subscription-plans", title: "Subscription plans", category: "Billing & Subscriptions" },
  { slug: "payments", title: "Payments", category: "Billing & Subscriptions" },
  { slug: "upgrades", title: "Upgrades", category: "Billing & Subscriptions" },
  { slug: "invoices", title: "Invoices", category: "Billing & Subscriptions" },
  { slug: "renewals", title: "Renewals", category: "Billing & Subscriptions" },
  { slug: "login-issues", title: "Login issues", category: "Troubleshooting" },
  { slug: "thermal-printer", title: "Thermal printer setup", category: "Troubleshooting" },
  { slug: "attendance-sync", title: "Attendance not syncing", category: "Troubleshooting" },
  { slug: "biometric-connectivity", title: "Biometric device connectivity", category: "Troubleshooting" },
  { slug: "report-downloads", title: "Report downloads", category: "Troubleshooting" },
  { slug: "mobile-app", title: "Mobile app issues", category: "Troubleshooting" },
];
