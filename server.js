// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Enable CORS
app.use(cors());

// ✅ Full Dummy Hospitals Data (25 hospitals)
const hospitals = [
  {
      "id": 1,
      "name": "Apollo Hospitals",
      "address": "Unit 15, Bhubaneswar, Odisha",
      "contact": "+91-674-1234567",
      "specialties": "Cardiology, Neurology"
    },
    {
      "id": 2,
      "name": "Kalinga Institute of Medical Sciences",
      "address": "KIIT Campus, Patia, Bhubaneswar, Odisha",
      "contact": "+91-674-9876543",
      "specialties": "General Medicine, Pediatrics"
    },
    {
      "id": 3,
      "name": "SUM Ultimate Medicare",
      "address": "Dumduma, Bhubaneswar, Odisha",
      "contact": "+91-674-2233445",
      "specialties": "Oncology, Orthopedics"
    },
    {
      "id": 4,
      "name": "SCB Medical College & Hospital",
      "address": "Cuttack, Odisha",
      "contact": "+91-671-2445678",
      "specialties": "Multi-specialty"
    },
    {
      "id": 5,
      "name": "Capital Hospital",
      "address": "Unit 6, Bhubaneswar, Odisha",
      "contact": "+91-674-2244668",
      "specialties": "Emergency, Surgery"
    },
    {
      "id": 6,
      "name": "Hi-Tech Medical College & Hospital",
      "address": "Pandra, Bhubaneswar, Odisha",
      "contact": "+91-674-2557890",
      "specialties": "General Medicine, Surgery"
    },
    {
      "id": 7,
      "name": "Sun Hospital",
      "address": "Cuttack Road, Bhubaneswar, Odisha",
      "contact": "+91-674-2627282",
      "specialties": "Orthopedics, Gynecology"
    },
    {
      "id": 8,
      "name": "AMRI Hospitals",
      "address": "Khandagiri, Bhubaneswar, Odisha",
      "contact": "+91-674-2424242",
      "specialties": "Cardiology, Nephrology"
    },
    {
      "id": 9,
      "name": "Aditya Care Hospital",
      "address": "Kalinga Nagar, Bhubaneswar, Odisha",
      "contact": "+91-674-2757575",
      "specialties": "ENT, Pediatrics"
    },
    {
      "id": 10,
      "name": "Utkal Hospital",
      "address": "Sahid Nagar, Bhubaneswar, Odisha",
      "contact": "+91-674-2233221",
      "specialties": "General Surgery, Internal Medicine"
    },
    {
      "id": 11,
      "name": "Kar Clinic & Hospital",
      "address": "Unit 4, Bhubaneswar, Odisha",
      "contact": "+91-674-2211447",
      "specialties": "Gynecology, Pediatrics"
    },
    {
      "id": 12,
      "name": "Pradyumna Bal Memorial Hospital",
      "address": "KIIT Campus, Bhubaneswar, Odisha",
      "contact": "+91-674-2742742",
      "specialties": "Multi-specialty"
    },
    {
      "id": 13,
      "name": "Trinity Hospital",
      "address": "Patia, Bhubaneswar, Odisha",
      "contact": "+91-674-2444222",
      "specialties": "Orthopedics, General Surgery"
    },
    {
      "id": 14,
      "name": "Madhumayee Hospital",
      "address": "Baramunda, Bhubaneswar, Odisha",
      "contact": "+91-674-2288776",
      "specialties": "General Medicine"
    },
    {
      "id": 15,
      "name": "Shree Hospital",
      "address": "Chandrasekharpur, Bhubaneswar, Odisha",
      "contact": "+91-674-2422001",
      "specialties": "Cardiology, Orthopedics"
    },
    {
      "id": 16,
      "name": "Sai Hospital",
      "address": "Cuttack Road, Cuttack, Odisha",
      "contact": "+91-671-2302302",
      "specialties": "Neurology, Surgery"
    },
    {
      "id": 17,
      "name": "Ashwini Hospital",
      "address": "Sector 1, CDA, Cuttack, Odisha",
      "contact": "+91-671-2312312",
      "specialties": "Multi-specialty"
    },
    {
      "id": 18,
      "name": "Shanti Memorial Hospital",
      "address": "Markat Nagar, Cuttack, Odisha",
      "contact": "+91-671-2444555",
      "specialties": "General Medicine, Pediatrics"
    },
    {
      "id": 19,
      "name": "Jagannath Hospital",
      "address": "Puri, Odisha",
      "contact": "+91-6752-224466",
      "specialties": "General Medicine"
    },
    {
      "id": 20,
      "name": "District Headquarters Hospital",
      "address": "Khordha, Odisha",
      "contact": "+91-6755-223344",
      "specialties": "Multi-specialty"
    },
    {
      "id": 21,
      "name": "Community Health Centre",
      "address": "Jatni, Khordha, Odisha",
      "contact": "+91-674-2554333",
      "specialties": "Primary Care"
    },
    {
      "id": 22,
      "name": "Holy Cross Hospital",
      "address": "Balasore, Odisha",
      "contact": "+91-6782-223355",
      "specialties": "General Medicine"
    },
    {
      "id": 23,
      "name": "Capital Care Hospital",
      "address": "Unit 9, Bhubaneswar, Odisha",
      "contact": "+91-674-2266778",
      "specialties": "Emergency, Trauma Care"
    },
    {
      "id": 24,
      "name": "Neelachal Hospital",
      "address": "Cuttack Road, Bhubaneswar, Odisha",
      "contact": "+91-674-2455551",
      "specialties": "General Surgery, Pediatrics"
    },
    {
      "id": 25,
      "name": "Health Point Hospital",
      "address": "Patia Square, Bhubaneswar, Odisha",
      "contact": "+91-674-2466889",
      "specialties": "Orthopedics, Neurology"
    }
  
];

// ✅ API endpoint
app.get("/hospitals", (req, res) => {
  res.json({ hospitals });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
