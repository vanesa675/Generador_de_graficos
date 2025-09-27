let chartInstance = null;

document.getElementById("uploadForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const response = await fetch("/upload", {
        method: "POST",
        body: formData
    });

    if (response.ok) {
        const data = await response.json();

        // Si ya hay un gráfico previo, destruirlo
        if (chartInstance) {
            chartInstance.destroy();
        }

        // Dibujar gráfico con Chart.js
        const ctx = document.getElementById('chartjsChart').getContext('2d');
        chartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Valores',
                    data: data.values,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                    hoverBackgroundColor: 'rgba(255, 99, 132, 0.7)'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true },
                    datalabels: {
                        color: '#333',
                        anchor: 'end',
                        align: 'top',
                        font: { weight: 'bold' }
                    }
                },
                animation: {
                    duration: 1200,
                    easing: 'easeOutBounce'
                },
                scales: {
                    y: { beginAtZero: true }
                }
            },
            plugins: [ChartDataLabels]
        });
    } else {
        alert("Error al procesar el archivo.");
    }
});

// Botón limpiar gráfico y archivo
document.getElementById("clearButton").addEventListener("click", () => {
    // Si existe un gráfico, destruirlo
    if (chartInstance) {
        chartInstance.destroy();
        chartInstance = null;
    }

    // Resetear todo el formulario (incluye el input file)
    const form = document.getElementById("uploadForm");
    if (form) {
        form.reset();
    }

    // Mensaje opcional bonito con SweetAlert
    Swal.fire({
        icon: "info",
        title: "Formulario limpio",
        text: "Se eliminó el archivo cargado y el gráfico.",
        confirmButtonColor: "#2196f3"
    });
});


// Botón descargar gráfico
document.getElementById("downloadButton").addEventListener("click", () => {
    if (chartInstance) {
        const link = document.createElement("a");
        link.href = chartInstance.toBase64Image();
        link.download = "grafico.png";
        link.click();
    } else {
        alert("Primero genera un gráfico antes de descargar.");
    }
});
