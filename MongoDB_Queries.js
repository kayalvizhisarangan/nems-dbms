// ============================================================
//  NATIONAL EXAMINATION MANAGEMENT SYSTEM (NEMS)
//  MongoDB Queries — CRUD + Aggregation
//  Database: NEMS_DB
// ============================================================

use("NEMS_DB");


// ============================================================
// SECTION 1 — CREATE COLLECTIONS WITH SCHEMA VALIDATION
// ============================================================

db.createCollection("students", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["student_id", "name", "dob", "email", "phone"],
      properties: {
        student_id: { bsonType: "string", description: "Primary Key" },
        name:       { bsonType: "string" },
        dob:        { bsonType: "string", description: "Format: YYYY-MM-DD" },
        email:      { bsonType: "string", description: "Unique" },
        phone:      { bsonType: "string", description: "Unique" }
      }
    }
  }
});

db.createCollection("exams", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["exam_id", "exam_name", "date", "subject_id", "subject_name"],
      properties: {
        exam_id:      { bsonType: "string" },
        exam_name:    { bsonType: "string" },
        date:         { bsonType: "string" },
        subject_id:   { bsonType: "string" },
        subject_name: { bsonType: "string" }
      }
    }
  }
});

db.createCollection("registrations", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["reg_id", "student_id", "exam_id", "registration_date"],
      properties: {
        reg_id:            { bsonType: "string" },
        student_id:        { bsonType: "string" },
        exam_id:           { bsonType: "string" },
        registration_date: { bsonType: "string" }
      }
    }
  }
});

db.createCollection("payments", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["payment_id", "reg_id", "amount", "payment_mode", "payment_date", "status"],
      properties: {
        payment_id:   { bsonType: "string" },
        reg_id:       { bsonType: "string" },
        amount:       { bsonType: "number" },
        payment_mode: { bsonType: "string" },
        payment_date: { bsonType: "string" },
        status:       { enum: ["Pending", "Completed", "Verified", "Failed"] }
      }
    }
  }
});

db.createCollection("halltickets", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["hallticket_no", "student_id", "exam_id", "center_id"],
      properties: {
        hallticket_no: { bsonType: "string" },
        student_id:    { bsonType: "string" },
        exam_id:       { bsonType: "string" },
        center_id:     { bsonType: "string" },
        seating:       { bsonType: "object" },  // Embedded
        grievances:    { bsonType: "array"  }   // Embedded
      }
    }
  }
});

db.createCollection("seating", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["seat_id", "row_no", "seat_no", "availability", "center_id"],
      properties: {
        seat_id:      { bsonType: "string" },
        row_no:       { bsonType: "string" },
        seat_no:      { bsonType: "string" },
        availability: { enum: ["Available", "Booked", "Reserved"] },
        center_id:    { bsonType: "string" }
      }
    }
  }
});

db.createCollection("centers", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["center_id", "center_name", "location", "capacity", "contact"],
      properties: {
        center_id:   { bsonType: "string" },
        center_name: { bsonType: "string" },
        location:    { bsonType: "string" },
        capacity:    { bsonType: "number" },
        contact:     { bsonType: "string" }
      }
    }
  }
});

db.createCollection("evaluation", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["eval_id", "student_id", "exam_id", "marks_assigned"],
      properties: {
        eval_id:        { bsonType: "string" },
        student_id:     { bsonType: "string" },
        exam_id:        { bsonType: "string" },
        marks_assigned: { bsonType: "number" }
      }
    }
  }
});

db.createCollection("grievances", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["grievance_id", "hallticket_no", "description", "status"],
      properties: {
        grievance_id:  { bsonType: "string" },
        hallticket_no: { bsonType: "string" },
        description:   { bsonType: "string" },
        status:        { enum: ["Pending", "Under Review", "Resolved", "Rejected"] }
      }
    }
  }
});


// ============================================================
// SECTION 2 — INDEXES
// ============================================================

// Students — unique on primary key, email, phone
db.students.createIndex({ student_id: 1 }, { unique: true });
db.students.createIndex({ email: 1 },      { unique: true });
db.students.createIndex({ phone: 1 },      { unique: true });

// Exams
db.exams.createIndex({ exam_id: 1 },   { unique: true });
db.exams.createIndex({ exam_name: 1 });

