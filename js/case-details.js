const reports = JSON.parse(localStorage.getItem("crimeReports")) || [];

const selected = localStorage.getItem("selectedCase");

const report = reports[selected];

document.getElementById("studentName").textContent = report.name;

document.getElementById("crimeType").textContent = report.crime;

document.getElementById("crimeLocation").textContent = report.location;

document.getElementById("crimeDate").textContent = report.date;

document.getElementById("crimeDescription").textContent = report.description;


function saveCase(){

    report.status = document.getElementById("status").value;

    report.assignedOfficer = document.getElementById("assignedOfficer").value;

    report.investigationNotes = document.getElementById("notes").value;

    reports[selected] = report;

    localStorage.setItem("crimeReports", JSON.stringify(reports));

    alert("Case Updated Successfully!");

    window.location.href = "cso-dashboard.html";

}