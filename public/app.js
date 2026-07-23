const statusLabels = {
  operational: { label: 'Operacional', icon: '●' },
  degraded: { label: 'Desempenho degradado', icon: '▲' },
  maintenance: { label: 'Em manutenção', icon: '⚙' },
  offline: { label: 'Indisponível', icon: '■' }
};

const legendList = document.getElementById('legend-list');
const servicesList = document.getElementById('services-list');
const lastUpdated = document.getElementById('last-updated');
const serviceCount = document.getElementById('service-count');
const summaryText = document.getElementById('summary-text');

function formatDate(date) {
  return new Date(date).toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short'
  });
}

function renderLegend() {
  const entries = Object.entries(statusLabels);
  legendList.innerHTML = entries
    .map(([key, value]) => `<li><strong>${value.icon} ${value.label}</strong> — ${key}</li>`)
    .join('');
}

function renderServices(services) {
  if (!services.length) {
    servicesList.innerHTML = '<div class="error-state">Nenhum serviço encontrado.</div>';
    return;
  }

  serviceCount.textContent = services.length;
  lastUpdated.textContent = formatDate(new Date());

  servicesList.innerHTML = services
    .map((service) => {
      const statusMeta = statusLabels[service.status] || statusLabels.offline;
      const incidentsMarkup = service.incidents?.length
        ? `<ul class="incident-list">${service.incidents
            .map(
              (incident) => `
                <li class="incident-item">
                  <div class="incident-title">${incident.title}</div>
                  <div class="incident-date">${formatDate(incident.date)}</div>
                  <div class="incident-description">${incident.description}</div>
                </li>`
            )
            .join('')}</ul>`
        : '<p class="incident-description">Sem incidentes recentes registrados.</p>';

      return `
        <article class="service-card" aria-label="${service.name}">
          <div class="service-header">
            <div>
              <h3 class="service-title">${service.name}</h3>
              <p class="service-description">${service.description}</p>
            </div>
            <span class="service-status ${service.status}">
              <span aria-hidden="true">${statusMeta.icon}</span>
              <span>${statusMeta.label}</span>
            </span>
          </div>
          <div class="service-metrics">
            <div class="metric-item">
              <span>Disponibilidade</span>
              <span class="metric-value">${service.availability.toFixed(2)}%</span>
            </div>
            <div class="metric-item">
              <span>Estado</span>
              <span class="metric-value">${statusMeta.label}</span>
            </div>
          </div>
          <div class="incidents">
            <h3>Histórico de incidentes</h3>
            ${incidentsMarkup}
          </div>
        </article>`;
    })
    .join('');
}

async function loadServices() {
  try {
    const response = await fetch('services.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error('Falha ao carregar o arquivo de serviços.');
    }

    const data = await response.json();
    renderServices(data.services || []);
    summaryText.textContent = 'A Nimbus Tecnologia mantém a operação monitorada com foco em estabilidade e resposta rápida.';
  } catch (error) {
    servicesList.innerHTML = `<div class="error-state">Não foi possível carregar os dados dos serviços. Tente novamente mais tarde.</div>`;
    summaryText.textContent = 'Não foi possível carregar o resumo dos serviços neste momento.';
    console.error(error);
  }
}

renderLegend();
loadServices();
