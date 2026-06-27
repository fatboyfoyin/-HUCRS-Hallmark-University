const reports =
JSON.parse(localStorage.getItem("crimeReports")) || [];

const table =
document.getElementById("wardenTable");

reports.forEach(report=>{

table.innerHTML += `

<tr>

<td>${report.name}</td>

<td>${report.crime}</td>

<td>${report.location}</td>

<td>

<span class="pending">

${report.status}

</span>

</td>

<td>

<button class="view-btn">

View

</button>

</td>

</tr>

`;

});