// Registrations
db.registrations.createIndex({ reg_id: 1 },     { unique: true });
db.registrations.createIndex({ student_id: 1 });
db.registrations.createIndex({ exam_id: 1 });

// Payments
db.payments.createIndex({ payment_id: 1 }, { unique: true });
db.payments.createIndex({ reg_id: 1 });
db.payments.createIndex({ status: 1 });

// HallTickets
db.halltickets.createIndex({ hallticket_no: 1 }, { unique: true });
db.halltickets.createIndex({ student_id: 1 });

// Seating
db.seating.createIndex({ seat_id: 1 },   { unique: true });
db.seating.createIndex({ center_id: 1 });

// Centers
db.centers.createIndex({ center_id: 1 }, { unique: true });

// Evaluation
db.evaluation.createIndex({ eval_id: 1 },                   { unique: true });
db.evaluation.createIndex({ student_id: 1, exam_id: 1 });

// Grievances
db.grievances.createIndex({ grievance_id: 1 },  { unique: true });
db.grievances.createIndex({ hallticket_no: 1 });


// ============================================================
// SECTION 3 — INSERT DOCUMENTS (Sample Data)
// ============================================================

// --- Students ---
db.students.insertMany([
  { student_id: "S101", name: "Nithya Sree",  dob: "2005-08-12", phone: "9876543210", email: "nithya@gmail.com" },
  { student_id: "S102", name: "Rahul Kumar",  dob: "2004-05-20", phone: "9123456789", email: "rahul@gmail.com"  },
  { student_id: "S103", name: "Priya Menon",  dob: "2005-03-15", phone: "9988776655", email: "priya@gmail.com"  },
  { student_id: "S104", name: "Arjun Sharma", dob: "2003-11-30", phone: "9871234567", email: "arjun@gmail.com"  },
  { student_id: "S105", name: "Kavya Nair",   dob: "2005-07-22", phone: "9001122334", email: "kavya@gmail.com"  }
]);

// --- Centers ---
db.centers.insertMany([
  { center_id: "C601", center_name: "Chennai Examination Center",   location: "Chennai",   capacity: 500, contact: "04422334455" },
  { center_id: "C602", center_name: "Bangalore Examination Center", location: "Bangalore", capacity: 600, contact: "08022334455" },
  { center_id: "C603", center_name: "Mumbai Examination Center",    location: "Mumbai",    capacity: 450, contact: "02222334455" },
  { center_id: "C604", center_name: "Hyderabad Examination Center", location: "Hyderabad", capacity: 400, contact: "04022334455" }
]);

// --- Exams ---
db.exams.insertMany([
  { exam_id: "E301", exam_name: "GATE 2026",         date: "2026-04-15", subject_id: "CS01",  subject_name: "Computer Science"    },
  { exam_id: "E302", exam_name: "JEE Advanced 2026", date: "2026-05-20", subject_id: "PH01",  subject_name: "Physics"             },
  { exam_id: "E303", exam_name: "NEET 2026",         date: "2026-05-05", subject_id: "BI01",  subject_name: "Biology"             },
  { exam_id: "E304", exam_name: "CAT 2026",          date: "2026-11-24", subject_id: "MBA01", subject_name: "Management Aptitude" }
]);

// --- Registrations ---
db.registrations.insertMany([
  { reg_id: "R501", student_id: "S101", exam_id: "E301", registration_date: "2026-02-10" },
  { reg_id: "R502", student_id: "S102", exam_id: "E302", registration_date: "2026-02-12" },
  { reg_id: "R503", student_id: "S103", exam_id: "E303", registration_date: "2026-02-14" },
  { reg_id: "R504", student_id: "S104", exam_id: "E301", registration_date: "2026-02-15" },
  { reg_id: "R505", student_id: "S105", exam_id: "E303", registration_date: "2026-02-18" }
]);

