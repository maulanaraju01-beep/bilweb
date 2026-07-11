// Reusable ChartJS configurations for SMART FISHERMAN dashboard
const SM_Charts = {
  createCatchChart(ctx, darkTheme = false) {
    const gridColor = darkTheme ? 'rgba(255, 255, 255, 0.08)' : 'rgba(36, 91, 255, 0.05)';
    const textColor = darkTheme ? '#94A3B8' : '#475569';

    return new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Yellowfin Tuna (kg)',
            data: [650, 720, 800, 510, 950, 1100],
            backgroundColor: '#245BFF',
            borderRadius: 6,
          },
          {
            label: 'Red Snapper (kg)',
            data: [310, 450, 390, 420, 510, 580],
            backgroundColor: '#35D6FF',
            borderRadius: 6,
          },
          {
            label: 'Shrimp & Others (kg)',
            data: [200, 180, 250, 300, 290, 320],
            backgroundColor: '#2ECC71',
            borderRadius: 6,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: textColor,
              font: { family: 'Poppins', size: 11 }
            }
          },
          tooltip: {
            padding: 12,
            backgroundColor: darkTheme ? '#1e293b' : '#ffffff',
            titleColor: darkTheme ? '#ffffff' : '#0f172a',
            bodyColor: darkTheme ? '#e2e8f0' : '#475569',
            borderColor: 'rgba(36, 91, 255, 0.1)',
            borderWidth: 1,
            shadowColor: 'rgba(0,0,0,0.1)',
            usePointStyle: true,
          }
        },
        scales: {
          x: {
            grid: { color: 'transparent' },
            ticks: { color: textColor, font: { family: 'Poppins', size: 10 } }
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { family: 'Poppins', size: 10 } }
          }
        }
      }
    });
  },

  createWeatherForecastChart(ctx, labels, tempData, waveData, darkTheme = false) {
    const gridColor = darkTheme ? 'rgba(255, 255, 255, 0.08)' : 'rgba(36, 91, 255, 0.05)';
    const textColor = darkTheme ? '#94A3B8' : '#475569';

    return new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Temperature (°C)',
            data: tempData,
            borderColor: '#F4B400',
            backgroundColor: 'rgba(244, 180, 0, 0.1)',
            borderWidth: 2,
            fill: true,
            yAxisID: 'yTemp',
            tension: 0.4
          },
          {
            label: 'Wave Height (m)',
            data: waveData,
            borderColor: '#245BFF',
            backgroundColor: 'rgba(36, 91, 255, 0.05)',
            borderWidth: 2.5,
            fill: true,
            yAxisID: 'yWave',
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: textColor, font: { family: 'Poppins', size: 11 } }
          }
        },
        scales: {
          x: {
            grid: { color: 'transparent' },
            ticks: { color: textColor, font: { family: 'Poppins', size: 10 } }
          },
          yTemp: {
            type: 'linear',
            position: 'left',
            grid: { color: gridColor },
            ticks: { color: textColor, font: { family: 'Poppins', size: 10 } },
            title: { display: true, text: 'Temperature (°C)', color: textColor }
          },
          yWave: {
            type: 'linear',
            position: 'right',
            grid: { drawOnChartArea: false },
            ticks: { color: textColor, font: { family: 'Poppins', size: 10 } },
            title: { display: true, text: 'Wave Height (m)', color: textColor }
          }
        }
      }
    });
  },

  createFinanceDoughnut(ctx, categories, amounts, darkTheme = false) {
    const textColor = darkTheme ? '#94A3B8' : '#475569';

    return new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: categories,
        datasets: [{
          data: amounts,
          backgroundColor: ['#245BFF', '#2ECC71', '#F4B400', '#EA4335', '#35D6FF', '#94A3B8'],
          borderWidth: darkTheme ? 2 : 1,
          borderColor: darkTheme ? '#1e293b' : '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: textColor,
              boxWidth: 12,
              font: { family: 'Poppins', size: 11 }
            }
          }
        },
        cutout: '65%'
      }
    });
  },

  createInvestmentGrowthChart(ctx, darkTheme = false) {
    const gridColor = darkTheme ? 'rgba(255, 255, 255, 0.08)' : 'rgba(36, 91, 255, 0.05)';
    const textColor = darkTheme ? '#94A3B8' : '#475569';

    return new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Portfolio Value (IDR)',
          data: [25000000, 25000000, 35000000, 35000000, 45000000, 50850000],
          borderColor: '#2ECC71',
          backgroundColor: 'rgba(46, 204, 113, 0.1)',
          fill: true,
          tension: 0.3,
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { color: 'transparent' },
            ticks: { color: textColor, font: { family: 'Poppins', size: 10 } }
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              color: textColor,
              font: { family: 'Poppins', size: 10 },
              callback: function(value) {
                return 'Rp ' + (value / 1000000) + 'M';
              }
            }
          }
        }
      }
    });
  }
};
