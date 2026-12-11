const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validSchedule, validDateSchedules } = require('../backend/src/common/validation');
const { nowArgentinaParts } = require('../backend/src/common/dates');

test('acepta más de 35 franjas semanales si no se superponen', () => {
  const schedule = Array.from({ length: 36 }, (_, index) => ({
    weekday: Math.floor(index / 6),
    start: `${String((index % 6) * 2).padStart(2, '0')}:00`,
    end: `${String((index % 6) * 2 + 1).padStart(2, '0')}:00`,
  }));
  assert.equal(validSchedule(schedule), true);
});

test('acepta más de 10 franjas para una fecha si no se superponen', () => {
  const tomorrow = new Date(`${nowArgentinaParts().date}T12:00:00Z`);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  const date = tomorrow.toISOString().slice(0, 10);
  const intervals = Array.from({ length: 12 }, (_, index) => ({
    start: `${String(index * 2).padStart(2, '0')}:00`,
    end: `${String(index * 2 + 1).padStart(2, '0')}:00`,
  }));
  assert.equal(validDateSchedules([{ date, intervals }]), true);
});
