const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function getFilePath(entity) {
  return path.join(DATA_DIR, `${entity}.json`);
}

function readData(entity) {
  try {
    const filePath = getFilePath(entity);
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    throw new Error(`Failed to read ${entity}: ${err.message}`);
  }
}

function writeData(entity, data) {
  try {
    const filePath = getFilePath(entity);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    throw new Error(`Failed to write ${entity}: ${err.message}`);
  }
}

module.exports = { readData, writeData, getFilePath };
