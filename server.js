const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to serve static files
app.use(express.static(path.join(__dirname, './')));

// Sample API for Doctor Data (Moving logic to backend)
const doctorData = [
  // General Physician
  { id: 1, name: "Dr. Rajesh Sharma", specialty: "General Physician", rating: 4.8, distance: 1.2, fee: 500, wait: "15 min", img: "doctor_avatar.png" },
  { id: 2, name: "Dr. Neha Verma", specialty: "General Physician", rating: 4.7, distance: 2.5, fee: 400, wait: "20 min", img: "doctor_avatar.png" },
  { id: 3, name: "Dr. Amit Patel", specialty: "General Physician", rating: 4.9, distance: 0.8, fee: 600, wait: "10 min", img: "doctor_avatar.png" },
  { id: 4, name: "Dr. Kunal Mehta", specialty: "General Physician", rating: 4.6, distance: 3.1, fee: 300, wait: "30 min", img: "doctor_avatar.png" },
  { id: 5, name: "Dr. Pooja Singh", specialty: "General Physician", rating: 4.8, distance: 1.5, fee: 450, wait: "25 min", img: "doctor_avatar.png" },
  { id: 6, name: "Dr. Rakesh Gupta", specialty: "General Physician", rating: 4.7, distance: 4.2, fee: 350, wait: "40 min", img: "doctor_avatar.png" },
  
  // Neurologist
  { id: 7, name: "Dr. Ankit Mehta", specialty: "Neurologist", rating: 4.9, distance: 2.1, fee: 1000, wait: "45 min", img: "doctor_avatar.png" },
  { id: 8, name: "Dr. Priya Singh", specialty: "Neurologist", rating: 4.8, distance: 3.5, fee: 800, wait: "30 min", img: "doctor_avatar.png" },
  { id: 9, name: "Dr. Rohit Kapoor", specialty: "Neurologist", rating: 4.7, distance: 1.8, fee: 900, wait: "20 min", img: "doctor_avatar.png" },
  { id: 10, name: "Dr. Nitin Arora", specialty: "Neurologist", rating: 4.6, distance: 5.2, fee: 700, wait: "60 min", img: "doctor_avatar.png" },
  { id: 11, name: "Dr. Sakshi Jain", specialty: "Neurologist", rating: 4.8, distance: 2.8, fee: 850, wait: "35 min", img: "doctor_avatar.png" },
  { id: 12, name: "Dr. Deepak Verma", specialty: "Neurologist", rating: 4.9, distance: 0.5, fee: 1000, wait: "10 min", img: "doctor_avatar.png" },

  // Cardiologist
  { id: 13, name: "Dr. Vivek Gupta", specialty: "Cardiologist", rating: 4.9, distance: 1.0, fee: 1200, wait: "15 min", img: "doctor_avatar.png" },
  { id: 14, name: "Dr. Karan Malhotra", specialty: "Cardiologist", rating: 4.8, distance: 2.2, fee: 1000, wait: "30 min", img: "doctor_avatar.png" },
  { id: 15, name: "Dr. Pooja Arora", specialty: "Cardiologist", rating: 4.7, distance: 4.5, fee: 900, wait: "45 min", img: "doctor_avatar.png" },
  { id: 16, name: "Dr. Saurabh Bansal", specialty: "Cardiologist", rating: 4.6, distance: 3.8, fee: 850, wait: "20 min", img: "doctor_avatar.png" },
  { id: 17, name: "Dr. Nikhil Khanna", specialty: "Cardiologist", rating: 4.8, distance: 5.0, fee: 1100, wait: "40 min", img: "doctor_avatar.png" },
  { id: 18, name: "Dr. Mehul Shah", specialty: "Cardiologist", rating: 4.9, distance: 0.3, fee: 1500, wait: "5 min", img: "doctor_avatar.png" }
];

app.get('/api/doctors', (req, res) => {
  res.json(doctorData);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
