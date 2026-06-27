// ===============================
// HUCRMS DATABASE
// ===============================

let reports = JSON.parse(localStorage.getItem("crimeReports")) || [];

function saveReports() {
    localStorage.setItem("crimeReports", JSON.stringify(reports));
}

function getReports() {
    return reports;
}

function addReport(report) {
    reports.push(report);
    saveReports();
}

function updateReport(index, updatedReport) {
    reports[index] = updatedReport;
    saveReports();
}

function deleteReport(index) {
    reports.splice(index,1);
    saveReports();
}