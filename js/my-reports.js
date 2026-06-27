const reports = JSON.parse(localStorage.getItem("crimeReports")) || [];

const table = document.getElementById("reportTable");

reports.forEach(report => {

let statusClass = "";

if(report.status === "Pending")
statusClass = "pending";

else if(report.status === "Resolved")
statusClass = "resolved";

else
statusClass = "review";

table.innerHTML += `

<tr>

<td>${report.name}</td>

<td>${report.crime}</td>

<td>${report.location}</td>

<td>${report.date}</td>

<td>

<span class="${statusClass}">
${report.status}
</span>

</td>

</tr>

`;

});