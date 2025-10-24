document.addEventListener("DOMContentLoaded", () => {

    // Real-time electricity usage chart
    const realTimeUsageCanvas = document.getElementById("realTimeUsageChart");
    if (realTimeUsageCanvas) {
        new Chart(realTimeUsageCanvas, {
            type: "bar",
            data: {
                labels: ["Delhi", "Mumbai", "Bengaluru", "Chennai", "Kolkata"],
                datasets: [{
                    label: "Electricity Usage (MW)",
                    data: [500, 600, 450, 400, 350],
                    backgroundColor: [
                        'rgba(255,99,132,0.7)',
                        'rgba(54,162,235,0.7)',
                        'rgba(255,206,86,0.7)',
                        'rgba(75,192,192,0.7)',
                        'rgba(153,102,255,0.7)'
                    ],
                    borderColor: [
                        'rgba(255,99,132,1)',
                        'rgba(54,162,235,1)',
                        'rgba(255,206,86,1)',
                        'rgba(75,192,192,1)',
                        'rgba(153,102,255,1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                animation: {
                    duration: 1500,
                    easing: 'easeOutBounce'
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }

    // Electricity downtime chart
    const downtimeCanvas = document.getElementById("downtimeChart");
    if (downtimeCanvas) {
        new Chart(downtimeCanvas, {
            type: "line",
            data: {
                labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
                datasets: [
                    { label: "Delhi", data: [5, 6, 7, 5], borderColor: "red", fill: false, tension: 0.4 },
                    { label: "Mumbai", data: [3, 4, 5, 3], borderColor: "blue", fill: false, tension: 0.4 },
                    { label: "Bengaluru", data: [4, 3, 5, 4], borderColor: "green", fill: false, tension: 0.4 },
                    { label: "Chennai", data: [2, 3, 4, 3], borderColor: "orange", fill: false, tension: 0.4 },
                    { label: "Kolkata", data: [3, 2, 4, 3], borderColor: "purple", fill: false, tension: 0.4 }
                ]
            },
            options: {
                responsive: true,
                animation: {
                    duration: 1500,
                    easing: 'easeOutBounce'
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }

});
