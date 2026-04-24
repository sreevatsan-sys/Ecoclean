let reports = [];

// Navigation
function showSection(sectionId) {
    let sections = document.querySelectorAll("section");
    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(sectionId).classList.add("active");

    if (sectionId === "admin") {
        displayReports();
    }
}

// Submit Report
document.getElementById("reportForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let category = document.getElementById("category").value;
    let location = document.getElementById("location").value;
    let description = document.getElementById("description").value;

    let report = {
        id: Date.now(),
        category,
        location,
        description,
        status: "Pending"
    };

    reports.push(report);

    alert("Report Submitted Successfully!");

    this.reset();
    updateStats();
});

// Display Reports in Admin
function displayReports() {
    let reportList = document.getElementById("reportList");
    reportList.innerHTML = "";

    reports.forEach(report => {
        let div = document.createElement("div");
        div.className = "report-card";
        div.innerHTML = `
            <h4>${report.category}</h4>
            <p><b>Location:</b> ${report.location}</p>
            <p>${report.description}</p>
            <p>Status: ${report.status}</p>
            <button onclick="resolveReport(${report.id})">Mark Resolved</button>
        `;
        reportList.appendChild(div);
    });
}

// Resolve Report
function resolveReport(id) {
    let report = reports.find(r => r.id === id);
    if (report) {
        report.status = "Resolved";
        displayReports();
        updateStats();
    }
}

// Update Statistics
function updateStats() {
    let total = reports.length;
    let resolved = reports.filter(r => r.status === "Resolved").length;
    let active = total - resolved;

    document.getElementById("stats").innerHTML = `
        <p>Total Reports: ${total}</p>
        <p>Active Issues: ${active}</p>
        <p>Resolved Issues: ${resolved}</p>
    `;
}

// Initial load
updateStats();
showSection("home");
