const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./garage.db", (err) => {
    if (err) console.error(err.message);
    console.log("Connected to Garage Database.");
});

// Create Employees Table
db.run(`CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phone TEXT,
    role TEXT,
    daily_wage REAL,
    join_date TEXT,
    status TEXT
)`);
db.run(`CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER,
    date TEXT,
    status TEXT,
    FOREIGN KEY(employee_id) REFERENCES employees(id)
)`);


// Add Employee
app.post("/add-employee", (req, res) => {
    const { name, phone, role, daily_wage, join_date, status } = req.body;

    db.run(
        `INSERT INTO employees (name, phone, role, daily_wage, join_date, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, phone, role, daily_wage, join_date, status],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Employee added" });
        }
    );
});

// Get Employees
app.get("/employees", (req, res) => {
    db.all("SELECT * FROM employees", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Mark Attendance
app.post("/mark-attendance", (req, res) => {
    const { employee_id, date, status } = req.body;

    db.run(
        `INSERT INTO attendance (employee_id, date, status) VALUES (?, ?, ?)`,
        [employee_id, date, status],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Attendance recorded" });
        }
    );
});

// Get Attendance Summary
app.get("/attendance-summary/:id", (req, res) => {
    const empId = req.params.id;

    db.all(
        `SELECT status, COUNT(*) as count FROM attendance
         WHERE employee_id = ?
         GROUP BY status`,
        [empId],
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        }
    );
});

// Salary Calculation
app.get("/salary/:id", (req, res) => {
    const empId = req.params.id;

    const query = `
        SELECT 
            e.name,
            e.daily_wage,
            SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) as present_days
        FROM employees e
        LEFT JOIN attendance a ON e.id = a.employee_id
        WHERE e.id = ?
    `;

    db.get(query, [empId], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });

        const salary = row.present_days * row.daily_wage;

        res.json({
            name: row.name,
            daily_wage: row.daily_wage,
            present_days: row.present_days,
            total_salary: salary
        });
    });
});

// Customers
db.run(`CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phone TEXT
)`);

// Vehicles
db.run(`CREATE TABLE IF NOT EXISTS vehicles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER,
    car_model TEXT,
    car_number TEXT,
    FOREIGN KEY(customer_id) REFERENCES customers(id)
)`);

// Jobs (Job Card)
db.run(`CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER,
    problem TEXT,
    work_done TEXT,
    labor_charge REAL,
    date TEXT,
    status TEXT,
    FOREIGN KEY(vehicle_id) REFERENCES vehicles(id)
)`);

// Add Customer
app.post("/add-customer", (req, res) => {
    const { name, phone } = req.body;
    db.run(`INSERT INTO customers (name, phone) VALUES (?, ?)`,
        [name, phone],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        });
});

// Add Vehicle
app.post("/add-vehicle", (req, res) => {
    const { customer_id, car_model, car_number } = req.body;
    db.run(`INSERT INTO vehicles (customer_id, car_model, car_number) VALUES (?, ?, ?)`,
        [customer_id, car_model, car_number],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        });
});

// Add Job Card
app.post("/add-job", (req, res) => {
    const { vehicle_id, problem, work_done, labor_charge, date, status } = req.body;

    db.run(`INSERT INTO jobs (vehicle_id, problem, work_done, labor_charge, date, status)
            VALUES (?, ?, ?, ?, ?, ?)`,
        [vehicle_id, problem, work_done, labor_charge, date, status],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Job Created" });
        });
});

db.run(`CREATE TABLE IF NOT EXISTS bills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id INTEGER,
    total_amount REAL,
    date TEXT,
    FOREIGN KEY(job_id) REFERENCES jobs(id)
)`);

app.get("/job-details/:id", (req, res) => {
    const jobId = req.params.id;

    const query = `
        SELECT j.id, j.work_done, j.labor_charge, j.date,
               c.name AS customer_name,
               v.car_model,
               v.car_number
        FROM jobs j
        LEFT JOIN vehicles v ON j.vehicle_id = v.id
        LEFT JOIN customers c ON v.customer_id = c.id
        WHERE j.id = ?
    `;

    db.get(query, [jobId], (err, row) => {
        res.json(row || {});
    });
});




app.get("/jobs", (req,res)=>{
  db.all("SELECT * FROM jobs", [], (err,rows)=>{
    res.json(rows);
  });
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
