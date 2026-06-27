// Monthly Crime Reports Chart

const monthlyChart = new Chart(document.getElementById("monthlyChart"), {
    type: "line",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
            label: "Crime Reports",
            data: [12, 19, 10, 15, 22, 18],
            borderColor: "#0A2342",
            backgroundColor: "rgba(10,35,66,0.2)",
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true
            }
        }
    }
});


// Crime Categories Chart

const categoryChart = new Chart(document.getElementById("categoryChart"), {
    type: "doughnut",
    data: {
        labels: ["Theft", "Harassment", "Assault", "Fraud", "Others"],
        datasets: [{
            data: [35, 25, 15, 10, 15],
            backgroundColor: [
                "#0A2342",
                "#F4B400",
                "#2ECC71",
                "#E74C3C",
                "#3498DB"
            ]
        }]
    },
    options: {
        responsive: true
    }
});

// =========================
// Load Student Reports
// =========================

const pending = reports.filter(r => r.status=="Pending").length;

document.getElementById("pendingCases").innerHTML = pending;

const resolved = reports.filter(r => r.status=="Resolved").length;

document.getElementById("resolvedCases").innerHTML = resolved;

const critical = reports.filter(r=>r.severity=="Critical").length;

document.getElementById("criticalCases").innerHTML = critical;

reports.forEach((report,index)=>{

let badge="pending";

if(report.status==="Resolved"){

badge="resolved";

}

else if(report.status==="Investigating"){

badge="review";

}

table.innerHTML += `

<tr>

<td>CR00${index+1}</td>

<td>${report.name}</td>

<td>${report.crime}</td>

<td>${report.location}</td>

<td>

<span class="${badge}">
${report.status}
</span>

</td>

<td>

<button class="view-btn"
onclick="viewCase(${index})">

View

</button>

</td>

</tr>

`;

});

function viewCase(index){

localStorage.setItem("selectedCase",index);

window.location.href="case-details.html";

}