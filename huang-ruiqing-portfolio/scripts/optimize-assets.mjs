import { spawn } from 'node:child_process';
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ffmpeg = 'ffmpeg';
const imageExts = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function walk(dir, ignoredDir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (path.resolve(fullPath) === path.resolve(ignoredDir)) return [];
        return walk(fullPath, ignoredDir);
      }
      return imageExts.has(path.extname(entry.name).toLowerCase()) ? [fullPath] : [];
    }),
  );
  return files.flat();
}

function runFfmpeg(input, output, maxWidth = 1600) {
  const scale = `scale='min(${maxWidth},iw)':-2`;
  return new Promise((resolve, reject) => {
    const child = spawn(
      ffmpeg,
      ['-y', '-hide_banner', '-loglevel', 'error', '-i', input, '-vf', scale, '-quality', '78', output],
      { stdio: 'inherit' },
    );
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}: ${input}`));
    });
  });
}

async function convertTree(sourceDir, outputDir) {
  const files = await walk(sourceDir, outputDir);
  let originalBytes = 0;
  let optimizedBytes = 0;

  for (const file of files) {
    const relative = path.relative(sourceDir, file);
    const parsed = path.parse(relative);
    const output = path.join(outputDir, parsed.dir, `${parsed.name}.webp`);
    await mkdir(path.dirname(output), { recursive: true });
    await runFfmpeg(file, output);
    originalBytes += (await stat(file)).size;
    optimizedBytes += (await stat(output)).size;
  }

  return { count: files.length, originalBytes, optimizedBytes };
}

async function convertSingle(input, output) {
  await mkdir(path.dirname(output), { recursive: true });
  await runFfmpeg(input, output);
}

const jobs = [
  {
    source: path.join(root, 'src', 'assets', 'projects'),
    output: path.join(root, 'src', 'assets', 'optimized', 'projects'),
  },
  {
    source: path.join(root, 'source-assets', 'public-originals'),
    output: path.join(root, 'public', 'assets', 'optimized'),
  },
];

await convertSingle(
  path.join(root, 'src', 'assets', '封面.jpg'),
  path.join(root, 'src', 'assets', 'optimized', '封面.webp'),
);

for (const job of jobs) {
  const result = await convertTree(job.source, job.output);
  const saved = 1 - result.optimizedBytes / result.originalBytes;
  console.log(
    `${path.relative(root, job.source)}: ${result.count} images, ${(result.originalBytes / 1024 / 1024).toFixed(2)}MB -> ${(result.optimizedBytes / 1024 / 1024).toFixed(2)}MB (${Math.round(saved * 100)}% smaller)`,
  );
}
