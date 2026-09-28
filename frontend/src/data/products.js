const products = [
    {
        id: "autoclave",
        category: "Autoclaves",
        slug: "autoclave",

        title: "Vertical Laboratory Autoclave",

        shortDescription:
            "High quality steam sterilizer for laboratories, hospitals and pharmaceutical applications.",

        image: "/images/autoclave/autoclave-machine.png",
        gallery: [
            { src: "/images/autoclave/autoclave-machine.png", alt: "Vertical laboratory autoclave" },
            { src: "/images/autoclave/pressure-gauge.jpeg", alt: "Autoclave pressure gauge" },
            { src: "/images/autoclave/safety-valve.png", alt: "Autoclave safety valve" },
            { src: "/images/autoclave/control-panel.png", alt: "Autoclave control panel" },
            { src: "/images/autoclave/heating-element.png", alt: "Autoclave heating element" },
            { src: "/images/autoclave/sterilization-chamber.png", alt: "Sterilization chamber" },
            { src: "/images/autoclave/lid-cover.png", alt: "Autoclave lid and cover" },
        ],

        // rating: 4.8,

        capacities: [
            {
                name: "35 Litre",
                price: "₹65,000",
                specifications: [
                    ["Estimated chamber internal size (diameter × depth)", "Approx. Ø350 × 365 mm (about 35 L geometric volume)"],
                    ["Estimated overall size (W × D × H)", "Approx. 550 × 550 × 900 mm"],
                ],
            },
            {
                name: "100 Litre",
                price: "₹85,000",
                specifications: [
                    ["Estimated chamber internal size (diameter × depth)", "Approx. Ø500 × 510 mm (about 100 L geometric volume)"],
                    ["Estimated overall size (W × D × H)", "Approx. 700 × 700 × 1,100 mm"],
                ],
            },
            {
                name: "150 Litre",
                price: "₹1,25,000",
                specifications: [
                    ["Estimated chamber internal size (diameter × depth)", "Approx. Ø550 × 630 mm (about 150 L geometric volume)"],
                    ["Estimated overall size (W × D × H)", "Approx. 800 × 800 × 1,250 mm"],
                ],
            },
        ],

        specifications: [
            ["Chamber", "Stainless Steel 304"],
            ["Temperature", "121°C to 134°C"],
            ["Pressure", "15 PSI / 30 PSI"],
            ["Power Supply", "230V AC"],
            ["Control", "Digital PID Controller"],
            ["Application", "Laboratory / Pharma / Hospital"],
        ],

        components: [
            "SS Chamber",
            "Pressure Gauge",
            "Safety Valve",
            "Digital Controller",
            "Heating Element",
        ],

        details:
            "Designed for reliable steam sterilization of laboratory glassware, instruments and heat-resistant materials.",
    },

    {
        id: "bod-incubator",
        category: "BOD Incubators",
        slug: "bod-incubator",

        title: "BOD Incubator",

        shortDescription:
            "Precision temperature-controlled incubator for BOD testing, microbiology and laboratory applications.",

        image: "/images/bod-incubator/bod-incubator-machine.png",
        gallery: [
            { src: "/images/bod-incubator/bod-incubator-machine.png", alt: "BOD Incubator" },
            { src: "/images/bod-incubator/chamber.png", alt: "BOD incubator chamber" },
            { src: "/images/bod-incubator/insulated-door.png", alt: "BOD incubator insulated door" },
            { src: "/images/bod-incubator/glass-viewing-window.png", alt: "BOD incubator glass viewing window" },
            { src: "/images/bod-incubator/shelves-racks.png", alt: "BOD incubator shelves and racks" },
            { src: "/images/bod-incubator/temperature-controller.png", alt: "BOD incubator temperature controller" },
            { src: "/images/bod-incubator/temperature-sensor.png", alt: "BOD incubator temperature sensor" },
            { src: "/images/bod-incubator/heating-element.png", alt: "BOD incubator heating element" },
            { src: "/images/bod-incubator/control-panel.png", alt: "BOD incubator control panel" },
        ],

        // rating: 4.7,

        capacities: [
            {
                name: "100 Litre",
                price: "₹72,000",
                specifications: [
                    ["Estimated usable inner chamber (W × D × H)", "Approx. 450 × 450 × 500 mm (about 101 L geometric volume)"],
                    ["Estimated overall cabinet size (W × D × H)", "Approx. 650 × 650 × 800 mm"],
                ],
            },
            {
                name: "150 Litre",
                price: "₹95,000",
                specifications: [
                    ["Estimated usable inner chamber (W × D × H)", "Approx. 500 × 500 × 600 mm (about 150 L geometric volume)"],
                    ["Estimated overall cabinet size (W × D × H)", "Approx. 700 × 700 × 900 mm"],
                ],
            },
            {
                name: "250 Litre",
                price: "₹1,35,000",
                specifications: [
                    ["Estimated usable inner chamber (W × D × H)", "Approx. 600 × 600 × 700 mm (about 252 L geometric volume)"],
                    ["Estimated overall cabinet size (W × D × H)", "Approx. 800 × 800 × 1,000 mm"],
                ],
            },
        ],

        specifications: [
            ["Temperature Range", "5°C to 60°C"],
            ["Controller", "Digital PID"],
            ["Inner Chamber", "SS 304"],
            ["Insulation", "PUF"],
            ["Power", "230V AC"],
            ["Application", "BOD / Microbiology"],
        ],

        components: [
            "Digital Controller",
            "SS Chamber",
            "Cooling System",
            "Shelves",
            "Door Gasket",
        ],

        details:
            "Provides stable low-temperature incubation for BOD analysis and other controlled laboratory tests.",
    },

    {
        id: "tofu-machine",
        category: "Food Processing Machines",
        slug: "tofu-machine",

        title: "Automatic Tofu Making Machine",

        shortDescription:
            "Commercial tofu processing machine for efficient soy milk and tofu production.",

        image: "/images/tofu-machine/tofu-machine-line.jpg",
        gallery: [
            { src: "/images/tofu-machine/tofu-machine-line.jpg", alt: "Tofu processing machine line" },
            { src: "/images/tofu-machine/feed-hopper.png", alt: "Soybean feed hopper" },
            { src: "/images/tofu-machine/grinder.png", alt: "Soybean grinder" },
            { src: "/images/tofu-machine/cooking-tank.png", alt: "Tofu cooking tank" },
            { src: "/images/tofu-machine/storage-tank.png", alt: "Soy milk storage tank" },
            { src: "/images/tofu-machine/steam-boiler.png", alt: "Steam boiler" },
            { src: "/images/tofu-machine/hydraulic-press.png", alt: "Tofu hydraulic press" },
            { src: "/images/tofu-machine/tofu-mold.png", alt: "Tofu mould and cutting table" },
            { src: "/images/tofu-machine/control-panel.png", alt: "Tofu machine control panel" },
            { src: "/images/tofu-machine/air-compressor.png", alt: "Air compressor" },
            { src: "/images/tofu-machine/valve-piping.png", alt: "Tofu line valves and piping" },
        ],

        // rating: 4.9,

        capacities: [
            {
                name: "25 Kg / Batch",
                price: "₹1,45,000",
                specifications: [["Estimated processing line footprint (L × W × H)", "Approx. 4,000 × 1,600 × 2,400 mm"]],
            },
            {
                name: "50 Kg / Batch",
                price: "₹2,10,000",
                specifications: [["Estimated processing line footprint (L × W × H)", "Approx. 5,500 × 2,000 × 2,600 mm"]],
            },
            {
                name: "100 Kg / Batch",
                price: "₹3,50,000",
                specifications: [["Estimated processing line footprint (L × W × H)", "Approx. 7,500 × 2,400 × 3,000 mm"]],
            },
        ],

        specifications: [
            ["Capacity", "20–100 Kg / Batch"],
            ["Material", "Food Grade SS 304"],
            ["Operation", "Semi / Automatic"],
            ["Motor", "Industrial Grade"],
            ["Power", "As per model"],
            ["Application", "Tofu / Soy Food Production"],
        ],

        components: [
            "Soy Milk Unit",
            "Grinding Unit",
            "Heating Tank",
            "Filter",
            "Tofu Press",
        ],

        details:
            "A modular tofu processing solution suitable for small businesses, food startups and commercial production.",
    },

    {
        id: "curd-incubator",
        category: "Curd Making Incubators",
        slug: "curd-incubator",

        title: "Commercial Curd Making Incubator",

        shortDescription:
            "Temperature-controlled curd incubation chamber for dairy shops, food businesses and laboratories.",

        image: "/images/curd-incubator/curd-incubator-machine.png",
        gallery: [
            { src: "/images/curd-incubator/curd-incubator-machine.png", alt: "Curd making incubator" },
            { src: "/images/curd-incubator/chamber.png", alt: "Incubator chamber" },
            { src: "/images/curd-incubator/insulated-door.png", alt: "Insulated door" },
            { src: "/images/curd-incubator/glass-viewing-window.png", alt: "Glass viewing window" },
            { src: "/images/curd-incubator/shelves-racks.png", alt: "Incubator shelves and racks" },
            { src: "/images/curd-incubator/temperature-controller.png", alt: "Temperature controller" },
            { src: "/images/curd-incubator/temperature-sensor.png", alt: "Temperature sensor" },
            { src: "/images/curd-incubator/heating-element.png", alt: "Heating element" },
            { src: "/images/curd-incubator/control-panel.png", alt: "Incubator control panel" },
        ],

        // rating: 4.8,

        capacities: [
            {
                name: "100 Litre",
                price: "₹58,000",
                specifications: [
                    ["Estimated usable inner chamber (W × D × H)", "Approx. 500 × 500 × 400 mm (about 100 L geometric volume)"],
                    ["Estimated overall cabinet size (W × D × H)", "Approx. 700 × 700 × 650 mm"],
                ],
            },
            {
                name: "200 Litre",
                price: "₹78,000",
                specifications: [
                    ["Estimated usable inner chamber (W × D × H)", "Approx. 600 × 600 × 560 mm (about 202 L geometric volume)"],
                    ["Estimated overall cabinet size (W × D × H)", "Approx. 800 × 800 × 810 mm"],
                ],
            },
            {
                name: "300 Litre",
                price: "₹1,15,000",
                specifications: [
                    ["Estimated usable inner chamber (W × D × H)", "Approx. 700 × 700 × 620 mm (about 304 L geometric volume)"],
                    ["Estimated overall cabinet size (W × D × H)", "Approx. 900 × 900 × 870 mm"],
                ],
            },
        ],

        specifications: [
            ["Temperature", "30°C to 50°C"],
            ["Body", "Powder Coated / SS Option"],
            ["Controller", "Digital Temperature Controller"],
            ["Insulation", "PUF"],
            ["Supply", "230V AC"],
            ["Application", "Dairy / Food Industry"],
        ],

        components: [
            "Insulated Chamber",
            "Digital Controller",
            "Heating System",
            "Trays",
            "Door",
        ],

        details:
            "Built to maintain consistent incubation temperature for uniform curd setting and repeatable production.",
    },

];

export default products;
