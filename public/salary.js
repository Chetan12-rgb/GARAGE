function loadEmployees() {
    fetch("/employees")
    .then(res => res.json())
    .then(data => {
        const select = document.getElementById("employeeSelect");
        data.forEach(emp => {
            select.innerHTML += `<option value="${emp.id}">${emp.name}</option>`;
        });
    });
}

function getSalary() {
    const empId = document.getElementById("employeeSelect").value;

    fetch(`/salary/${empId}`)
    .then(res => res.json())
    .then(data => {
        document.getElementById("salaryCard").classList.remove("hidden");

        document.getElementById("empName").innerText = data.name;
        document.getElementById("wage").innerText = data.daily_wage;
        document.getElementById("days").innerText = data.present_days || 0;
        document.getElementById("total").innerText = data.total_salary || 0;
    });
}


loadEmployees();
