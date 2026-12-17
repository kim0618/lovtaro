// 참여형 v3 콘셉트 시안 렌더러 (2026-12-16)
// 사용법: node scripts/templates/participation-v3/render-concept.mjs <part.json> <출력 폴더> [table] [intro] [hint]
//   table = A 타로 테이블(기울어진 카드·빛망울·금테·로고·번호 라벨)
//   intro = B 말 거는 첫 화면(별하늘) → 가운데 덱에서 카드가 펼쳐짐 (part.json의 talk 3줄 필요)
//   hint  = C 공개 때 카드마다 힌트 한 줄, 자세한 건 DM (part.json cards[].hint 필요)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, resolve, join } from 'path';
import fs from 'fs'; import os from 'os'; import { execFileSync } from 'child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../..');
const HOME = os.homedir();
const [specPath, outDir, ...flags] = process.argv.slice(2);
const opts = { table: flags.includes('table'), intro: flags.includes('intro'), hint: flags.includes('hint'), cd: Number((flags.find(f => /^cd=\d+$/.test(f)) || 'cd=3').slice(3)) };
const spec = JSON.parse(fs.readFileSync(resolve(specPath), 'utf8'));
for (const c of spec.cards) c.url = pathToFileURL(resolve(ROOT, c.img)).href;
const cb = await import(pathToFileURL(join(ROOT, 'scripts/lib/color-card-back-svg.mjs')).href);
const schemes = spec.schemes && spec.schemes.length === spec.cards.length ? spec.schemes : cb.pickRandomSchemes(spec.cards.length);
const HALO = { navy: 'rgba(70,120,255,.85)', indigo: 'rgba(120,100,255,.85)', plum: 'rgba(170,80,230,.9)', teal: 'rgba(60,200,210,.8)',
  rose: 'rgba(230,70,120,.85)', emerald: 'rgba(60,200,130,.8)', amber: 'rgba(240,170,60,.8)' };
const page_spec = { hook: spec.hook, talk: spec.talk, cards: spec.cards, schemes, halo: schemes.map(k => HALO[k]),
  defs: cb.colorCardBackDefs(), rb: Object.fromEntries(schemes.map(k => [k, cb.colorCardBackSvg(60, 99, 1, k)])) };

let chromium;
for (const base of [ROOT + '/', HOME + '/.claude/tools/calc-runner/']) { try { chromium = createRequire(base)('playwright').chromium; break; } catch {} }
const launch = { args: ['--allow-file-access-from-files'] };
const cache = join(HOME, '.cache/ms-playwright');
if (fs.existsSync(cache)) { const c = fs.readdirSync(cache).filter(d => /^chromium-\d+$/.test(d)).sort().pop(); const exe = c && join(cache, c, 'chrome-linux64/chrome'); if (exe && fs.existsSync(exe)) launch.executablePath = exe; }
const emulib = join(HOME, '.local/emulib');
if (fs.existsSync(emulib)) launch.env = { ...process.env, LD_LIBRARY_PATH: emulib + ':' + (process.env.LD_LIBRARY_PATH || '') };
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(pathToFileURL(join(HERE, 'concept.html')).href);
const TOTAL = await page.evaluate(([s, o]) => init(s, o), [page_spec, opts]);
await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(500);
const T = await page.evaluate(() => T);
const tmp = fs.mkdtempSync(join(os.tmpdir(), 'v3c-'));
fs.mkdirSync(resolve(outDir), { recursive: true });
const n = Math.round(TOTAL * 30);
for (let i = 0; i < n; i++) {
  await page.evaluate(t => render(t), i / 30);
  await page.screenshot({ path: join(tmp, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
}
await browser.close();
let FF = 'ffmpeg';
try { FF = execFileSync('python3', ['-c', 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())']).toString().trim(); } catch {}
const out = join(resolve(outDir), 'reel.mp4');
execFileSync(FF, ['-y', '-nostdin', '-loglevel', 'error', '-framerate', '30', '-i', join(tmp, '%05d.jpg'), '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-maxrate', '9M', '-bufsize', '18M', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', out]);
const keys = [0.4, T.cardsIn + 0.35, T.pick + 0.3, T.cd + 1.2, T.flip + 0.35, (opts.hint ? T.hint + 1.6 : T.names + 0.8), T.end + 1.5].filter(k => k < TOTAL);
execFileSync(FF, ['-y', '-nostdin', '-loglevel', 'error', '-i', out, '-vf', `select='${keys.map(k => `eq(n\\,${Math.round(k * 30)})`).join('+')}',scale=360:-1,tile=${keys.length}x1`, '-frames:v', '1', '-vsync', '0', join(resolve(outDir), 'check.png')]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`✅ ${out} (${TOTAL.toFixed(1)}초, ${JSON.stringify(opts)})`);