// --- Payments ---
db.payments.insertMany([
  { payment_id: "P901", reg_id: "R501", amount: 1500, payment_mode: "UPI",         payment_date: "2026-02-11", status: "Completed" },
  { payment_id: "P902", reg_id: "R502", amount: 1800, payment_mode: "NetBanking",  payment_date: "2026-02-13", status: "Completed" },
  { payment_id: "P903", reg_id: "R503", amount: 1600, payment_mode: "Debit Card",  payment_date: "2026-02-15", status: "Completed" },
  { payment_id: "P904", reg_id: "R504", amount: 1500, payment_mode: "UPI",         payment_date: "2026-02-16", status: "Pending"   },
  { payment_id: "P905", reg_id: "R505", amount: 1600, payment_mode: "Credit Card", payment_date: "2026-02-19", status: "Completed" }
]);

// --- Seating ---
db.seating.insertMany([
  { seat_id: "SEAT21", row_no: "R5", seat_no: "21", availability: "Booked",    center_id: "C601" },
  { seat_id: "SEAT45", row_no: "R3", seat_no: "45", availability: "Booked",    center_id: "C602" },
  { seat_id: "SEAT10", row_no: "R1", seat_no: "10", availability: "Booked",    center_id: "C601" },
  { seat_id: "SEAT88", row_no: "R9", seat_no: "88", availability: "Booked",    center_id: "C603" },
  { seat_id: "SEAT55", row_no: "R6", seat_no: "55", availability: "Available", center_id: "C604" }
]);

// --- HallTickets (Embedded: seating + grievances) ---
db.halltickets.insertMany([
  {
    hallticket_no: "HT2026001",
    student_id:    "S101",
    exam_id:       "E301",
    center_id:     "C601",
    seating:    { seat_id: "SEAT21", row_no: "R5", seat_no: "21" },
    grievances: []
  },
  {
    hallticket_no: "HT2026002",
    student_id:    "S102",
    exam_id:       "E302",
    center_id:     "C602",
    seating:    { seat_id: "SEAT45", row_no: "R3", seat_no: "45" },
    grievances: []
  },
  {
    hallticket_no: "HT2026003",
    student_id:    "S103",
    exam_id:       "E303",
    center_id:     "C601",
    seating:    { seat_id: "SEAT10", row_no: "R1", seat_no: "10" },
    grievances: []
  },
  {
    hallticket_no: "HT2026004",
    student_id:    "S104",
    exam_id:       "E301",
    center_id:     "C603",
    seating:    { seat_id: "SEAT88", row_no: "R9", seat_no: "88" },
    grievances: []
  }
]);

// --- Evaluation ---
db.evaluation.insertMany([
  { eval_id: "EV801", student_id: "S101", exam_id: "E301", marks_assigned: 82 },
  { eval_id: "EV802", student_id: "S102", exam_id: "E302", marks_assigned: 90 },
  { eval_id: "EV803", student_id: "S103", exam_id: "E303", marks_assigned: 75 },
  { eval_id: "EV804", student_id: "S104", exam_id: "E301", marks_assigned: 88 },
  { eval_id: "EV805", student_id: "S105", exam_id: "E303", marks_assigned: 91 }
]);

// --- Grievances ---
db.grievances.insertMany([
  { grievance_id: "G001", hallticket_no: "HT2026001", description: "Wrong center assigned",     status: "Pending"      },
  { grievance_id: "G002", hallticket_no: "HT2026002", description: "Marks discrepancy",         status: "Under Review" },
  { grievance_id: "G003", hallticket_no: "HT2026003", description: "Seating allocation conflict", status: "Pending"   }
]);


// ============================================================
// SECTION 4 — CRUD OPERATIONS
// ============================================================

// ─────────────────────────────────
// 4.1  STUDENTS
// ─────────────────────────────────

// CREATE
db.students.insertOne({
  student_id: "S106",
  name:       "Divya Raj",
  dob:        "2005-01-10",
  phone:      "9345678901",
  email:      "divya@gmail.com"
});

// READ — by student_id
db.students.find({ student_id: "S101" });

// READ — all students
db.students.find({});

// UPDATE — change email
db.students.updateOne(
  { student_id: "S101" },
  { $set: { email: "nithyasree_new@gmail.com" } }
);

// DELETE — remove student
db.students.deleteOne({ student_id: "S106" });


// ─────────────────────────────────
// 4.2  EXAMS
// ─────────────────────────────────

