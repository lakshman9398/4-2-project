// Direct seed script - runs with: node scripts/seed.js
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const MONGODB_URI = 'mongodb+srv://yaswanthgodavarthi0006:yashu2505@cluster0.m87d7ct.mongodb.net/?appName=Cluster0'

async function main() {
  await mongoose.connect(MONGODB_URI)
  console.log('✅ Connected to MongoDB')

  const UserSchema = new mongoose.Schema({
    email: { type: String, unique: true, required: true },
    passwordHash: String,
    name: { first: String, last: String },
    role: { type: String, enum: ['user', 'doctor', 'admin'] },
    phone: String,
    isVerified: { type: Boolean, default: false },
    profile: { age: Number, gender: String, bloodGroup: String, medicalHistory: [String] },
    healthStats: {
      bmi: { value: Number, status: String },
      heartRate: { value: Number },
      bloodPressure: { systolic: Number, diastolic: Number }
    },
    doctorProfile: {
      specialization: String, yearsExperience: Number, qualifications: [String],
      clinicAddress: String, bio: String, consultationFee: Number, isApproved: Boolean,
      approvedBy: mongoose.Schema.Types.ObjectId,
      availableSlots: [{ dayOfWeek: Number, startTime: String, endTime: String, slotDurationMins: Number, _id: false }]
    }
  }, { timestamps: true })

  const AppointmentSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    doctorId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    start: Date, end: Date,
    status: { type: String, enum: ['pending','confirmed','cancelled','completed','no_show'], default: 'confirmed' },
    notes: String,
  }, { timestamps: true })

  const User        = mongoose.models.User        || mongoose.model('User', UserSchema)
  const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', AppointmentSchema)

  await User.deleteMany({})
  await Appointment.deleteMany({})
  console.log('🗑️  Cleared existing data')

  const hash = (p) => bcrypt.hash(p, 10)
  const patPwd = await hash('Patient@1234')
  const docPwd = await hash('Doctor@1234')
  const adPwd  = await hash('Admin@1234')

  // Admins
  const admins = await User.insertMany([
    { email:'admin@hellodoc.com',  passwordHash: adPwd, name:{first:'Super',    last:'Admin'  }, role:'admin', isVerified:true, phone:'9000000001' },
    { email:'admin2@hellodoc.com', passwordHash: adPwd, name:{first:'Hospital', last:'Manager'}, role:'admin', isVerified:true, phone:'9000000002' },
  ])
  const admin1 = admins[0]
  console.log('✅ 2 Admins created')

  const doctorDefs = [
    { email:'dr.sharma@hellodoc.com',  name:{first:'Rajesh',    last:'Sharma'},  spec:'Cardiologist',       exp:15, fee:800,  quals:['MBBS','MD - Cardiology'],             clinic:'102 MG Road, Bangalore',     bio:'Senior cardiologist 15 yrs experience.',       slots:[{dayOfWeek:1,startTime:'09:00',endTime:'12:00',slotDurationMins:30},{dayOfWeek:3,startTime:'14:00',endTime:'17:00',slotDurationMins:30}]},
    { email:'dr.priya@hellodoc.com',   name:{first:'Priya',     last:'Menon'},   spec:'General Physician',  exp:8,  fee:400,  quals:['MBBS','MD - General Medicine'],        clinic:'24 Koramangla, Bangalore',   bio:'Primary care for all age groups.',             slots:[{dayOfWeek:1,startTime:'08:00',endTime:'13:00',slotDurationMins:20},{dayOfWeek:2,startTime:'08:00',endTime:'13:00',slotDurationMins:20}]},
    { email:'dr.verma@hellodoc.com',   name:{first:'Arun',      last:'Verma'},   spec:'Dermatologist',      exp:10, fee:600,  quals:['MBBS','MD - Dermatology'],             clinic:'56 Indiranagar, Bangalore',  bio:'Skin, hair and cosmetic dermatology expert.',  slots:[{dayOfWeek:2,startTime:'10:00',endTime:'13:00',slotDurationMins:30},{dayOfWeek:4,startTime:'10:00',endTime:'13:00',slotDurationMins:30}]},
    { email:'dr.nair@hellodoc.com',    name:{first:'Ananya',    last:'Nair'},    spec:'Pediatrician',       exp:12, fee:500,  quals:['MBBS','MD - Pediatrics'],              clinic:'78 HSR Layout, Bangalore',   bio:"Children's health from birth to 18.",          slots:[{dayOfWeek:1,startTime:'10:00',endTime:'13:00',slotDurationMins:20},{dayOfWeek:3,startTime:'10:00',endTime:'13:00',slotDurationMins:20}]},
    { email:'dr.gupta@hellodoc.com',   name:{first:'Vikram',    last:'Gupta'},   spec:'Neurologist',        exp:20, fee:1000, quals:['MBBS','DM - Neurology'],               clinic:'12 Whitefield, Bangalore',   bio:'Strokes, epilepsy, headache specialist.',      slots:[{dayOfWeek:2,startTime:'09:00',endTime:'12:00',slotDurationMins:45},{dayOfWeek:4,startTime:'14:00',endTime:'17:00',slotDurationMins:45}]},
    { email:'dr.krishna@hellodoc.com', name:{first:'Deepa',     last:'Krishna'}, spec:'Gynecologist',       exp:14, fee:700,  quals:['MBBS','MS - Obstetrics & Gynaecology'],clinic:'89 Jayanagar, Bangalore',    bio:'Obstetrics, infertility specialist.',          slots:[{dayOfWeek:1,startTime:'14:00',endTime:'17:00',slotDurationMins:30},{dayOfWeek:3,startTime:'09:00',endTime:'12:00',slotDurationMins:30}]},
    { email:'dr.reddy@hellodoc.com',   name:{first:'Suresh',    last:'Reddy'},   spec:'Orthopedic Surgeon', exp:18, fee:900,  quals:['MBBS','MS - Orthopaedics'],            clinic:'34 JP Nagar, Bangalore',     bio:'Sports injuries and joint replacements.',      slots:[{dayOfWeek:2,startTime:'08:00',endTime:'11:00',slotDurationMins:30},{dayOfWeek:4,startTime:'08:00',endTime:'11:00',slotDurationMins:30}]},
    { email:'dr.patel@hellodoc.com',   name:{first:'Meera',     last:'Patel'},   spec:'Psychiatrist',       exp:9,  fee:750,  quals:['MBBS','MD - Psychiatry'],              clinic:'45 Koramangla, Bangalore',   bio:'Depression, anxiety, mental health care.',     slots:[{dayOfWeek:1,startTime:'11:00',endTime:'14:00',slotDurationMins:60},{dayOfWeek:3,startTime:'11:00',endTime:'14:00',slotDurationMins:60}]},
    { email:'dr.iyer@hellodoc.com',    name:{first:'Karthik',   last:'Iyer'},    spec:'Ophthalmologist',    exp:11, fee:550,  quals:['MBBS','MS - Ophthalmology'],           clinic:'67 Indiranagar, Bangalore',  bio:'Refractive surgery and retinal disorders.',    slots:[{dayOfWeek:2,startTime:'08:00',endTime:'11:00',slotDurationMins:20},{dayOfWeek:4,startTime:'14:00',endTime:'17:00',slotDurationMins:20}]},
    { email:'dr.singh@hellodoc.com',   name:{first:'Harbhajan', last:'Singh'},   spec:'ENT Specialist',     exp:13, fee:600,  quals:['MBBS','MS - ENT'],                     clinic:'90 Rajajinagar, Bangalore',  bio:'Ear, nose and throat disorder specialist.',    slots:[{dayOfWeek:1,startTime:'09:00',endTime:'12:00',slotDurationMins:20},{dayOfWeek:3,startTime:'15:00',endTime:'18:00',slotDurationMins:20}]},
  ]

  const doctors = await User.insertMany(doctorDefs.map(d => ({
    email: d.email, passwordHash: docPwd, name: d.name, role: 'doctor', isVerified: true,
    doctorProfile: { specialization: d.spec, yearsExperience: d.exp, qualifications: d.quals,
      clinicAddress: d.clinic, bio: d.bio, consultationFee: d.fee, isApproved: true,
      approvedBy: admin1._id, availableSlots: d.slots }
  })))
  console.log(`✅ ${doctors.length} Doctors created`)

  const patientDefs = [
    {first:'Aarav',     last:'Mehta',    email:'patient1@hellodoc.com',  age:32, gender:'male',   blood:'A+',  history:['Hypertension']},
    {first:'Sneha',     last:'Joshi',    email:'patient2@hellodoc.com',  age:27, gender:'female', blood:'B+',  history:['Thyroid']},
    {first:'Rohan',     last:'Kumar',    email:'patient3@hellodoc.com',  age:45, gender:'male',   blood:'O-',  history:['Diabetes Type 2','Hypertension']},
    {first:'Pooja',     last:'Rao',      email:'patient4@hellodoc.com',  age:22, gender:'female', blood:'AB+', history:[]},
    {first:'Rahul',     last:'Singh',    email:'patient5@hellodoc.com',  age:38, gender:'male',   blood:'A-',  history:['Asthma']},
    {first:'Kavita',    last:'Sharma',   email:'patient6@hellodoc.com',  age:55, gender:'female', blood:'B-',  history:['Arthritis','Osteoporosis']},
    {first:'Arjun',     last:'Nair',     email:'patient7@hellodoc.com',  age:29, gender:'male',   blood:'O+',  history:[]},
    {first:'Divya',     last:'Patel',    email:'patient8@hellodoc.com',  age:41, gender:'female', blood:'A+',  history:['Migraine']},
    {first:'Siddharth', last:'Reddy',    email:'patient9@hellodoc.com',  age:35, gender:'male',   blood:'B+',  history:['Anxiety Disorder']},
    {first:'Anjali',    last:'Gupta',    email:'patient10@hellodoc.com', age:31, gender:'female', blood:'AB-', history:[]},
    {first:'Vikram',    last:'Bose',     email:'patient11@hellodoc.com', age:60, gender:'male',   blood:'O+',  history:['COPD','Hypertension']},
    {first:'Sunita',    last:'Malhotra', email:'patient12@hellodoc.com', age:48, gender:'female', blood:'A+',  history:['Depression']},
    {first:'Nikhil',    last:'Verma',    email:'patient13@hellodoc.com', age:26, gender:'male',   blood:'B+',  history:[]},
    {first:'Riya',      last:'Agarwal',  email:'patient14@hellodoc.com', age:33, gender:'female', blood:'O-',  history:['Eczema']},
    {first:'Suresh',    last:'Iyer',     email:'patient15@hellodoc.com', age:52, gender:'male',   blood:'AB+', history:['Type 1 Diabetes','Retinopathy']},
  ]

  const patients = await User.insertMany(patientDefs.map(p => ({
    email: p.email, passwordHash: patPwd, name:{first:p.first,last:p.last}, role:'user', isVerified:true,
    profile:{ age:p.age, gender:p.gender, bloodGroup:p.blood, medicalHistory:p.history },
    healthStats:{
      bmi:{value:+(18.5+Math.random()*10).toFixed(1),status:'normal'},
      heartRate:{value:65+Math.floor(Math.random()*25)},
      bloodPressure:{systolic:110+Math.floor(Math.random()*30),diastolic:70+Math.floor(Math.random()*15)}
    }
  })))
  console.log(`✅ ${patients.length} Patients created`)

  const now = new Date()
  const dd = (days, h=10, m=0) => new Date(now.getFullYear(), now.getMonth(), now.getDate()+days, h, m)
  const appts = [
    {p:0,  dr:0, days:2,   h:10, m:0,  dur:30, status:'confirmed', notes:'Annual cardiac check-up'},
    {p:1,  dr:1, days:3,   h:9,  m:0,  dur:20, status:'confirmed', notes:'Thyroid follow-up'},
    {p:2,  dr:2, days:4,   h:11, m:0,  dur:30, status:'confirmed', notes:'Skin rash consultation'},
    {p:3,  dr:3, days:5,   h:10, m:20, dur:20, status:'confirmed', notes:'Routine check-up'},
    {p:4,  dr:4, days:6,   h:9,  m:45, dur:45, status:'confirmed', notes:'Recurring headaches'},
    {p:5,  dr:5, days:7,   h:14, m:0,  dur:30, status:'confirmed', notes:'Post-surgery follow-up'},
    {p:6,  dr:6, days:8,   h:8,  m:0,  dur:30, status:'confirmed', notes:'Knee pain evaluation'},
    {p:7,  dr:7, days:9,   h:11, m:0,  dur:60, status:'confirmed', notes:'Anxiety management'},
    {p:8,  dr:8, days:10,  h:8,  m:40, dur:20, status:'confirmed', notes:'Eye pressure check'},
    {p:9,  dr:9, days:11,  h:9,  m:20, dur:20, status:'confirmed', notes:'Ear infection follow-up'},
    {p:10, dr:0, days:12,  h:10, m:30, dur:30, status:'confirmed', notes:'Chest pain evaluation'},
    {p:11, dr:1, days:13,  h:8,  m:0,  dur:20, status:'confirmed', notes:'Fatigue and low energy'},
    {p:12, dr:1, days:1,   h:8,  m:0,  dur:20, status:'pending',   notes:'First consultation'},
    {p:13, dr:5, days:2,   h:14, m:30, dur:30, status:'pending',   notes:'Pregnancy check'},
    {p:0,  dr:1, days:-5,  h:10, m:0,  dur:20, status:'completed', notes:'General check-up'},
    {p:1,  dr:2, days:-8,  h:11, m:0,  dur:30, status:'completed', notes:'Skin allergy'},
    {p:2,  dr:0, days:-14, h:9,  m:30, dur:30, status:'completed', notes:'Heart palpitations'},
    {p:3,  dr:3, days:-10, h:12, m:0,  dur:20, status:'completed', notes:'Vaccination'},
    {p:4,  dr:4, days:-20, h:10, m:45, dur:45, status:'completed', notes:'Migraine treatment'},
    {p:5,  dr:5, days:-15, h:15, m:0,  dur:30, status:'completed', notes:'Routine check'},
    {p:6,  dr:6, days:-12, h:9,  m:0,  dur:30, status:'completed', notes:'Shoulder injury'},
    {p:7,  dr:3, days:-3,  h:9,  m:0,  dur:20, status:'completed', notes:'Cough and cold'},
    {p:8,  dr:7, days:-7,  h:13, m:0,  dur:60, status:'completed', notes:'Stress and burnout'},
    {p:9,  dr:8, days:-9,  h:9,  m:0,  dur:20, status:'completed', notes:'Blurry vision'},
    {p:12, dr:2, days:-2,  h:11, m:0,  dur:30, status:'cancelled', notes:'Skin consultation'},
    {p:13, dr:4, days:-4,  h:10, m:45, dur:45, status:'cancelled', notes:'Headache'},
    {p:14, dr:9, days:-6,  h:9,  m:0,  dur:20, status:'cancelled', notes:'Blocked nose'},
    {p:2,  dr:9, days:-3,  h:9,  m:0,  dur:20, status:'no_show',   notes:'Sinus pain'},
    {p:5,  dr:6, days:-5,  h:9,  m:0,  dur:30, status:'no_show',   notes:'Back pain re-eval'},
  ]

  await Appointment.insertMany(appts.map(a => {
    const start = dd(a.days, a.h, a.m)
    const end   = new Date(start.getTime() + a.dur * 60000)
    return { patientId: patients[a.p]._id, doctorId: doctors[a.dr]._id, start, end, status: a.status, notes: a.notes }
  }))
  console.log(`✅ ${appts.length} Appointments created`)

  await mongoose.disconnect()
  console.log('\n🎉 Database seeded successfully!')
  console.log('\nTest Credentials:')
  console.log('  Admin:    admin@hellodoc.com     / Admin@1234')
  console.log('  Doctor:   dr.sharma@hellodoc.com / Doctor@1234')
  console.log('  Patient:  patient1@hellodoc.com  / Patient@1234')
}

main().catch(e => { console.error('Seed failed:', e.message); process.exit(1) })
