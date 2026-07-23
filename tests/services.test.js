const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const servicesPath = path.join(__dirname, '..', 'public', 'services.json');
const allowedStatuses = ['operational', 'degraded', 'maintenance', 'offline'];

function isValidIsoDate(value) {
  return !Number.isNaN(Date.parse(value));
}

test('O arquivo services.json existe', () => {
  assert.equal(fs.existsSync(servicesPath), true);
});

test('O JSON possui uma lista de serviços', () => {
  const raw = fs.readFileSync(servicesPath, 'utf8');
  const data = JSON.parse(raw);

  assert.ok(Array.isArray(data.services));
  assert.ok(data.services.length > 0);
});

test('Todos os serviços possuem campos obrigatórios válidos', () => {
  const raw = fs.readFileSync(servicesPath, 'utf8');
  const data = JSON.parse(raw);
  const services = data.services;

  const seenIds = new Set();

  for (const service of services) {
    assert.ok(service.id, 'id obrigatório');
    assert.ok(service.name, 'nome obrigatório');
    assert.ok(service.description, 'descrição obrigatória');
    assert.ok(service.status, 'status obrigatório');
    assert.ok(allowedStatuses.includes(service.status), 'status inválido');
    assert.ok(!seenIds.has(service.id), 'id duplicado');
    seenIds.add(service.id);

    assert.equal(typeof service.availability, 'number');
    assert.ok(service.availability >= 0 && service.availability <= 100);
  }
});

test('Os incidentes possuem estrutura válida', () => {
  const raw = fs.readFileSync(servicesPath, 'utf8');
  const data = JSON.parse(raw);

  for (const service of data.services) {
    assert.ok(Array.isArray(service.incidents));

    for (const incident of service.incidents) {
      assert.ok(incident.title, 'título do incidente obrigatório');
      assert.ok(incident.date, 'data do incidente obrigatória');
      assert.ok(incident.description, 'descrição do incidente obrigatória');
      assert.ok(isValidIsoDate(incident.date), 'data ISO inválida');
    }
  }
});
