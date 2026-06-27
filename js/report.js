document.getElementById("crimeForm").addEventListener("submit", function(e){

    e.preventDefault();

    let reports = JSON.parse(localStorage.getItem("crimeReports")) || [];

    const report = {

    id: "HUCRMS-" + String(reports.length + 1).padStart(4,"0"),

    name: document.getElementById("name").value,

    matric: document.getElementById("matric").value,

    department: document.getElementById("department").value,

    level: document.getElementById("level").value,

    hostel: document.getElementById("hostel").value,

    crime: document.getElementById("crime").value,

    severity: document.getElementById("severity").value,

    location: document.getElementById("location").value,

    witness: document.getElementById("witness").value,

    suspect: document.getElementById("suspect").value,

    evidence: document.getElementById("evidence").value,

    date: document.getElementById("date").value,

    time: document.getElementById("time").value,

    description: document.getElementById("description").value,

    status: "Pending",

    assignedOfficer: "CSO",

    currentStage: "Submitted",

    deanDecision: "",

    investigationNotes: "",

    lastUpdated: new Date().toLocaleString(),

    history: [

        "Report Submitted"

    ]

};

});
