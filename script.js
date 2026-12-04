// Temperature History Graph
const temperatureCtx = document.getElementById("temperatureChart");

const temperatureChart = new Chart(temperatureCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Temperature (°C)",
            data: [],
            borderColor: "#20834b",
            backgroundColor: "rgba(32, 131, 75, 0.12)",
            borderWidth: 3,
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: false
            }
        }
    }
});

// Humidity History Graph
const humidityCtx = document.getElementById("humidityChart");

const humidityChart = new Chart(humidityCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Humidity (%)",
            data: [],
            borderColor: "#2196F3",
            backgroundColor: "rgba(33, 150, 243, 0.12)",
            borderWidth: 3,
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: false
            }
        }
    }
});

// pH History Graph
const phCtx = document.getElementById("phChart");

const phChart = new Chart(phCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "pH Level",
            data: [],
            borderColor: "#9C27B0",
            backgroundColor: "rgba(156, 39, 176, 0.12)",
            borderWidth: 3,
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: false
            }
        }
    }
});

// TDS History Graph
const tdsCtx = document.getElementById("tdsChart");

const tdsChart = new Chart(tdsCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "TDS (ppm)",
            data: [],
            borderColor: "#FF9800",
            backgroundColor: "rgba(255, 152, 0, 0.12)",
            borderWidth: 3,
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: false
            }
        }
    }
});

// Update All Graphs
function updateCharts(time) {

    const temperature = parseFloat(
        document.getElementById("temperature-value").textContent
    );

    const humidity = parseFloat(
        document.getElementById("humidity-value").textContent
    );

    const ph = parseFloat(
        document.getElementById("ph-value").textContent
    );

    const tds = parseFloat(
        document.getElementById("tds-value").textContent
    );

    const charts = [
        { chart: temperatureChart, value: temperature },
        { chart: humidityChart, value: humidity },
        { chart: phChart, value: ph },
        { chart: tdsChart, value: tds }
    ];

    charts.forEach(item => {
        item.chart.data.labels.push(time);
        item.chart.data.datasets[0].data.push(item.value);

        if (item.chart.data.labels.length > 10) {
            item.chart.data.labels.shift();
            item.chart.data.datasets[0].data.shift();
        }

        item.chart.update();
    });
}

function updateTemperature() {
    const temperature = (23 + Math.random() * 8).toFixed(1);

    const temperatureElement = document.getElementById("temperature-value");
const status = document.getElementById("temperature-status");

if (!temperatureElement || !status) return;

temperatureElement.textContent = temperature + " °C";

    if (temperature > 28) {
        status.textContent = "🔴 Alert";
    } else {
        status.textContent = "🟢 Normal";
    }

}

// Update every 3 seconds
setInterval(updateTemperature, 3000);
// Automatic Humidity Update
function updateHumidity() {
    const humidity = Math.floor(35 + Math.random() * 50);

    const humidityElement = document.getElementById("humidity-value");
const status = document.getElementById("humidity-status");

if (!humidityElement || !status) return;

humidityElement.textContent = humidity + " %";

    if (humidity < 40 || humidity > 75) {
        status.textContent = "🔴 Alert";
    } else {
        status.textContent = "🟢 Normal";
    }

}

// Update every 3 seconds
setInterval(updateHumidity, 3000);
// Automatic pH Update
function updatePH() {
    const ph = (5.0 + Math.random() * 2.5).toFixed(1);

    const phElement = document.getElementById("ph-value");
const status = document.getElementById("ph-status");

if (!phElement || !status) return;

phElement.textContent = ph;

    if (ph < 5.5 || ph > 6.8) {
        status.textContent = "🔴 Alert";
    } else {
        status.textContent = "🟢 Normal";
    }
}

// Update every 3 seconds
setInterval(updatePH, 3000);
// Automatic TDS Update
function updateTDS() {
    const tds = Math.floor(650 + Math.random() * 350);

    const tdsElement = document.getElementById("tds-value");
const status = document.getElementById("tds-status");

if (!tdsElement || !status) return;

tdsElement.textContent = tds + " ppm";

    if (tds < 750 || tds > 900) {
        status.textContent = "🔴 Alert";
    } else {
        status.textContent = "🟢 Normal";
    }
}

// Update every 3 seconds
setInterval(updateTDS, 3000);
// Automatic Water Pump Status
function updatePumpStatus() {
    const pump = document.getElementById("pump-status");

    if (pump.textContent.includes("ON")) {
        pump.textContent = "● OFF";
        pump.className = "status-off";
    } else {
        pump.textContent = "● ON";
        pump.className = "status-on";
    }
}

setInterval(updatePumpStatus, 5000);
// Automatic Grow Lights Status
function updateLightsStatus() {
    const lights = document.getElementById("lights-status");

    if (lights.textContent.includes("ON")) {
        lights.textContent = "● OFF";
        lights.className = "status-off";
    } else {
        lights.textContent = "● ON";
        lights.className = "status-on";
    }
}

