import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { personal } from '../src/data/personal.ts';
import { experience } from '../src/data/experience.ts';
import { education, certifications } from '../src/data/education.ts';
import { skillPages } from '../src/data/skills.ts';
import { tools } from '../src/data/tools.ts';

const projectDirectory = resolve('src/content/projects');
const projects = readdirSync(projectDirectory)
  .filter((name) => name.endsWith('.md'))
  .sort()
  .map((name) => {
    const source = readFileSync(resolve(projectDirectory, name), 'utf8');
    const frontMatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
    const fields = frontMatter?.[1] ?? '';
    const readScalar = (key) => fields.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.replace(/^['"]|['"]$/g, '').trim() ?? '';
    return { title: readScalar('title'), description: readScalar('description'), stage: readScalar('stage') };
  })
  .filter((project) => project.stage !== 'capability')
  .slice(0, 6);

const data = {
  personal,
  experience,
  education,
  certifications,
  projects,
  skills: skillPages.map(({ title, description }) => ({ title, description })),
  tools,
};

const pythonPath = [resolve('tmp/pdf-libs'), process.env.PYTHONPATH].filter(Boolean).join(process.platform === 'win32' ? ';' : ':');
const result = spawnSync(process.env.PYTHON || 'python', ['scripts/build-resume-pdf.py'], {
  cwd: process.cwd(),
  encoding: 'utf8',
  input: JSON.stringify(data),
  env: { ...process.env, PYTHONPATH: pythonPath },
});

if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
