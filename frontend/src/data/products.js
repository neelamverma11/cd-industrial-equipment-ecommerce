const products = [
    {
        id: 1,
        slug: "tofu-making-machine",
        name: "Tofu Making Machine",
        category: "Food Processing Equipment",
        image: "/images/tofu-machine.jpg",

        shortDescription:
            "Industrial tofu processing and production machine for commercial soy food manufacturing.",

        description:
            "The Tofu Making Machine is designed for efficient commercial tofu production. The machine can be configured according to production capacity, automation level and customer requirements.",

        price: 250000,
        priceLabel: "Starting from",

        models: [
            {
                name: "TM-100",
                capacity: "100 kg/day",
                price: 250000
            },
            {
                name: "TM-250",
                capacity: "250 kg/day",
                price: 420000
            },
            {
                name: "TM-500",
                capacity: "500 kg/day",
                price: 650000
            }
        ],

        specifications: {
            "Production Capacity": "100–500 kg/day",
            "Material": "SS 304 Food Grade",
            "Automation": "Semi Automatic / Automatic",
            "Power": "3–10 HP",
            "Voltage": "230/415 V",
            "Frequency": "50 Hz",
            "Control System": "Digital / PLC",
            "Operation": "Batch / Continuous",
            "Product Contact": "SS 304"
        },

        structure: [
            "Stainless steel processing tank",
            "Soy milk processing system",
            "Heating system",
            "Coagulation section",
            "Tofu pressing section",
            "Control panel",
            "SS 304 product-contact components",
            "Drainage system"
        ],

        working:
            "Soybeans are processed to produce soy milk. The soy milk is heated and coagulated. The coagulated material is transferred to the pressing section where excess water is removed and the tofu block is formed.",

        applications: [
            "Tofu manufacturing plants",
            "Food processing industries",
            "Soy product manufacturing",
            "Plant-based food production"
        ],

        features: [
            "Food-grade stainless steel construction",
            "Easy cleaning",
            "Customizable capacity",
            "Digital temperature control",
            "Industrial-duty construction",
            "Easy operation"
        ]
    },

    {
        id: 2,
        slug: "bod-incubator",
        name: "BOD Incubator",
        category: "Laboratory Equipment",
        image: "/images/bod-incubator.jpg",

        shortDescription:
            "Precision temperature-controlled BOD incubator for laboratory and microbiological applications.",

        description:
            "The BOD Incubator is designed to provide stable temperature conditions for biochemical oxygen demand testing, microbiological studies and other laboratory applications.",

        price: 85000,
        priceLabel: "Starting from",

        models: [
            {
                name: "BOD-100",
                capacity: "100 L",
                price: 85000
            },
            {
                name: "BOD-150",
                capacity: "150 L",
                price: 105000
            },
            {
                name: "BOD-250",
                capacity: "250 L",
                price: 135000
            },
            {
                name: "BOD-500",
                capacity: "500 L",
                price: 195000
            }
        ],

        specifications: {
            "Capacity": "100 / 150 / 250 / 350 / 500 L",
            "Temperature Range": "5°C to 60°C",
            "Temperature Accuracy": "±0.5°C",
            "Controller": "Digital Microprocessor",
            "Inner Chamber": "SS 304",
            "Outer Body": "Powder Coated",
            "Insulation": "PUF",
            "Voltage": "230 V",
            "Frequency": "50 Hz",
            "Shelves": "Adjustable"
        },

        structure: [
            "Double wall construction",
            "PUF insulation",
            "SS 304 inner chamber",
            "Digital temperature controller",
            "Temperature sensor",
            "Cooling system",
            "Heating system",
            "Adjustable shelves",
            "Insulated door"
        ],

        working:
            "The BOD incubator maintains a selected temperature using a controlled heating and refrigeration system. The temperature sensor continuously monitors the chamber temperature and the controller maintains the selected set point.",

        applications: [
            "Water testing laboratories",
            "Pharmaceutical laboratories",
            "Microbiology laboratories",
            "Food testing laboratories",
            "Research laboratories"
        ],

        features: [
            "Precise temperature control",
            "Microprocessor controller",
            "Energy-efficient insulation",
            "Adjustable shelves",
            "SS chamber option",
            "Low-temperature operation"
        ]
    },

    {
        id: 3,
        slug: "curd-making-incubator",
        name: "Curd Making Incubator",
        category: "Dairy Equipment",
        image: "/images/curd-incubator.jpg",

        shortDescription:
            "Temperature-controlled curd and yogurt incubation equipment for dairy and food processing units.",

        description:
            "The Curd Making Incubator provides controlled temperature conditions for consistent curd and yogurt incubation and fermentation.",

        price: 120000,
        priceLabel: "Starting from",

        models: [
            {
                name: "CI-100",
                capacity: "100 L",
                price: 120000
            },
            {
                name: "CI-250",
                capacity: "250 L",
                price: 180000
            },
            {
                name: "CI-500",
                capacity: "500 L",
                price: 280000
            },
            {
                name: "CI-1000",
                capacity: "1000 L",
                price: 450000
            }
        ],

        specifications: {
            "Capacity": "100–1000 L",
            "Temperature Range": "25°C to 60°C",
            "Material": "SS 304",
            "Controller": "Digital Temperature Controller",
            "Insulation": "PUF",
            "Heating": "Electric Heating",
            "Voltage": "230/415 V",
            "Automation": "Semi Automatic / Automatic",
            "Shelves": "Adjustable"
        },

        structure: [
            "SS 304 insulated chamber",
            "Electric heating system",
            "Digital temperature controller",
            "Temperature sensor",
            "Adjustable shelves",
            "Insulated door",
            "Control panel"
        ],

        working:
            "Milk or prepared dairy mixture is placed inside the chamber. The incubator maintains the required temperature for a controlled period to allow bacterial fermentation and curd formation.",

        applications: [
            "Dairy plants",
            "Curd manufacturing",
            "Yogurt production",
            "Food processing units",
            "Research and development"
        ],

        features: [
            "Uniform temperature control",
            "SS 304 construction",
            "Digital temperature controller",
            "Customizable capacity",
            "Easy cleaning",
            "Industrial construction"
        ]
    },

    {
        id: 4,
        slug: "autoclave",
        name: "Autoclave",
        category: "Sterilization Equipment",
        image: "/images/autoclave.jpg",

        shortDescription:
            "Steam sterilization autoclave for laboratory, pharmaceutical, hospital and industrial applications.",

        description:
            "The Autoclave is designed for sterilization using saturated steam under controlled pressure and temperature.",

        price: 95000,
        priceLabel: "Starting from",

        models: [
            {
                name: "AC-50",
                capacity: "50 L",
                price: 95000
            },
            {
                name: "AC-100",
                capacity: "100 L",
                price: 135000
            },
            {
                name: "AC-200",
                capacity: "200 L",
                price: 210000
            },
            {
                name: "AC-500",
                capacity: "500 L",
                price: 420000
            }
        ],

        specifications: {
            "Capacity": "50–500 L",
            "Sterilization Temperature": "121°C / 134°C",
            "Working Pressure": "15–30 PSI",
            "Chamber Material": "SS 304 / SS 316",
            "Controller": "Digital / Microprocessor",
            "Heating": "Electric",
            "Safety": "Pressure Safety Valve",
            "Voltage": "230/415 V",
            "Door": "Single / Double Door"
        },

        structure: [
            "Stainless steel chamber",
            "Heavy-duty door",
            "Pressure gauge",
            "Safety valve",
            "Heating element",
            "Digital controller",
            "Steam release system",
            "Drain system",
            "Pressure control system"
        ],

        working:
            "Water is heated to generate saturated steam. The chamber reaches the selected temperature and pressure. Steam exposure for the required cycle provides sterilization of the loaded material.",

        applications: [
            "Pharmaceutical industries",
            "Hospitals",
            "Laboratories",
            "Food industries",
            "Research institutions"
        ],

        features: [
            "Reliable steam sterilization",
            "Digital control",
            "Safety pressure protection",
            "SS chamber",
            "Multiple capacity options",
            "Customizable configuration"
        ]
    }
];

export default products;