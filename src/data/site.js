export const productFamilies = [
  {
    slug: "solar-panels",
    title: "Solar panels",
    kicker: "Generation",
    copy: "Panel products for turning sunlight into the DC power a system can use.",
    image: "/assets/images/product-solar-panel.jpg",
    series: ["SYGSP Solar Panel"],
  },
  {
    slug: "solar-inverters",
    title: "Solar inverters",
    kicker: "Conversion",
    copy: "Inverter products for converting stored DC energy into usable AC power.",
    image: "/assets/images/product-solar-inverter.jpg",
    series: ["SYGIP-6KW hybrid inverter", "SYGMAX Solar Inverter 3KW", "SYGEP Dual Voltage Inverter", "SYGMAX Hybrid Solar Inverter", "SYGPLUS solar inverter", "SYGHB solar inverter"],
    products: [
      { title: "SUYEEGO SYGIP-6KW hybrid inverter", copy: "SUYEEGO 6kw IP65 hybrid solar inverter", image: "/assets/images/inverters/inverter-sygip-6kw.jpg", source: "https://www.suyeego.com/product/ip65-hybrid-solar-inverter/" },
      { title: "SYGMAX Solar Inverter 3KW", copy: "MPPT solar inverter for 12V and 24V off-grid systems", image: "/assets/images/inverters/inverter-sygmax-3kw.jpg", source: "https://www.suyeego.com/product/suyeego-mppt-solar-inverter-2200va-12v-3200va-24v-off-grid-inverter/" },
      { title: "SYGEP Dual Voltage Inverter", copy: "12V/24V pure sine wave inverter with built-in MPPT", image: "/assets/images/inverters/inverter-sygep-dual-voltage.jpg", source: "https://www.suyeego.com/product/suyeego-dual-voltage-12-24v-solar-inverter-4-2kw-pure-sine-wave-inverter-with-mppt-solar-charge-controller/" },
      { title: "SYGPLUS solar inverter", copy: "Hybrid pure sine wave inverter series from 1.5kW to 12kW", image: "/assets/images/inverters/inverter-sygplus.jpg", source: "https://www.suyeego.com/product/sygplus-solar-inverter-1-5kw-12kw/" },
      { title: "SYGHB solar inverter", copy: "Solar inverter series with integrated MPPT charge controller", image: "/assets/images/inverters/inverter-syghb.jpg", source: "https://www.suyeego.com/product/syghb-solar-inverter/" },
    ],
  },
  {
    slug: "solar-batteries",
    title: "Solar batteries",
    kicker: "Storage",
    copy: "Battery products for storing collected energy for later use.",
    image: "/assets/images/product-solar-battery.jpg",
    series: ["Solar Power Station", "Rack Mounted Lithium Battery", "Wall Mounted Lithium Battery", "Lithium Battery", "Gel battery"],
  },
  {
    slug: "rv-inverters",
    title: "RV inverters",
    kicker: "RV power",
    copy: "RV-focused inverter products for mobile off-grid power systems.",
    image: "/assets/images/product-rv-inverter.jpg",
    series: ["SYGG-FSC Pure Sine Inverter", "SYGDC DC Converter", "SYGG-HQ Power Inverter", "SYGG-TM Power Inverter", "SYGM-HQ Power Inverter", "SYGC UPS Power Inverter", "SYGG-HQ-Plus Power Inverter"],
  },
  {
    slug: "charge-controllers",
    title: "Charge controllers",
    kicker: "Control",
    copy: "Controller products for managing the relationship between panels and batteries.",
    image: "/assets/images/product-charge-controller.jpg",
    series: ["SC-ZT PWM Solar Charge Controller", "SYGSC MPPT Solar Controller", "SC-MPPT-HQ MPPT Solar Charge Controller", "500V MPPT Solar Controller"],
  },
  {
    slug: "solar-systems",
    title: "Solar systems",
    kicker: "System scope",
    copy: "A system-level starting point for off-grid, on-grid, RV and solar-pump discussions.",
    image: "/assets/images/product-solar-system.jpg",
    series: ["Off-grid solar system", "On-grid solar system", "RV solar system", "Solar pump system"],
  },
];

export const solutions = [
  { number: "01", slug: "off-grid-solar-system", title: "Off-grid solar system", copy: "A system path for applications that need solar generation, storage and controlled power use.", image: "/assets/images/solar-solution-01.jpg", questions: ["What loads need to run?", "How much storage is required?", "Which product information is already confirmed?"] },
  { number: "02", slug: "on-grid-solar-system", title: "On-grid solar system", copy: "A structured place to discuss grid-connected solar requirements and product scope.", image: "/assets/images/solar-solution-02.jpg", questions: ["What is the site and application context?", "Which system boundary is in scope?", "What documentation is available?"] },
  { number: "03", slug: "rv-solar-system", title: "RV solar system", copy: "A practical path from mobile roof generation to stored off-grid power.", image: "/assets/images/rv-installation.jpg", questions: ["What is the usable roof area?", "Which loads are essential while travelling?", "What battery and controller information is confirmed?"] },
  { number: "04", slug: "solar-pump-system", title: "Solar pump system", copy: "A solution category for solar-powered pumping applications and project briefs.", image: "/assets/images/solar-solution-01.jpg", questions: ["What pumping application is being planned?", "What site information is available?", "Which equipment details still need confirmation?"] },
];

export const guides = [
  { slug: "compare-a-solar-system", category: "Planning", title: "How to compare a solar system before you buy", copy: "Start with the loads, the storage need and the space available.", answer: "A useful comparison begins with the application and required loads, then checks generation, storage, control and conversion as one system." },
  { slug: "what-belongs-in-an-off-grid-system", category: "RV solar", title: "What belongs in an off-grid power system?", copy: "Understand how generation, control, storage and conversion fit together.", answer: "An off-grid power system is built from generation, control, storage and conversion elements selected around the application." },
  { slug: "questions-before-solar-installation", category: "Installation", title: "Questions to answer before a system is installed", copy: "Use a clear checklist before specifications are finalised.", answer: "Before installation, confirm the application, available space, expected loads, system boundary and the product facts that are still missing." },
];

export const cases = [
  { slug: "customer-installation-stories", title: "Customer installation stories", copy: "A growing place for verified photographs, system context and customer feedback.", image: "/assets/images/rv-installation.jpg" },
  { slug: "project-evidence", title: "Project evidence", copy: "Each case will separate supplied facts from editorial explanation.", image: "/assets/images/solar-solution-02.jpg" },
];
