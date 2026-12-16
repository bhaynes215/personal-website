import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';

const issues = [];
const read = file => readFileSync(file, 'utf8');
const site = JSON.parse(read('content/site.json'));
for (const [field, value] of Object.entries(site)) {
  if (!value.trim()) issues.push('content/site.json — add ' + field);
  else if (field === 'resume' && value.startsWith('/') && !existsSync('public' + value)) {
    issues.push('content/site.json — missing public' + value);
  }
}
for (const file of readdirSync('content', { recursive: true }).sort()) {
  if (!file.endsWith('.md')) continue;
  const path = 'content/' + file;
  const source = read(path);
  const meta = parse(source.split('---')[1]);
  if (meta.draft) {
    console.log('Unpublished draft · ' + path);
    continue;
  }
  if (!meta.title) issues.push(path + ' — add title');
  if (file.startsWith('journal/') && !meta.date) issues.push(path + ' — add date');
  if (file.startsWith('projects/') && !meta.summary) issues.push(path + ' — add summary');
  for (const [, label] of source.matchAll(/\{\{(.+?)\}\}/g)) issues.push(path + ' — ' + label);
  for (const [, asset] of source.matchAll(/\]\((\/media\/[^)]+)\)/g)) {
    if (!existsSync('public' + asset)) issues.push(path + ' — missing public' + asset);
  }
}
console.log(issues.join('\n'));
console.log(issues.length + ' open content items');
if (issues.length && process.argv.includes('--strict')) process.exitCode = 1;