setInterval(updateLightsStatus, 7000);
// Automatic Exhaust Fan Status
function updateFanStatus() {
    const fan = document.getElementById("fan-status");

    if (fan.textContent.includes("ON")) {
        fan.textContent = "● OFF";
        fan.className = "status-off";
    } else {
        fan.textContent = "● ON";
        fan.className = "status-on";
    }
}

setInterval(updateFanStatus, 9000);
// Automatic Sensor History Update
function updateSensorHistory() {
    const table = document.getElementById("history-table");
    const time = new Date().toLocaleTimeString();

    const temperature = document.getElementById("temperature-value").textContent;
    const humidity = document.getElementById("humidity-value").textContent;
    const ph = document.getElementById("ph-value").textContent;
    const tds = document.getElementById("tds-value").textContent;

    const newRow = table.querySelector("tbody").insertRow(0);

    newRow.innerHTML = `
        <td>${time}</td>
        <td>${temperature}</td>
        <td>${humidity}</td>
        <td>${ph}</td>
        <td>${tds}</td>
    `;

    // Keep only the latest 10 readings
const rows = table.querySelectorAll("tbody tr");

if (rows.length > 10) {
    rows[rows.length - 1].remove();
}

// Update graphs with every new history reading
updateCharts(time);
}

setInterval(updateSensorHistory, 10000);
// Live Camera Connection
async function startCamera() {
    const video = document.getElementById("camera-feed");
    const message = document.getElementById("camera-message");

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        video.srcObject = stream;
        message.textContent = "🟢 Camera Connected";
    } catch (error) {
        message.textContent = "⚠️ Camera not connected or permission denied.";
        console.log("Camera Error:", error);
    }
}

startCamera();
// Smart Combined Alarm System
function updateAlarmDisplay() {
    const temperature = parseFloat(
        document.getElementById("temperature-value").textContent
    );

    const humidity = parseFloat(
        document.getElementById("humidity-value").textContent
    );

    const ph = parseFloat(
        document.getElementById("ph-value").textContent
    );

    const tds = parseFloat(
        document.getElementById("tds-value").textContent
    );

    const alerts = [];

    if (temperature > 28) {
        alerts.push("⚠️ Temperature is too high!");
    }

    if (humidity > 75) {
        alerts.push("⚠️ Humidity is too high!");
    } else if (humidity < 40) {
        alerts.push("⚠️ Humidity is too low!");
    }

    if (ph < 5.5) {
        alerts.push("⚠️ pH level is too low!");
    } else if (ph > 6.8) {
        alerts.push("⚠️ pH level is too high!");
    }

    if (tds > 900) {
        alerts.push("⚠️ TDS level is too high!");
    } else if (tds < 750) {
        alerts.push("⚠️ TDS level is too low!");
    }

    const alarm = document.getElementById("alarm-message");
    if (!alarm) return;

    if (alerts.length > 0) {
        alarm.innerHTML = alerts.map(alert => `<p>${alert}</p>`).join("");
    } else {
        alarm.innerHTML = "<p>🟢 All systems are working normally.</p>";
    }
}

setInterval(updateAlarmDisplay, 1000);
// Download Sensor History as CSV
function downloadHistory() {
    const table = document.getElementById("history-table");
    const rows = table.querySelectorAll("tr");

    let csv = [];

    rows.forEach(row => {
        const cells = row.querySelectorAll("th, td");

        const rowData = Array.from(cells).map(cell => {
            return '"' + cell.textContent.trim().replace(/"/g, '""') + '"';
        });

        csv.push(rowData.join(","));
    });

    const csvFile = new Blob(
        [csv.join("\n")],
        { type: "text/csv;charset=utf-8;" }
    );

    const link = document.createElement("a");
    const url = URL.createObjectURL(csvFile);

    link.href = url;
    link.download = "Aeroponics-Sensor-History.csv";
    link.click();

    URL.revokeObjectURL(url);
}

document.getElementById("download-history").addEventListener(
    "click",
    downloadHistory
);
// Dynamic System Overview
function updateSystemOverview() {

    // Count active devices
    const pump = document.getElementById("pump-status");
    const lights = document.getElementById("lights-status");
    const fan = document.getElementById("fan-status");

    const devices = [pump, lights, fan];

    const activeDevices = devices.filter(device =>
        device && device.textContent.includes("ON")
    ).length;

    document.getElementById("overview-devices").textContent =
        activeDevices + " / 3";

    // Check camera connection
    const video = document.getElementById("camera-feed");

    const cameraConnected = video &&
        video.srcObject &&
        video.srcObject.getVideoTracks().some(
            track => track.readyState === "live"
        );

    document.getElementById("overview-camera").textContent =
        cameraConnected ? "Live" : "Offline";
}

setInterval(updateSystemOverview, 1000);
// Active Sidebar Menu Highlight

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});
// Live Digital Clock

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    const date = now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    document.getElementById("current-time").textContent = time;
    document.getElementById("current-date").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);