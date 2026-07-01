# HelloDoc — Test Credentials

## How to Seed the Database

**Make sure the dev server is running** (`npm run dev`), then call:

```
POST http://localhost:3000/api/admin/seed
```

> ⚠️ This **wipes all existing data** and re-seeds. Do not run in production.

---

## Login Credentials

### 👑 Admin Accounts
| Role  | Email                  | Password     |
|-------|------------------------|--------------|
| Admin | admin@hellodoc.com     | Admin@1234   |
| Admin | admin2@hellodoc.com    | Admin@1234   |

**Admin Dashboard:** http://localhost:3000/dashboard/admin

---

### 🩺 Doctor Accounts (All use password: `Doctor@1234`)

| Name               | Specialization       | Email                       |
|--------------------|---------------------|-----------------------------|
| Dr. Rajesh Sharma  | Cardiologist         | dr.sharma@hellodoc.com      |
| Dr. Priya Menon    | General Physician    | dr.priya@hellodoc.com       |
| Dr. Arun Verma     | Dermatologist        | dr.verma@hellodoc.com       |
| Dr. Ananya Nair    | Pediatrician         | dr.nair@hellodoc.com        |
| Dr. Vikram Gupta   | Neurologist          | dr.gupta@hellodoc.com       |
| Dr. Deepa Krishna  | Gynecologist         | dr.krishna@hellodoc.com     |
| Dr. Suresh Reddy   | Orthopedic Surgeon   | dr.reddy@hellodoc.com       |
| Dr. Meera Patel    | Psychiatrist         | dr.patel@hellodoc.com       |
| Dr. Karthik Iyer   | Ophthalmologist      | dr.iyer@hellodoc.com        |
| Dr. Harbhajan Singh| ENT Specialist       | dr.singh@hellodoc.com       |

**Doctor Dashboard:** http://localhost:3000/dashboard/doctor

---

### 🧑‍⚕️ Patient Accounts (All use password: `Patient@1234`)

| Name               | Email                    |
|--------------------|--------------------------|
| Aarav Mehta        | patient1@hellodoc.com    |
| Sneha Joshi        | patient2@hellodoc.com    |
| Rohan Kumar        | patient3@hellodoc.com    |
| Pooja Rao          | patient4@hellodoc.com    |
| Rahul Singh        | patient5@hellodoc.com    |
| Kavita Sharma      | patient6@hellodoc.com    |
| Arjun Nair         | patient7@hellodoc.com    |
| Divya Patel        | patient8@hellodoc.com    |
| Siddharth Reddy    | patient9@hellodoc.com    |
| Anjali Gupta       | patient10@hellodoc.com   |
| Vikram Bose        | patient11@hellodoc.com   |
| Sunita Malhotra    | patient12@hellodoc.com   |
| Nikhil Verma       | patient13@hellodoc.com   |
| Riya Agarwal       | patient14@hellodoc.com   |
| Suresh Iyer        | patient15@hellodoc.com   |

**Patient Dashboard:** http://localhost:3000/dashboard/user

---

## Seeded Data Summary
- **2** Admin accounts
- **10** Doctors across 10 specializations (all approved)
- **15** Patient accounts with health profiles
- **30** Appointments (confirmed, completed, cancelled, pending, no-show)

---

## Running the Project

### Frontend (Next.js)
```bash
cd hellodoc
npm run dev
```
Visit: http://localhost:3000

### AI Chatbot Backend (Python)
```bash
cd HellodocChatbot
python app.py
```
Runs on: http://localhost:8000
