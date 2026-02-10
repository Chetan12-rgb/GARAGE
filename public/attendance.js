// Show today's date
document.getElementById("todayDate").innerText =
    new Date().toISOString().split("T")[0];

// Load employees in table
function loadAttendance() {
    fetch('/employees')
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("attendanceList");
        list.innerHTML = "";   // 🔥 CLEAR OLD DATA

        data.forEach(emp => {
            list.innerHTML += `
              <tr>
                <td>${emp.name}</td>
                <td>${emp.role}</td>
                <td><button class="attendance-btn present-btn"
                    onclick="mark(${emp.id}, 'Present')">Present</button></td>
                <td><button class="attendance-btn absent-btn"
                    onclick="mark(${emp.id}, 'Absent')">Absent</button></td>
              </tr>
            `;
        });
    });
}

function mark(id, status) {
    fetch('/mark-attendance', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            employee_id: id,
            date: new Date().toISOString().split("T")[0],
            status: status
        })
    })
    .then(() => alert("Attendance Marked"));
}

loadAttendance();   // 🔥 CALL FUNCTION
