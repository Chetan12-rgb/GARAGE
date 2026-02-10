document.getElementById("empForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const employee = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        role: document.getElementById("role").value,
        daily_wage: document.getElementById("wage").value,
        join_date: document.getElementById("joinDate").value,
        status: document.getElementById("status").value
    };

    fetch("/add-employee", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(employee)
    })
    .then(res => res.json())
    .then(data => {
        alert("Employee Added");
        loadEmployees();
    });
});

function loadEmployees() {
    fetch("/employees")
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("empTable");
        table.innerHTML = `
            <tr>
                <th>Name</th><th>Phone</th><th>Role</th>
                <th>Daily Wage</th><th>Join Date</th><th>Status</th>
            </tr>`;

        data.forEach(emp => {
            table.innerHTML += `
                <tr>
                    <td>${emp.name}</td>
                    <td>${emp.phone}</td>
                    <td>${emp.role}</td>
                    <td>${emp.daily_wage}</td>
                    <td>${emp.join_date}</td>
                    <td>${emp.status}</td>
                </tr>`;
        });
    });
}

loadEmployees();
