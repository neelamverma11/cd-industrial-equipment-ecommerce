const products = [

    // ------------------------------------------------
    // AUTOCLAVE
    // ------------------------------------------------

    {
        id: "autoclave",
        category: "Autoclaves",
        slug: "autoclave",

        title: "Vertical Laboratory Autoclave",

        shortDescription:
            "High quality steam sterilizer for laboratories, hospitals and pharmaceutical applications.",

        image:
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",

        rating: 4.8,

        price: "₹85,000",

        capacities: [
            {
                name: "25 Litre",
                price: "₹65,000",
            },
            {
                name: "50 Litre",
                price: "₹85,000",
            },
            {
                name: "100 Litre",
                price: "₹1,25,000",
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


    // ------------------------------------------------
    // BOD INCUBATOR
    // ------------------------------------------------

    {
        id: "bod-incubator",
        category: "BOD Incubators",
        slug: "bod-incubator",

        title: "BOD Incubator",

        shortDescription:
            "Precision temperature-controlled incubator for BOD testing, microbiology and laboratory applications.",

        image:
            "https://images.unsplash.com/photo-1581093458791-9d42e3c5f3b1?auto=format&fit=crop&w=900&q=80",

        rating: 4.7,

        price: "₹72,000",

        capacities: [
            {
                name: "90 Litre",
                price: "₹72,000",
            },
            {
                name: "150 Litre",
                price: "₹95,000",
            },
            {
                name: "250 Litre",
                price: "₹1,35,000",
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


    // ------------------------------------------------
    // TOFU MACHINE
    // ------------------------------------------------

    {
        id: "tofu-machine",
        category: "Food Processing Machines",
        slug: "tofu-machine",

        title: "Automatic Tofu Making Machine",

        shortDescription:
            "Commercial tofu processing machine for efficient soy milk and tofu production.",

        image:
            "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",

        rating: 4.9,

        price: "₹1,45,000",

        capacities: [
            {
                name: "20 Kg / Batch",
                price: "₹1,45,000",
            },
            {
                name: "50 Kg / Batch",
                price: "₹2,10,000",
            },
            {
                name: "100 Kg / Batch",
                price: "₹3,50,000",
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


    // ------------------------------------------------
    // CURD INCUBATOR
    // ------------------------------------------------

    {
        id: "curd-incubator",
        category: "Curd Making Incubators",
        slug: "curd-incubator",

        title: "Commercial Curd Making Incubator",

        shortDescription:
            "Temperature-controlled curd incubation chamber for dairy shops, food businesses and laboratories.",

        image:
            "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=80",

        rating: 4.8,

        price: "₹58,000",

        capacities: [
            {
                name: "50 Litre",
                price: "₹58,000",
            },
            {
                name: "100 Litre",
                price: "₹78,000",
            },
            {
                name: "200 Litre",
                price: "₹1,15,000",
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