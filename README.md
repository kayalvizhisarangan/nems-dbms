# 🎓 National Examination Management System (NEMS)
### NoSQL Database Design using MongoDB

> Submitted by:
> - Nithyasree M — 3122245001104
> - Kayalvizhi S — 3122245001076
> - Mohanapriya K — 3122245001093
>
> **B.E Computer Science and Engineering**
> SSN College of Engineering, Kalavakkam – 603 110

---

## 📌 Overview

The **National Examination Management System (NEMS)** is a document-oriented NoSQL database designed to manage the complete lifecycle of large-scale national-level examinations such as NEET, JEE, GATE, and SAT.

The system handles:
- Student Registration
- Exam Scheduling
- Hall Ticket Generation
- Seating Allocation
- Evaluation & Results
- Grievance Handling

---

## 🗂️ Project Structure

```
NEMS-Exam-Management-System/
│
├── README.md                  ← Project overview (this file)
├── NEMS_Report.pdf            ← Full project report
├── ER_Diagram.png             ← Entity Relationship Diagram
├── Architecture_Diagram.png   ← Conceptual Architecture Diagram
├── MongoDB_Queries.js         ← All CRUD + Aggregation queries
│
├── Collections/               ← Sample JSON data for each collection
│   ├── students.json
│   ├── exams.json
│   ├── registrations.json
│   ├── payments.json
│   ├── halltickets.json
│   ├── seating.json
│   ├── centers.json
│   ├── evaluation.json
│   └── grievances.json
│
└── Screenshots/               ← MongoDB Compass screenshots
    ├── 01_create_database.png
    ├── 02_insert_documents.png
    ├── 03_hallticket_embedded_seating.png
    ├── 04_update_grievance_status.png
    ├── 05_delete_student.png
    └── 06_all_collections.png
```

---

## 🗄️ Collections Summary

| Collection      | Primary Key     | Key Relationships              |
|-----------------|-----------------|-------------------------------|
| Students        | student_id      | Referenced by Registrations   |
| Exams           | exam_id         | Referenced by Registrations   |
| Registrations   | reg_id          | Links Students ↔ Exams        |
| Payments        | payment_id      | References Registrations      |
| HallTickets     | hallticket_no   | Embeds Seating + Grievances   |
| Seating         | seat_id         | References Centers            |
| Centers         | center_id       | Referenced by Seating & HT    |
| Evaluation      | eval_id         | References Students & Exams   |
| Grievances      | grievance_id    | References HallTickets        |

---

## 🔗 Relationships & Cardinality

| Relationship              | Type  | Description                                       |
|---------------------------|-------|--------------------------------------------------|
| Student → Registration    | 1:N   | A student can register for multiple exams        |
| Registration → Payment    | 1:1   | One payment per registration                     |
| Registration → HallTicket | 1:1   | One hall ticket per confirmed registration       |
| HallTicket → Seating      | 1:1   | Each hall ticket gets a unique seat              |
| Seating → Center          | M:1   | Many seats belong to one center                  |
| Exam → Evaluation         | 1:N   | One exam has many evaluation records             |
| HallTicket → Grievance    | 1:N   | A candidate can raise multiple grievances        |

---

## 🧩 Embedding vs Referencing Strategy

| Relationship            | Strategy    | Reason                                          |
|-------------------------|-------------|------------------------------------------------|
| Student – Registration  | Embedding   | Frequently accessed together                   |
| Registration – Payment  | Embedding   | Tightly coupled with registration confirmation |
| HallTicket – Seating    | Embedding   | Needed immediately during exam verification    |
| HallTicket – Grievance  | Embedding   | Linked directly to participation records       |
| Exam – Evaluation       | Referencing | Dataset grows large; stored independently      |
| Seating – Center        | Referencing | Centers reused across multiple examinations    |

---

## 🚀 How to Run

### Prerequisites
- [MongoDB](https://www.mongodb.com/try/download/community) installed
- MongoDB Shell (`mongosh`) or MongoDB Compass

### Steps

1. **Start MongoDB**
   ```bash
   mongod
   ```

2. **Open MongoDB Shell**
   ```bash
   mongosh
   ```

3. **Run the queries file**
   ```bash
   load("MongoDB_Queries.js")
   ```

   Or copy-paste sections from `MongoDB_Queries.js` directly into the shell.

4. **Import JSON collections (optional)**
   ```bash
   mongoimport --db NEMS_DB --collection students    --file Collections/students.json    --jsonArray
   mongoimport --db NEMS_DB --collection exams       --file Collections/exams.json       --jsonArray
   mongoimport --db NEMS_DB --collection registrations --file Collections/registrations.json --jsonArray
   mongoimport --db NEMS_DB --collection payments    --file Collections/payments.json    --jsonArray
   mongoimport --db NEMS_DB --collection halltickets --file Collections/halltickets.json --jsonArray
   mongoimport --db NEMS_DB --collection seating     --file Collections/seating.json     --jsonArray
   mongoimport --db NEMS_DB --collection centers     --file Collections/centers.json     --jsonArray
   mongoimport --db NEMS_DB --collection evaluation  --file Collections/evaluation.json  --jsonArray
   mongoimport --db NEMS_DB --collection grievances  --file Collections/grievances.json  --jsonArray
   ```

---

## 📚 Technologies Used

- **Database:** MongoDB (NoSQL, Document-Oriented)
- **Tools:** MongoDB Compass, MongoDB Shell (mongosh)
- **Design:** ER Modelling, Relational Mapping, Hybrid Embedding + Referencing

---

## ✅ Features

- Schema validation on all collections
- Unique indexes on primary keys and contact fields
- Embedded seating details inside HallTickets for fast exam-day verification
- Embedded grievances inside HallTickets for transparent dispute tracking
- Aggregation pipelines for analytics (top scorer, average marks, registration count)
- `mongoimport`-ready JSON files for all 9 collections
