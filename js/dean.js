const reports = JSON.parse(localStorage.getItem("crimeReports")) || [];

const table = document.getElementById("deanTable");

reports.forEach((report, index) => {

    if(report.severity === "High" || report.severity === "Critical"){

        table.innerHTML += `

        <tr>

        <td>CR00${index+1}</td>

        <td>${report.name}</td>

        <td>${report.crime}</td>

        <td>${report.severity}</td>

        <td>${report.status}</td>

        <td>

        <button class="view-btn">

        Review

        </button>

        </td>

        </tr>

        `;

    }

});
// =======================
// MONTHLY CASES CHART
// =======================

const deanChart = document.getElementById("deanChart");

new Chart(deanChart, {

    type: "line",

    data: {

        labels: ["Jan","Feb","Mar","Apr","May","Jun"],

        datasets: [{

            label: "Cases",

            data: [12,18,15,22,27,20],

            borderColor: "#0A2342",

            backgroundColor: "rgba(244,180,0,0.2)",

            fill: true,

            tension: .4

        }]

    },

    options: {

        responsive:true,

        plugins:{
            legend:{
                display:false
            }
        }

    }

});


// =======================
// DISCIPLINARY CHART
// =======================

const disciplineChart = document.getElementById("disciplineChart");

new Chart(disciplineChart,{

    type:"doughnut",

    data:{

        labels:[
            "Warning",
            "Suspension",
            "Expulsion",
            "Community Service"
        ],

        datasets:[{

            data:[40,20,10,30],

            backgroundColor:[
                "#0A2342",
                "#F4B400",
                "#4CAF50",
                "#E53935"
            ]

        }]

    },

    options:{

        responsive:true

    }

});