// CREATE
db.exams.insertOne({
  exam_id:      "E305",
  exam_name:    "UPSC Prelims 2026",
  date:         "2026-06-01",
  subject_id:   "GS01",
  subject_name: "General Studies"
});

// READ — by name
db.exams.find({ exam_name: "GATE 2026" });

// UPDATE — reschedule
db.exams.updateOne(
  { exam_id: "E301" },
  { $set: { date: "2026-04-20" } }
);

// DELETE
db.exams.deleteOne({ exam_id: "E305" });


// ─────────────────────────────────
// 4.3  REGISTRATIONS
// ─────────────────────────────────

// CREATE
db.registrations.insertOne({
  reg_id:            "R506",
  student_id:        "S106",
  exam_id:           "E302",
  registration_date: "2026-02-20"
});

// READ — all for a student
db.registrations.find({ student_id: "S101" });

// UPDATE
db.registrations.updateOne(
  { reg_id: "R501" },
  { $set: { registration_date: "2026-02-12" } }
);

// DELETE
db.registrations.deleteOne({ reg_id: "R506" });


// ─────────────────────────────────
// 4.4  PAYMENTS
// ─────────────────────────────────

// CREATE
db.payments.insertOne({
  payment_id:   "P906",
  reg_id:       "R506",
  amount:       1800,
  payment_mode: "UPI",
  payment_date: "2026-02-21",
  status:       "Pending"
});

// READ — completed payments
db.payments.find({ status: "Completed" });

// UPDATE — mark as verified
db.payments.updateOne(
  { payment_id: "P901" },
  { $set: { status: "Verified" } }
);

// DELETE
db.payments.deleteOne({ payment_id: "P906" });


// ─────────────────────────────────
// 4.5  HALLTICKETS
// ─────────────────────────────────

// CREATE — with embedded seating
db.halltickets.insertOne({
  hallticket_no: "HT2026005",
  student_id:    "S105",
  exam_id:       "E303",
  center_id:     "C604",
  seating: {
    seat_id: "SEAT55",
    row_no:  "R6",
    seat_no: "55"
  },
  grievances: []
});

// READ — by hallticket number
db.halltickets.find({ hallticket_no: "HT2026001" });

// READ — all for a student
db.halltickets.find({ student_id: "S101" });

// UPDATE — change assigned center
db.halltickets.updateOne(
  { hallticket_no: "HT2026001" },
  { $set: { center_id: "C602" } }
);

// DELETE
db.halltickets.deleteOne({ hallticket_no: "HT2026005" });


// ─────────────────────────────────
// 4.6  SEATING
// ─────────────────────────────────

// CREATE
db.seating.insertOne({
  seat_id:      "SEAT99",
  row_no:       "R10",
  seat_no:      "99",
  availability: "Available",
  center_id:    "C601"
});

// READ — all seats in a center
db.seating.find({ center_id: "C601" });

// READ — only available seats
db.seating.find({ availability: "Available" });

// UPDATE — mark as reserved
db.seating.updateOne(
  { seat_id: "SEAT21" },
  { $set: { availability: "Reserved" } }
);

// DELETE
db.seating.deleteOne({ seat_id: "SEAT99" });


// ─────────────────────────────────
// 4.7  CENTERS
// ─────────────────────────────────

// CREATE
db.centers.insertOne({
  center_id:   "C605",
  center_name: "Delhi Examination Center",
  location:    "Delhi",
  capacity:    700,
  contact:     "01122334455"
});

// READ — by location
db.centers.find({ location: "Chennai" });

// UPDATE — increase capacity
db.centers.updateOne(
  { center_id: "C601" },
  { $set: { capacity: 600 } }
);

// DELETE
db.centers.deleteOne({ center_id: "C605" });


// ─────────────────────────────────
// 4.8  EVALUATION
// ─────────────────────────────────

// CREATE
db.evaluation.insertOne({
  eval_id:        "EV806",
  student_id:     "S106",
  exam_id:        "E302",
  marks_assigned: 77
});

// READ — marks for a student
db.evaluation.find({ student_id: "S101" });

// READ — all results for an exam
db.evaluation.find({ exam_id: "E301" });

// UPDATE — revised marks after re-evaluation
db.evaluation.updateOne(
  { eval_id: "EV801" },
  { $set: { marks_assigned: 90 } }
);

