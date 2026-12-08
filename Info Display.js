
const yearChart = new Chart(document.getElementById('year-chart'), {
    type: 'line',
    data: {
        labels: ['Yearly Building Data Usage'],
        datasets: [{
            label: 'Power usage (kWh)',
            data: [0]
        }]
    },
    options: {
        responsive: true,
        scales: {
        }
    }
});

export function updateYear(properties) {
    const name = properties.Info.replace(/<[^>]*>/g, '');
    const series = properties['Time Series Power Year'];

    yearChart.data.labels = series ? Object.keys(series) : [name];
    yearChart.data.datasets[0].data = series
    ? Object.values(series).map(Number)
    : [0];
    yearChart.update();
}

const dayChart = new Chart(document.getElementById('day-chart'), {
    type: 'line',
    data: {
        labels: ['Average Daily Building Data Usage'],
        datasets: [{
            label: 'Power usage (kWh)',
            data: [0]
        }]
    },
    options: {
        responsive: true,
        scales: {
        }
    }
});

export function updateDay(properties) {
    const name = properties.Info.replace(/<[^>]*>/g, '');
    const series = properties['Time Series Power Day'];

    dayChart.data.labels = series ? Object.keys(series) : [name];
    dayChart.data.datasets[0].data = series
    ? Object.values(series).map(Number)
    : [0];
    dayChart.update();
}