const params = new URLSearchParams(window.location.search);
const jobId = params.get("job");

fetch(`/job-details/${jobId}`)
.then(res => res.json())
.then(data => {

    const job = data.job;
    const parts = data.parts;

    document.getElementById("cust").innerText = job.customer_name;
    document.getElementById("vehicle").innerText = job.car_number;
    document.getElementById("date").innerText = job.date;

    let total = job.labor_charge;

    // First row = Labor
    const table = document.querySelector("table");
    table.innerHTML += `
        <tr>
          <td>1</td>
          <td>Labor Work</td>
          <td>1</td>
          <td>${job.labor_charge}</td>
        </tr>`;

    // Add parts rows
    parts.forEach((p, i) => {
        const amount = p.price * p.qty;
        total += amount;

        table.innerHTML += `
        <tr>
          <td>${i + 2}</td>
          <td>${p.part_name}</td>
          <td>${p.qty}</td>
          <td>${amount}</td>
        </tr>`;
    });

    document.getElementById("total").innerText = total;
});

