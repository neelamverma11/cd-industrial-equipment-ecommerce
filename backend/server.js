const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

const Enquiry = require("./models/Enquiry");

dotenv.config();

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
    })
);

app.use(express.json());

const PORT = process.env.PORT || 5000;

// ===============================
// MongoDB Connection
// ===============================

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });

// ===============================
// Excel File Setup
// ===============================

const dataFolder = path.join(__dirname, "data");
const excelFilePath = path.join(dataFolder, "enquiries.xlsx");

// Create data folder if it doesn't exist
if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder, { recursive: true });
}

// ===============================
// Create Excel File
// ===============================

function createExcelFile() {
    if (!fs.existsSync(excelFilePath)) {
        const workbook = XLSX.utils.book_new();

        const worksheet = XLSX.utils.json_to_sheet([
            {
                ID: "",
                Name: "",
                City: "",
                "Phone No.": "",
                Email: "",
                Product: "",
                "Capacity / Model": "",
                Message: "",
                Date: "",
                Time: "",
            },
        ]);

        XLSX.utils.book_append_sheet(workbook, worksheet, "Enquiries");

        XLSX.writeFile(workbook, excelFilePath);

        console.log("Excel file created:", excelFilePath);
    }
}

createExcelFile();

// ===============================
// Save Enquiry to Excel
// ===============================

function saveEnquiryToExcel(enquiry) {
    try {
        let workbook;

        // If file exists, read it
        if (fs.existsSync(excelFilePath)) {
            workbook = XLSX.readFile(excelFilePath);
        } else {
            workbook = XLSX.utils.book_new();
        }

        let worksheet;

        // Check if Enquiries sheet exists
        if (workbook.SheetNames.includes("Enquiries")) {
            worksheet = workbook.Sheets["Enquiries"];
        } else {
            worksheet = XLSX.utils.json_to_sheet([]);

            XLSX.utils.book_append_sheet(
                workbook,
                worksheet,
                "Enquiries"
            );
        }

        // Existing Excel data
        let existingData = XLSX.utils.sheet_to_json(worksheet);

        // New enquiry
        const newRow = {
            ID: enquiry._id.toString(),
            Name: enquiry.name || "",
            City: enquiry.city || "",
            "Phone No.": enquiry.phone || "",
            Email: enquiry.email || "",
            Product: enquiry.product || "",
            "Capacity / Model": enquiry.capacity || "",
            Message: enquiry.message || "",
            Date: new Date(enquiry.createdAt || Date.now()).toLocaleDateString(
                "en-IN"
            ),
            Time: new Date(enquiry.createdAt || Date.now()).toLocaleTimeString(
                "en-IN"
            ),
        };

        // Add new row
        existingData.push(newRow);

        // Create new worksheet from all data
        worksheet = XLSX.utils.json_to_sheet(existingData);

        // Replace sheet
        workbook.Sheets["Enquiries"] = worksheet;

        // Save Excel
        XLSX.writeFile(workbook, excelFilePath);

        console.log("Enquiry saved to Excel:");
        console.log(newRow);

        console.log("Excel file location:");
        console.log(excelFilePath);

        return true;
    } catch (error) {
        console.error("Excel save error:", error);
        return false;
    }
}

// ===============================
// Home Route
// ===============================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Machine Ecommerce Backend API is running",
    });
});

// ===============================
// Save Enquiry
// ===============================

app.post("/api/enquiries", async (req, res) => {
    try {
        console.log("Received enquiry:");
        console.log(req.body);

        const {
            name,
            city,
            phone,
            email,
            product,
            capacity,
            message,
        } = req.body;

        // Required fields
        if (!name || !city || !phone || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, city, phone and message are required",
            });
        }

        // Save to MongoDB
        const enquiry = new Enquiry({
            name,
            city,
            phone,
            email: email || "",
            product: product || "",
            capacity: capacity || "",
            message,
        });

        const savedEnquiry = await enquiry.save();

        console.log(
            "Enquiry saved to MongoDB:",
            savedEnquiry._id.toString()
        );

        // Save to Excel
        const excelSaved = saveEnquiryToExcel(savedEnquiry);

        if (!excelSaved) {
            return res.status(500).json({
                success: false,
                message: "Saved to MongoDB but failed to save to Excel",
                mongoId: savedEnquiry._id,
            });
        }

        res.status(201).json({
            success: true,
            message: "Enquiry saved successfully",
            data: savedEnquiry,
            excelFile: excelFilePath,
        });
    } catch (error) {
        console.error("Error saving enquiry:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

// ===============================
// Get All Enquiries
// ===============================

app.get("/api/enquiries", async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({
            createdAt: -1,
        });

        res.json({
            success: true,
            count: enquiries.length,
            data: enquiries,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

// ===============================
// Check Excel Data
// ===============================

app.get("/api/test-excel", (req, res) => {
    try {
        if (!fs.existsSync(excelFilePath)) {
            return res.status(404).json({
                success: false,
                message: "Excel file does not exist",
                path: excelFilePath,
            });
        }

        const workbook = XLSX.readFile(excelFilePath);

        const worksheet = workbook.Sheets["Enquiries"];

        if (!worksheet) {
            return res.status(404).json({
                success: false,
                message: "Enquiries sheet does not exist",
            });
        }

        const data = XLSX.utils.sheet_to_json(worksheet);

        res.json({
            success: true,
            file: excelFilePath,
            sheet: "Enquiries",
            count: data.length,
            data,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

// ===============================
// Download Excel
// ===============================

app.get("/api/enquiries/download", (req, res) => {
    if (!fs.existsSync(excelFilePath)) {
        return res.status(404).json({
            success: false,
            message: "Excel file not found",
        });
    }

    res.download(
        excelFilePath,
        "machine-enquiries.xlsx",
        (error) => {
            if (error) {
                console.error("Download error:", error);
            }
        }
    );
});

// ===============================
// Start Server
// ===============================

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Excel file: ${excelFilePath}`);
});