// DELETE
db.evaluation.deleteOne({ eval_id: "EV806" });


// ─────────────────────────────────
// 4.9  GRIEVANCES
// ─────────────────────────────────

// CREATE
db.grievances.insertOne({
  grievance_id:  "G004",
  hallticket_no: "HT2026004",
  description:   "Hall ticket not received",
  status:        "Pending"
});

// READ — grievances for a hall ticket
db.grievances.find({ hallticket_no: "HT2026001" });

// READ — all pending grievances
db.grievances.find({ status: "Pending" });

// UPDATE — resolve grievance
db.grievances.updateOne(
  { grievance_id: "G001" },
  { $set: { status: "Resolved" } }
);

// UPDATE — also push resolved grievance into HallTicket document
db.halltickets.updateOne(
  { hallticket_no: "HT2026001" },
  {
    $push: {
      grievances: {
        grievance_id: "G001",
        description:  "Wrong center assigned",
        status:       "Resolved"
      }
    }
  }
);

// DELETE — remove resolved/cancelled grievance
db.grievances.deleteOne({ grievance_id: "G004" });


// ============================================================
// SECTION 5 — AGGREGATION QUERIES
// ============================================================

// --- 5.1 Students registered for GATE 2026 (with names) ---
db.registrations.aggregate([
  { $match: { exam_id: "E301" } },
  {
    $lookup: {
      from:         "students",
      localField:   "student_id",
      foreignField: "student_id",
      as:           "student_info"
    }
  },
  { $unwind: "$student_info" },
  {
    $project: {
      _id: 0,
      reg_id: 1,
      "student_info.name":  1,
      "student_info.email": 1
    }
  }
]);

// --- 5.2 Hall tickets with center details ---
db.halltickets.aggregate([
  {
    $lookup: {
      from:         "centers",
      localField:   "center_id",
      foreignField: "center_id",
      as:           "center_info"
    }
  },
  { $unwind: "$center_info" },
  {
    $project: {
      hallticket_no: 1,
      student_id:    1,
      exam_id:       1,
      seating:       1,
      "center_info.center_name": 1,
      "center_info.location":    1
    }
  }
]);

// --- 5.3 Average marks per exam ---
db.evaluation.aggregate([
  {
    $group: {
      _id:            "$exam_id",
      average_marks:  { $avg: "$marks_assigned" },
      total_students: { $sum: 1 }
    }
  },
  { $sort: { average_marks: -1 } }
]);

// --- 5.4 Total registrations per exam ---
db.registrations.aggregate([
  { $group: { _id: "$exam_id", total_registrations: { $sum: 1 } } },
  { $sort: { total_registrations: -1 } }
]);

// --- 5.5 Top scorer per exam ---
db.evaluation.aggregate([
  { $sort: { exam_id: 1, marks_assigned: -1 } },
  {
    $group: {
      _id:           "$exam_id",
      top_student:   { $first: "$student_id" },
      highest_marks: { $first: "$marks_assigned" }
    }
  }
]);

// --- 5.6 Students with completed payments (full join) ---
db.payments.aggregate([
  { $match: { status: "Completed" } },
  {
    $lookup: {
      from:         "registrations",
      localField:   "reg_id",
      foreignField: "reg_id",
      as:           "reg_info"
    }
  },
  { $unwind: "$reg_info" },
  {
    $lookup: {
      from:         "students",
      localField:   "reg_info.student_id",
      foreignField: "student_id",
      as:           "student_info"
    }
  },
  { $unwind: "$student_info" },
  {
    $project: {
      _id:          0,
      payment_id:   1,
      amount:       1,
      payment_mode: 1,
      "student_info.name":  1,
      "student_info.email": 1
    }
  }
]);

// --- 5.7 All pending / under-review grievances ---
db.grievances.find({ status: { $in: ["Pending", "Under Review"] } });

// --- 5.8 Seats available per center ---
db.seating.aggregate([
  { $group: {
      _id:             "$center_id",
      available_seats: { $sum: { $cond: [{ $eq: ["$availability", "Available"] }, 1, 0] } },
      booked_seats:    { $sum: { $cond: [{ $eq: ["$availability", "Booked"]    }, 1, 0] } }
  }}
]);
