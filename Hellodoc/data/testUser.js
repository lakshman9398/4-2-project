// data/testUser.js
export const testUserData = {
  profile: {
    name: "John Doe",
    age: 35,
    gender: "Male",
    bloodType: "O+",
    height: "180 cm",
    weight: "75 kg",
    allergies: ["Penicillin", "Peanuts"],
    chronicConditions: ["None"],
  },
  vitals: {
    heartRate: [72, 75, 71, 74, 73, 72, 70],
    bloodPressure: [
      { sys: 120, dia: 80 },
      { sys: 118, dia: 79 },
      { sys: 122, dia: 81 },
      { sys: 119, dia: 80 },
      { sys: 121, dia: 82 },
    ],
    glucoseData: [95, 98, 92, 100, 94, 96],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    latest: {
      hr: 70,
      bp: "121/82",
      glucose: 96,
      temp: 36.6,
      spo2: 99
    }
  },
  predictions: [
    {
      id: "pred_1",
      date: "2026-04-18",
      symptoms: "Headache, fever, fatigue",
      disease: "Viral Illness",
      confidence: "88%",
      recommendation: "Rest, hydration, and an over-the-counter antipyretic. Consult Dr. Smith."
    },
    {
      id: "pred_2",
      date: "2026-03-05",
      symptoms: "Mild chest pain, acid reflux",
      disease: "GERD",
      confidence: "92%",
      recommendation: "Avoid spicy food, elevate head while sleeping. See Dr. Adams if it persists."
    }
  ],
  appointments: [
    {
      id: "apt_1",
      date: "2026-04-22",
      time: "10:30 AM",
      doctorName: "Dr. Sarah Jenkins",
      specialty: "General Physician",
      status: "Upcoming",
      type: "Virtual"
    },
    {
      id: "apt_2",
      date: "2026-03-10",
      time: "2:00 PM",
      doctorName: "Dr. Robert Chen",
      specialty: "Cardiologist",
      status: "Completed",
      type: "In-Person"
    }
  ],
  reminders: [
    { id: 1, title: "Take Vitamin D", time: "09:00 AM", type: "medication", active: true },
    { id: 2, title: "Drink Water", time: "Every 2 hrs", type: "hydration", active: true },
    { id: 3, title: "Cardio Checkup", time: "Next Month", type: "appointment", active: false }
  ],
  reports: [
    {
      id: "rep_1",
      date: "2026-03-01",
      title: "Comprehensive Blood Panel",
      lab: "Quest Diagnostics",
      status: "Available",
      abnormalFlags: 0,
      downloadUrl: "#"
    },
    {
      id: "rep_2",
      date: "2025-11-15",
      title: "Chest X-Ray",
      lab: "City General Hospital",
      status: "Available",
      abnormalFlags: 1,
      downloadUrl: "#"
    }
  ],
  stats: {
    upcomingAppointments: 1,
    totalPredictions: 2,
    activeReminders: 2
  }
};
