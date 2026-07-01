import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Appointment } from "@/models/Appointment";

export async function POST(req: Request) {
    try {
        await connectDB();

        // 1. Ensure we have some fake patients
        const mockPatientsData = [
            { first: "John", last: "Doe", email: "john.doe@example.com" },
            { first: "Jane", last: "Smith", email: "jane.smith@example.com" },
            { first: "Alex", last: "Johnson", email: "alex.j@example.com" },
            { first: "Emma", last: "Brown", email: "emma.b@example.com" }
        ];

        let mockPatients = [];
        for (const pd of mockPatientsData) {
            let user = await User.findOne({ email: pd.email });
            if (!user) {
                user = await User.create({
                    name: { first: pd.first, last: pd.last },
                    email: pd.email,
                    password: "password123", // hashed normally but mock is fine for db
                    role: "patient",
                    isVerified: true,
                    profile: { age: 30 + Math.floor(Math.random() * 20), gender: "Other" }
                });
            }
            mockPatients.push(user);
        }

        // 2. Get approved doctors
        const doctors = await User.find({ role: "doctor", "doctorProfile.isApproved": true });

        if (doctors.length === 0) {
            return NextResponse.json({ message: "No approved doctors found to seed appointments." }, { status: 400 });
        }

        const statuses = ["confirmed", "completed", "pending", "cancelled", "no_show"];
        let totalCreated = 0;

        // 3. For each doctor, generate 5 random appointments
        for (const doctor of doctors) {
            // Delete existing test appointments maybe? Or just add. Let's just add.
            for (let i = 0; i < 5; i++) {
                const patient = mockPatients[Math.floor(Math.random() * mockPatients.length)];
                
                // Random time between -7 days and +7 days
                const offsetDays = Math.floor(Math.random() * 15) - 7; 
                const start = new Date();
                start.setDate(start.getDate() + offsetDays);
                start.setHours(9 + Math.floor(Math.random() * 8), 0, 0, 0); // between 9 AM and 5 PM
                
                const end = new Date(start);
                end.setMinutes(start.getMinutes() + 30); // 30 min duration

                let status = statuses[Math.floor(Math.random() * statuses.length)];
                // Make sense with time
                if (start > new Date() && ["completed", "no_show"].includes(status)) {
                    status = "confirmed";
                }

                await Appointment.create({
                    patientId: patient._id,
                    doctorId: doctor._id,
                    start,
                    end,
                    status,
                    notes: "Routine check-up automatically generated."
                });
                totalCreated++;
            }
        }

        return NextResponse.json({ success: true, message: `Successfully created ${totalCreated} appointments across ${doctors.length} doctors using mock patients.` });

    } catch (error: any) {
        console.error("Seeding error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
