function addCustomer() {
    fetch("/add-customer", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: document.getElementById("custName").value,
            phone: document.getElementById("custPhone").value
        })
    })
    .then(res => res.json())
    .then(data => alert("Customer ID: " + data.id));
}

function addVehicle() {
    fetch("/add-vehicle", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            customer_id: document.getElementById("custId").value,
            car_model: document.getElementById("carModel").value,
            car_number: document.getElementById("carNumber").value
        })
    })
    .then(res => res.json())
    .then(data => alert("Vehicle ID: " + data.id));
}

function addJob() {
    fetch("/add-job", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            vehicle_id: document.getElementById("vehId").value,
            problem: document.getElementById("problem").value,
            work_done: document.getElementById("work").value,
            labor_charge: document.getElementById("labor").value,
            date: document.getElementById("date").value,
            status: document.getElementById("status").value
        })
    })
    .then(res => res.json())
    .then(() => alert("Job Card Created"));
}
