export const productFamilies = [
  {
    slug: "solar-panels",
    title: "Solar panels",
    kicker: "Generation",
    copy: "Panel products for turning sunlight into the DC power a system can use.",
    image: "/assets/images/product-solar-panel.jpg",
    series: ["SYGSP Solar Panel"],
    products: [
      { slug: "sygsp-solar-panel", title: "SYGSP Solar Panel", copy: "Mono shingled solar panel with 100W to 550W power options for solar power systems.", image: "/assets/images/catalog/panel-sygsp.avif", features: ["Mono shingled cell technology", "Low hot-spot and shading loss risk", "IP68 junction box", "25-year warranty reference"], specs: [["Power range", "100W - 550W"], ["Cell size", "210mm x 210mm"], ["Panel dimensions", "2150 x 1120 x 35mm"], ["Cell layout", "210 x 30"]] },
    ],
  },
  {
    slug: "solar-inverters",
    title: "Solar inverters",
    kicker: "Conversion",
    copy: "Inverter products for converting stored DC energy into usable AC power.",
    image: "/assets/images/product-solar-inverter.jpg",
    series: ["SYGIP-6KW hybrid inverter", "SYGMAX Solar Inverter 3KW", "SYGEP Dual Voltage Inverter", "SYGMAX Hybrid Solar Inverter", "SYGPLUS solar inverter", "SYGHB solar inverter"],
    products: [
      { slug: "sygip-6kw", title: "SYGIP-6KW Hybrid Inverter", copy: "6kW IP65 hybrid solar inverter with dual MPPT input.", image: "/assets/images/inverters/inverter-sygip-6kw.jpg", features: ["6,000W rated power", "48Vdc battery voltage", "Dual MPPT trackers", "IP65 protection"], specs: [["Rated power", "6,000W"], ["Battery voltage", "48Vdc"], ["Max. PV input current", "22A + 22A"], ["Max. efficiency", "97.5%"]] },
      { slug: "sygmax-3kw", title: "SYGMAX Solar Inverter 3KW", copy: "Pure sine wave MPPT inverter for 12V and 24V off-grid systems.", image: "/assets/images/inverters/inverter-sygmax-3kw.jpg", features: ["Pure sine wave output", "55-450Vdc MPPT range", "Built-in 80A MPPT charger", "Lithium battery BMS communication"], specs: [["Rated power", "1,800W / 3,000W"], ["Battery voltage", "12Vdc / 24Vdc"], ["Max. PV open-circuit voltage", "450Vdc"], ["Max. efficiency", "98%"]] },
      { slug: "sygep-dual-voltage", title: "SYGEP Dual Voltage Inverter", copy: "12V/24V pure sine wave inverter with built-in MPPT charger.", image: "/assets/images/inverters/inverter-sygep-dual-voltage.jpg", features: ["12Vdc and 24Vdc battery input", "Pure sine wave output", "55-500Vdc MPPT range", "Mains and generator compatible"], specs: [["Rated output power", "2,300W / 4,200W"], ["Battery voltage", "12Vdc / 24Vdc"], ["Max. PV open-circuit voltage", "500Vdc"], ["Peak efficiency", "98%"]] },
      { slug: "sygplus", title: "SYGPLUS Solar Inverter", copy: "Hybrid pure sine wave inverter series from 1.5kW to 12kW.", image: "/assets/images/inverters/inverter-sygplus.jpg", features: ["1.5kW to 12kW range", "Pure sine wave output", "Up to 100A solar charging", "Optional WiFi and lithium battery communication"], specs: [["Power range", "1.5kW - 12kW"], ["Max. DC voltage", "17-450Vdc"], ["Max. solar charging current", "100A / 160A"], ["Output waveform", "Pure sine wave"]] },
      { slug: "syghb", title: "SYGHB Solar Inverter", copy: "Solar inverter series with integrated MPPT charge controller.", image: "/assets/images/inverters/inverter-syghb.jpg", features: ["1.2kW to 10kW range", "Integrated MPPT charge controller", "WiFi remote monitoring", "Lithium and lead-acid battery support"], specs: [["Power range", "1.2kW - 10kW"], ["PV input voltage", "Up to 450Vdc"], ["Charge controller", "Integrated MPPT"], ["Monitoring", "WiFi remote monitoring"]] },
    ],
  },
  {
    slug: "solar-batteries",
    title: "Solar batteries",
    kicker: "Storage",
    copy: "Battery products for storing collected energy for later use.",
    image: "/assets/images/product-solar-battery.jpg",
    series: ["Solar Power Station", "Rack Mounted Lithium Battery", "Wall Mounted Lithium Battery", "Lithium Battery", "Gel battery"],
    products: [
      { slug: "solar-power-station", title: "Solar Power Station", copy: "Portable 500W/1000W/2000W power station with 1kWh/2kWh/4kWh capacity options.", image: "/assets/images/batteries/battery-solar-power-station.jpg", features: ["Pure sine wave inverter", "1kWh / 2kWh / 4kWh capacity options", "LiFePO4 battery", "Portable design"], specs: [["Rated power", "500W / 1,000W / 2,000W"], ["Capacity", "1kWh / 2kWh / 4kWh"], ["PV max", "500W / 1,000W / 1,200W"], ["Max. efficiency", "90%"]] },
      { slug: "rack-mounted-lithium", title: "Rack Mounted Lithium Battery", copy: "LiFePO4 rack battery with Grade A cells and long-cycle storage capability.", image: "/assets/images/batteries/battery-rack-mounted.jpg", features: ["LiFePO4 battery chemistry", "Serial and parallel options", "Intelligent BMS", "RS485 / CAN / RS232 communication"], specs: [["Voltage per unit", "25.6V"], ["Capacity", "200Ah"], ["Max. discharge current", "100A"], ["Max. charging current", "100A"]] },
      { slug: "wall-mounted-lithium", title: "Wall Mounted Lithium Battery", copy: "Wall-mounted LiFePO4 battery with intelligent BMS and multiple communication options.", image: "/assets/images/batteries/battery-wall-mounted.jpg", features: ["LiFePO4 battery chemistry", "Serial and parallel options", "Maintenance-free design", "Wall-mounted format"], specs: [["Voltage per unit", "51.2V"], ["Capacity", "200Ah"], ["Max. discharge current", "150A"], ["Max. charging current", "100A"]] },
      { slug: "gel-battery", title: "Gel Battery", copy: "Sealed lead-acid GEL deep-cycle battery for solar system applications.", image: "/assets/images/batteries/battery-gel.jpg", features: ["High corrosion resistance", "Deep-cycle discharge capability", "Excellent charge acceptance", "Sealed lead-acid GEL design"], specs: [["Nominal voltage", "12V"], ["Nominal capacity", "100Ah"], ["Design life", "10 years"], ["Max. discharge current", "100A"]] },
      { slug: "lithium-51v", title: "Lithium Battery 51.2V", copy: "51.2V 200Ah LiFePO4 battery for off-grid solar system applications.", image: "/assets/images/batteries/battery-lithium-51v.jpg", features: ["LiFePO4 battery chemistry", "6000+ cycle reference", "Intelligent BMS", "Serial and parallel options"], specs: [["Voltage per unit", "51.2V"], ["Capacity", "200Ah"], ["Max. discharge current", "150A"], ["Max. charging current", "100A"]] },
    ],
  },
  {
    slug: "rv-inverters",
    title: "RV inverters",
    kicker: "RV power",
    copy: "RV-focused inverter products for mobile off-grid power systems.",
    image: "/assets/images/product-rv-inverter.jpg",
    series: ["SYGG-FSC Pure Sine Inverter", "SYGDC DC Converter", "SYGG-HQ Power Inverter", "SYGG-TM Power Inverter", "SYGM-HQ Power Inverter", "SYGC UPS Power Inverter", "SYGG-HQ-Plus Power Inverter"],
    products: [
      { slug: "sygg-fsc-pure-sine", title: "SYGG-FSC Pure Sine Inverter", copy: "500W to 3kW pure sine wave DC-to-AC inverter for mobile and off-grid power.", image: "/assets/images/rv-inverters/rv-fsc-pure-sine.jpg", features: ["Fully isolated design", "Pure sine wave output", "Aluminium alloy heat-dissipation casing", "Optional remote control"], specs: [["Power range", "500W - 3,000W"], ["Input voltage", "12Vdc / 24Vdc"], ["Max. efficiency", "90%"], ["Warranty", "2 years"]] },
      { slug: "sygg-hq-pure-sine", title: "SYGG-HQ Power Inverter", copy: "2kW to 3kW pure sine wave inverter for 12V/24V battery systems.", image: "/assets/images/rv-inverters/rv-sygg-hq.jpg", features: ["Fully isolated design", "Pure sine wave output", "12V/24V battery input", "Optional remote control"], specs: [["Power range", "2,000W - 3,000W"], ["Input voltage", "12Vdc / 24Vdc"], ["Output options", "110V / 220V"], ["Max. efficiency", "90%"]] },
      { slug: "sygg-tm-1100w", title: "SYGG-TM Power Inverter 1100W", copy: "500W/600W/1100W pure sine wave DC-to-AC car and mobile inverter.", image: "/assets/images/rv-inverters/rv-sygg-tm-1100w.jpg", features: ["Pure sine wave output", "Smart IC controller", "Overload and short-circuit protection", "Optional remote controller"], specs: [["Power range", "500W - 1,100W"], ["Input voltage", "12Vdc / 24Vdc"], ["Max. efficiency", "90%"], ["Warranty", "1 year"]] },
      { slug: "sygm-hq-modified-sine", title: "SYGM-HQ Power Inverter", copy: "800W to 2kW modified sine wave inverter for mobile power applications.", image: "/assets/images/rv-inverters/rv-sygm-hq.jpg", features: ["Modified sine wave output", "Smart IC controller", "Overload and short-circuit protection", "Optional remote controller"], specs: [["Power range", "800W - 2,000W"], ["Input voltage", "12Vdc / 24Vdc / 48Vdc"], ["Max. efficiency", "90%"], ["Warranty", "1 year"]] },
      { slug: "sygc-ups", title: "SYGC UPS Power Inverter", copy: "500W to 2kW pure sine wave inverter with battery charger and UPS function.", image: "/assets/images/rv-inverters/rv-sygc-ups.jpg", features: ["Pure sine wave output", "Integrated battery charger", "UPS function", "Soft start and low interference"], specs: [["Power range", "500W - 2,000W"], ["Input voltage", "12Vdc / 24Vdc / 48Vdc"], ["Peak power", "1,000W - 4,000W"], ["Max. efficiency", "90%"]] },
      { slug: "sygg-tm-3000w", title: "SYGG-TM Power Inverter 3000W", copy: "1kW to 3kW pure sine wave off-grid inverter for 12V/24V/48V systems.", image: "/assets/images/rv-inverters/rv-sygg-tm-3000w.jpg", features: ["Pure sine wave output", "12V/24V/48V options", "Smart IC controller", "Optional remote controller"], specs: [["Rated power", "3,000W"], ["Peak power", "6,000W"], ["Input voltage", "12Vdc / 24Vdc / 48Vdc"], ["Max. efficiency", "90%"]] },
      { slug: "sygg-hq-plus", title: "SYGG-HQ-Plus Power Inverter", copy: "1kW to 5kW high-frequency pure sine wave off-grid inverter.", image: "/assets/images/rv-inverters/rv-sygg-hq-plus.jpg", features: ["Fully isolated design", "Pure sine wave output", "12V/24V/48V options", "Optional LCD display and remote control"], specs: [["Power range", "1,000W - 5,000W"], ["Peak power", "Up to 6,000W"], ["Output options", "110V / 220V"], ["Max. efficiency", "90%"]] },
    ],
  },
  {
    slug: "charge-controllers",
    title: "Charge controllers",
    kicker: "Control",
    copy: "Controller products for managing the relationship between panels and batteries.",
    image: "/assets/images/product-charge-controller.jpg",
    series: ["PWM Solar Charge Controller", "SYGSC MPPT Solar Controller", "MPPT solar charge controller", "500V MPPT solar controller"],
    products: [
      { slug: "pwm-sc-zt", title: "PWM Solar Charge Controller", copy: "12V/24V PWM controller with automatic battery identification and 10A to 60A options.", image: "/assets/images/charge-controllers/controller-pwm-sc-zt.png", features: ["12V/24V automatic identification", "Lead-acid, gel and lithium battery support", "100V maximum PV input", "10A to 60A charging options"], specs: [["System voltage", "12V / 24V Auto"], ["Max. PV voltage", "100V"], ["Charging current", "10A - 60A"], ["Control mode", "PWM"]] },
      { slug: "sygsc-mppt", title: "SYGSC MPPT Solar Controller", copy: "High-voltage MPPT solar system controller with 120A charging capacity.", image: "/assets/images/charge-controllers/controller-sygsc-mppt.jpg", features: ["24V to 192V battery options", "60A / 120A charging options", "60V to 480Vdc PV range", "Lead-acid, lithium and LiFePO4 support"], specs: [["Maximum charging current", "120A"], ["Battery voltage", "24V / 48V / 96V / 120V / 192V"], ["Max. PV open-circuit voltage", "480Vdc"], ["Max. PV power", "6,000W"]] },
      { slug: "sc-mppt-hq", title: "SC-MPPT-HQ Solar Charge Controller", copy: "12V/24V/48V MPPT controller with 60A charging current and fast tracking.", image: "/assets/images/charge-controllers/controller-sc-mppt-hq.jpg", features: ["12V/24V/36V/48V automatic identification", "Maximum power point tracking", "98% MPPT tracking efficiency", "Lead-acid, gel and lithium support"], specs: [["System voltage", "12V / 24V / 36V / 48V Auto"], ["Max. PV voltage", "180V (25°C)"], ["Charging current", "60A"], ["MPPT tracking efficiency", ">98%"]] },
      { slug: "500v-120a-mppt", title: "500V MPPT Solar Controller", copy: "High-voltage 48V MPPT controller with 120A charging and 6kW PV support.", image: "/assets/images/charge-controllers/controller-500v-120a.jpg", features: ["48V battery system", "60V to 450Vdc MPPT range", "Built-in anti-dust kit", "Optional WiFi and BMS communication"], specs: [["Maximum charging current", "120A"], ["Battery voltage", "48Vdc"], ["Max. PV voltage", "500Vdc"], ["Max. PV power", "6,000W"]] },
      { slug: "mppt-60a", title: "MPPT Solar Charge Controller 60A", copy: "12V/24V/48V MPPT controller with 40A to 60A options and 160V PV input.", image: "/assets/images/charge-controllers/controller-mppt-60a.jpg", features: ["12V/24V/48V automatic identification", "40A / 50A / 60A options", "160V maximum PV input", "98% MPPT tracking efficiency"], specs: [["System voltage", "12V / 24V / 36V / 48V Auto"], ["Max. PV voltage", "160V"], ["Charging current", "40A - 60A"], ["MPPT tracking efficiency", ">98%"]] },
    ],
  },
  {
    slug: "solar-systems",
    title: "Solar systems",
    kicker: "System scope",
    copy: "A system-level starting point for off-grid, on-grid, RV and solar-pump discussions.",
    image: "/assets/images/product-solar-system.jpg",
    series: ["Off-grid solar system", "On-grid solar system", "RV solar system", "Solar pump system"],
    products: [
      { slug: "solar-system-kit", title: "Solar System", copy: "Customizable home and balcony solar kit from 5kW to 70kW with generation, storage and monitoring.", image: "/assets/images/catalog/system-solar-kit.jpg", features: ["450W mono solar panel array", "5kW hybrid inverter with built-in MPPT", "48V/100Ah lithium battery storage", "WiFi monitoring and mounting options"], specs: [["System range", "5kW - 70kW"], ["Reference PV array", "450W mono panels"], ["Reference inverter", "5kW hybrid inverter"], ["Reference battery", "48V / 100Ah lithium"]] },
    ],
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
