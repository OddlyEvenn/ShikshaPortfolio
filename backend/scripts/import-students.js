const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const connectDB = require('../src/db');
const School = require('../src/models/School');
const Class = require('../src/models/Class');
const Student = require('../src/models/Student');

// Load .env from backend folder
dotenv.config({ path: path.join(__dirname, '../.env') });

const CSV_FILES = [
  { className: '7A', fileName: '7A.csv' },
  { className: '7B', fileName: '7B.csv' }
];

const parseCsvLine = (line) => {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
      continue;
    }

    current += char;
  }

  result.push(current);
  return result.map(value => value.trim());
};

const parseCsv = (content) => {
  const lines = content
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return [];
  }

  const headers = parseCsvLine(lines[0]).map(h => h.toLowerCase());
  const rollIndex = headers.indexOf('roll_no');
  const nameIndex = headers.indexOf('name');

  if (rollIndex === -1 || nameIndex === -1) {
    throw new Error('CSV headers must include Roll_No and Name');
  }

  return lines.slice(1).map(line => {
    const columns = parseCsvLine(line);
    return {
      rollNo: columns[rollIndex],
      name: columns[nameIndex]
    };
  }).filter(row => row.rollNo && row.name);
};

const getDefaultSchoolId = async () => {
  let school = await School.findOne({ name: 'SVP School' });
  if (!school) {
    school = new School({ name: 'SVP School' });
    await school.save();
  }
  return school._id;
};

const getOrCreateClass = async (name, schoolId) => {
  let schoolClass = await Class.findOne({ name, schoolId });
  if (!schoolClass) {
    schoolClass = new Class({ name, schoolId });
    await schoolClass.save();
  }
  return schoolClass;
};

const importCsvForClass = async ({ className, fileName }, schoolId, projectRoot) => {
  const filePath = path.join(projectRoot, fileName);
  if (!fs.existsSync(filePath)) {
    throw new Error(`CSV not found: ${filePath}`);
  }

  const content = fs.readFileSync(filePath, 'utf8');
  const rows = parseCsv(content);
  const classDoc = await getOrCreateClass(className, schoolId);

  let created = 0;
  let skipped = 0;

  for (const row of rows) {
    const exists = await Student.findOne({ classId: classDoc._id, rollNo: row.rollNo });
    if (exists) {
      skipped += 1;
      continue;
    }

    const student = new Student({
      name: row.name,
      rollNo: row.rollNo,
      classId: classDoc._id
    });
    await student.save();
    created += 1;
  }

  return { created, skipped, total: rows.length };
};

const run = async () => {
  try {
    await connectDB();
    const projectRoot = path.resolve(__dirname, '../../');
    const schoolId = await getDefaultSchoolId();

    for (const file of CSV_FILES) {
      const result = await importCsvForClass(file, schoolId, projectRoot);
      console.log(`${file.className}: imported ${result.created}, skipped ${result.skipped}, total ${result.total}`);
    }

    console.log('Student import complete.');
    process.exit(0);
  } catch (error) {
    console.error('Import failed:', error.message);
    process.exit(1);
  }
};

run();
