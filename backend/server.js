/* eslint-env node */
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import dotenv from "dotenv";
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI; 



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// MongoDB connection URI
// const mongoURI = "mongodb+srv://prehome_website_user:1ywa7PfsUW3pPWvt@lead-tracking.jysawuj.mongodb.net/website_forms";

// Connect to MongoDB
mongoose.connect(MONGO_URI, {
  dbName: 'website_forms'
})
.then(() => console.log("✅ MongoDB connected successfully to website_forms"))
.catch(err => console.log("❌ MongoDB connection error:", err));

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// --- SCHEMA & MODEL DEFINITIONS ---

// 1. Lead form schema
const leadSchema = new mongoose.Schema({
  name: String,
  contact: String,
  location: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
},{ collection: 'general_inquiries' });
const Lead = mongoose.model('Lead', leadSchema);

// 2. Appointment form schema
const appointmentSchema = new mongoose.Schema({
  name: String,
  contact: String,
  date: String,
  time: String,
  createdAt: { type: Date, default: Date.now },
},{ collection: 'expert_session_bookings' });
const Appointment = mongoose.model('Appointment', appointmentSchema);

// 3. Waitlist form schema (UPDATED)
const WaitlistFormSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  selectedLocation: { type: String, required: true },
  otherLocation: { type: String, trim: true, default: '' },
  selectedLayout: { type: String, required: true },
  otherLayout: { type: String, trim: true, default: '' },
  
  // TRACKING FIELD
  source: { type: String, default: 'direct' }, 
  
  createdAt: { type: Date, default: Date.now },
},{ 
    collection: 'waitlist_leads',
    strict: false // 👈 IMPORTANT: Allows new fields even if Mongoose is caching the old schema
});

// Force refresh the model
if (mongoose.models.BuyerWaitlistLead) {
  delete mongoose.models.BuyerWaitlistLead;
}
const BuyerWaitlistLead = mongoose.model('BuyerWaitlistLead', WaitlistFormSchema);


// --- ROUTES ---

app.get('/health', (req, res) => {
  res.status(200).send({ status: 'OK', message: 'Service is active' });
});

// Route: Lead form
app.post('/submit-form', async (req, res) => {
  const { name, contact, location, message } = req.body;
  try {
    const newLead = new Lead({ name, contact, location, message });
    await newLead.save();
    res.status(200).json({ message: 'Form submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error saving form data' });
  }
});

// Route: Appointment form
app.post('/submit-appointment', async (req, res) => {
  const { name, contact, date, time } = req.body;
  try {
    const newAppointment = new Appointment({ name, contact, date, time });
    await newAppointment.save();
    res.status(200).json({ message: 'Appointment submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error saving appointment data' });
  }
});

// Route: Waitlist form (The main focus route)
app.post('/submit-waitlist', async (req, res) => {
  const {
    name,
    email,
    phone,
    selectedLocation,
    otherLocation,
    selectedLayout,
    otherLayout,
    source // Received from frontend
  } = req.body;

  // Log exactly what arrived at the server for debugging
  console.log("👉 Incoming Source:", source);

  try {
    const newWaitlist = new BuyerWaitlistLead({ 
      name,
      email,
      phone,
      selectedLocation,
      otherLocation,
      selectedLayout,
      otherLayout,
      source: source || "unknown" // Fallback if missing
    });

    const savedData = await newWaitlist.save();
    
    // Log what was actually saved to MongoDB
    console.log("💾 Saved to MongoDB:", savedData);
    
    res.status(200).json({ message: 'Waitlist form submitted successfully' });

  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: error.message });
    }
    console.error("❌ General Error:", error);
    res.status(500).json({ error: 'Error saving waitlist form data' });
  }
});



// 1. Point to the "dist" folder (where Vite builds your React app)
// Based on your screenshot, dist is in the ROOT, so we go up one level from 'backend'
const buildPath = path.join(__dirname, '..', 'dist');

// 2. Serve static files from the build directory
app.use(express.static(buildPath));

// 3. Catch-all route: Send index.html for any request that isn't an API call
// This ensures React Router works correctly on refresh
app.get('/:path', (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});

// 4. Catch-all for other routes (optional, if using a SPA)
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(buildPath, 'home.html'));
});


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});