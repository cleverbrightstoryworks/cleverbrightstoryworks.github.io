import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const file = resolve('data/prospect-pipeline-template.csv');
const raw = readFileSync(file, 'utf8').replace(/^\uFEFF/, '').trimEnd();
if (!raw) throw new Error('Prospect pipeline CSV is empty.');

function parseCsvLine(line) {
  const fields = [];
  let value = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (quoted && line[i + 1] === '"') {
        value += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === ',' && !quoted) {
      fields.push(value);
      value = '';
    } else {
      value += char;
    }
  }
  if (quoted) throw new Error('CSV contains an unterminated quoted field.');
  fields.push(value);
  return fields;
}

const expected = [
  'organisation', 'sector', 'country', 'city', 'official_website',
  'official_profile', 'source_evidence_url', 'research_date',
  'observed_opportunity', 'proposed_service', 'public_business_contact_route',
  'contact_role_if_public', 'fit_score_0_25', 'opportunity_score_0_20',
  'legitimacy_score_0_15', 'contactability_score_0_15',
  'scope_value_score_0_15', 'timing_score_0_10', 'total_score',
  'priority_band', 'pipeline_stage', 'next_action', 'contact_authorised',
  'contacted_date', 'channel', 'reply_status', 'proposal_status',
  'estimated_proposal_value', 'currency', 'notes'
];

const lines = raw.split(/\r?\n/).filter(line => line.trim() !== '');
const header = parseCsvLine(lines[0]);
if (new Set(header).size !== header.length) throw new Error('CSV header contains duplicate column names.');
if (header.length !== expected.length || header.some((name, index) => name !== expected[index])) {
  throw new Error('CSV columns do not match the approved 30-column pipeline schema.');
}

const allowedStages = new Set([
  'Discovered', 'Researching', 'Qualified', 'Ready for tailored approach',
  'Contacted', 'Engaged', 'Discovery', 'Proposal sent', 'Won', 'Lost', 'Nurture'
]);

for (const [index, line] of lines.slice(1).entries()) {
  const row = parseCsvLine(line);
  if (row.length !== header.length) {
    throw new Error(`Row ${index + 2} has ${row.length} fields; expected ${header.length}.`);
  }
  if (row[22] && !['true', 'false'].includes(row[22].toLowerCase())) {
    throw new Error(`Row ${index + 2}: contact_authorised must be true or false.`);
  }
  if (row[20] && !allowedStages.has(row[20])) {
    throw new Error(`Row ${index + 2}: unknown pipeline_stage "${row[20]}".`);
  }

  const limits = [25, 20, 15, 15, 15, 10];
  const scores = row.slice(12, 18);
  const supplied = scores.filter(value => value.trim() !== '');
  if (supplied.length > 0) {
    if (supplied.length !== limits.length) {
      throw new Error(`Row ${index + 2}: provide all six score components or leave them all blank.`);
    }
    const numeric = scores.map((value, scoreIndex) => {
      const number = Number(value);
      if (!Number.isInteger(number) || number < 0 || number > limits[scoreIndex]) {
        throw new Error(`Row ${index + 2}: score ${header[12 + scoreIndex]} is outside its valid range.`);
      }
      return number;
    });
    const total = numeric.reduce((sum, number) => sum + number, 0);
    if (row[18] !== String(total)) {
      throw new Error(`Row ${index + 2}: total_score must equal the six component scores (${total}).`);
    }
    const band = total >= 80 ? 'A' : total >= 60 ? 'B' : total >= 40 ? 'Nurture/research' : 'Do not prioritise';
    if (row[19] !== band) {
      throw new Error(`Row ${index + 2}: priority_band must be "${band}" for score ${total}.`);
    }
  }
}

console.log(`Prospect pipeline template valid: ${header.length} columns, ${lines.length - 1} data rows.`);
