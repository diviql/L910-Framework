const { randomUUID } = require('crypto');

const EXPERIMENT_NAMES = ['Титрование кислоты', 'Синтез эфира', 'Хроматография', 'Определение pH', 'Электролиз'];
const EQUIPMENT_ITEMS = ['бюретка', 'колба', 'спектрофотометр', 'микроскоп', 'pH-метр', 'центрифуга'];
const LAB_ROOMS = ['Лаб-101', 'Лаб-205', 'Лаб-310', 'Химлаб-1', 'Биолаб-2'];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(startYear = 2020, endYear = 2024) {
  const year = startYear + Math.floor(Math.random() * (endYear - startYear + 1));
  const month = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
  const day = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');
  return `${day}/${month}/${year}`;
}

function randomDateTime() {
  const date = randomDate();
  const h = String(Math.floor(Math.random() * 24)).padStart(2, '0');
  const m = String(Math.floor(Math.random() * 60)).padStart(2, '0');
  const s = String(Math.floor(Math.random() * 60)).padStart(2, '0');
  return `${date}, ${h}:${m}:${s}`;
}

function randomExperiment() {
  const eqCount = 2 + Math.floor(Math.random() * 2);
  const equipment = [];
  for (let i = 0; i < eqCount; i++) {
    const e = randomItem(EQUIPMENT_ITEMS);
    if (!equipment.includes(e)) equipment.push(e);
  }
  return {
    id: randomUUID(),
    name: randomItem(EXPERIMENT_NAMES),
    duration: 30 + Math.floor(Math.random() * 90),
    isCompleted: Math.random() > 0.5,
    equipment: equipment.length ? equipment : [randomItem(EQUIPMENT_ITEMS)],
    datePerformed: randomDateTime()
  };
}

function randomEquipment() {
  const roomCount = 1 + Math.floor(Math.random() * 2);
  const labRooms = [];
  for (let i = 0; i < roomCount; i++) {
    const r = randomItem(LAB_ROOMS);
    if (!labRooms.includes(r)) labRooms.push(r);
  }
  return {
    id: randomUUID(),
    name: randomItem(EQUIPMENT_ITEMS),
    quantity: 1 + Math.floor(Math.random() * 5),
    isAvailable: Math.random() > 0.3,
    labRooms: labRooms.length ? labRooms : [randomItem(LAB_ROOMS)],
    lastCalibration: randomDate(2022, 2024)
  };
}

module.exports = { randomExperiment, randomEquipment };
