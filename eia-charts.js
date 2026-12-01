/**
 * EIA STORYTELLING · Interactive Charts with Chart.js
 * Visualizaciones analíticas para el Caso Emprendimientos Inmobiliarios Arenales S.A.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Gráficos si el canvas existe en la página
  initCmmChart();
  initEfficiencyChart();
  initCostStructureChart();
  initIaMetricsChart();
});

/* 1. Radar o Barras de Madurez CMM (Fase 1) */
function initCmmChart() {
  const ctx = document.getElementById('chartCmmMadurez');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [
        'Recepción Info',
        'Validación Adm.',
        'Gestión Contractual',
        'Facturación',
        'Cobranzas',
        'Seguimiento Venc.'
      ],
      datasets: [
        {
          label: 'Nivel Actual CMM (Relevado)',
          data: [1, 1, 1, 2, 1, 1],
          backgroundColor: 'rgba(220, 38, 38, 0.7)',
          borderColor: '#DC2626',
          borderWidth: 1.5,
          borderRadius: 6
        },
        {
          label: 'Nivel Meta CMM (Proyecto Syntra)',
          data: [3, 3, 3, 3, 3, 3],
          backgroundColor: 'rgba(169, 83, 53, 0.25)',
          borderColor: '#A95335',
          borderWidth: 2,
          borderDash: [5, 5],
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          min: 0,
          max: 5,
          ticks: {
            stepSize: 1,
            callback: function(val) {
              const labels = ['Nivel 0', 'Nivel 1 (Inicial)', 'Nivel 2 (Repetible)', 'Nivel 3 (Definido)', 'Nivel 4 (Gestionado)', 'Nivel 5 (Optimizado)'];
              return labels[val] || val;
            }
          },
          grid: { color: 'rgba(0,0,0,0.06)' }
        },
        x: {
          grid: { display: false }
        }
      },
      plugins: {
        legend: {
          position: 'top',
          labels: { font: { family: 'Montserrat', size: 12, weight: 600 } }
        },
        tooltip: {
          callbacks: {
            afterBody: function(context) {
              if (context[0].label === 'Facturación' && context[0].datasetIndex === 0) {
                return 'Nota: Supera Nivel 1 solo por la secuencia rígida que impone Tango Gestión, no por procedimientos internos.';
              }
            }
          }
        }
      }
    }
  });
}

/* 2. Frontera Eficiente y Dominancia (Fase 3) */
function initEfficiencyChart() {
  const ctx = document.getElementById('chartFronteraEficiente');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Frontera Eficiente (Línea de Óptimos)',
          data: [
            { x: 72.025, y: 65.9, name: 'Microsoft 365 (Power Platform)' },
            { x: 78.500, y: 72.2, name: 'Webdox CLM (Recomendada)' }
          ],
          showLine: true,
          borderColor: '#A95335',
          borderWidth: 2.5,
          borderDash: [6, 4],
          backgroundColor: 'transparent',
          pointRadius: 0
        },
        {
          label: 'Alternativas Evaluadas',
          data: [
            { x: 76.288, y: 53.4, name: 'Tango (Axoft + TFactura)', status: 'Estrictamente Dominada por Microsoft 365' },
            { x: 84.855, y: 64.8, name: 'Calipso (Visma)', status: 'Estrictamente Dominada por Webdox' },
            { x: 72.025, y: 65.9, name: 'Microsoft 365 (Power Platform)', status: 'Frontera Eficiente (Menor Costo)' },
            { x: 78.500, y: 72.2, name: 'Webdox CLM', status: 'Frontera Eficiente (Mayor Cumplimiento: 72,2%)' }
          ],
          backgroundColor: function(context) {
            const item = context.raw;
            if (!item) return '#A95335';
            if (item.name.includes('Webdox')) return '#16A34A'; // Verde destacado
            if (item.name.includes('Microsoft')) return '#2563EB'; // Azul
            return '#DC2626'; // Rojo dominadas
          },
          pointRadius: 9,
          pointHoverRadius: 12
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          title: {
            display: true,
            text: 'Costo Total a 3 años (en miles USD) · Menos es mejor',
            font: { family: 'Montserrat', size: 12, weight: 600 }
          },
          min: 68,
          max: 88,
          grid: { color: 'rgba(0,0,0,0.06)' }
        },
        y: {
          title: {
            display: true,
            text: 'Cumplimiento Ponderado Matriz RFP (%) · Más es mejor',
            font: { family: 'Montserrat', size: 12, weight: 600 }
          },
          min: 45,
          max: 80,
          grid: { color: 'rgba(0,0,0,0.06)' }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: function(context) {
              const d = context.raw;
              if (d.name) {
                return `${d.name}: Cumplimiento ${d.y}% | Costo: USD ${d.x * 1000} (${d.status || ''})`;
              }
              return '';
            }
          }
        }
      }
    }
  });
}

/* 3. Desglose de Costo: Base Ineludible vs Decisión (Fase 3 & 5) */
function initCostStructureChart() {
  const ctx = document.getElementById('chartEstructuraCostos');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'Costo Común / Base (Tango ERP, M365, Consultoría, Servidores)',
        'Inversión Específica Webdox CLM (Puesta en marcha + Suscripción 3 años)'
      ],
      datasets: [{
        data: [38070, 40430],
        backgroundColor: ['#64748B', '#A95335'],
        hoverBackgroundColor: ['#475569', '#92442B'],
        borderWidth: 2,
        borderColor: '#FFFFFF'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { family: 'Montserrat', size: 11 } }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const val = context.raw;
              const total = 78500;
              const pct = ((val / total) * 100).toFixed(1);
              return ` ${context.label}: USD ${val.toLocaleString()} (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

/* 4. Métricas de IA Generativa (Fase 4) */
function initIaMetricsChart() {
  const ctx = document.getElementById('chartIaMetricas');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: [
        'Campos Propuestos Correctamente (97,6%)',
        'Errores Silenciosos Caso C-04 (1,6%)',
        'Errores Declarados / Abstención Segura (0,8%)'
      ],
      datasets: [{
        data: [123, 2, 1],
        backgroundColor: ['#16A34A', '#DC2626', '#D97706'],
        borderWidth: 2,
        borderColor: '#FFFFFF'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { family: 'Montserrat', size: 11 } }
        }
      }
    }
  });
}
