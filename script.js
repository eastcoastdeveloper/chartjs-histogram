const rawData = [
  5, 7, 3, 8, 10, 6, 9, 4, 12, 15, 10, 14, 18, 20, 22, 21, 25, 28, 26, 30, 30,
  32, 34, 35, 38, 40, 41, 42, 39, 37,
];

// Step 1: Decide bin size
const binSize = 5;
const minVal = Math.min(...rawData);
const maxVal = Math.max(...rawData);

// Step 2: Create bins
const bins = [];
for (
  let start = Math.floor(minVal / binSize) * binSize;
  start <= maxVal;
  start += binSize
) {
  bins.push({ range: `${start} - ${start + binSize - 1}`, count: 0 });
}

// Step 3: Count values in each bin
rawData.forEach((value) => {
  const binIndex = Math.floor((value - minVal) / binSize);
  bins[binIndex].count++;
});

// Step 4: Extract labels & counts
const labels = bins.map((b) => b.range);
const counts = bins.map((b) => b.count);

// Step 5: Render with Chart.js
const ctx = document.getElementById('histogramChart').getContext('2d');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: labels,
    datasets: [
      {
        label: 'Frequency',
        data: counts,
        backgroundColor: 'rgba(75, 192, 192, 0.7)',
        borderColor: 'rgb(75, 192, 192)',
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      x: {
        title: { display: true, text: 'Value Range' },
      },
      y: {
        beginAtZero: true,
        title: { display: true, text: 'Count' },
        ticks: { precision: 0 },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.formattedValue} items`,
        },
      },
      title: {
        display: true,
        text: 'Histogram',
      },
    },
  },
});
