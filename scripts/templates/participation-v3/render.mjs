// 참여형 v3 릴스 렌더러 (2026-12-15 시안)
// 사용법: node scripts/templates/participation-v3/render.mjs <part.json> <배경: 테이블 사진(.png/.jpg) 또는 오프닝 영상(.mp4)> <출력 폴더>
//   사진이면 11.6초(오프닝 없음, 카드 0.3초 등장·카운트다운 1.8~6.8), 영상이면 14초
// 흐름(14초): 0~2.6 실사 카드 펼치기 + 훅 → 2.7 흐린 실사 배경 위로 뒷면 3장·번호 → 4.2~9.2 카운트다운 5→1
//            → 9.2 차례로 공개 → 10.1 카드명 → 11.4 끝장 "번호 댓글 → DM" + "① 팔로우 ② 번호 댓글"
// 배경(실사 오프닝·흐린 배경)은 ffmpeg가 만들고, 카드·글자는 HTML을 투명 PNG로 찍어 위에 얹는다.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, resolve, join } from 'path';
import fs from 'fs'; import os from 'os'; import { execFileSync } from 'child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../..');
const HOME = os.homedir();
const [specPath, openPath, outDir] = process.argv.slice(2).map(p => resolve(p));
if (!specPath || !openPath || !outDir) { console.error('사용법: render.mjs <part.json> <오프닝.mp4> <출력 폴더>'); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
for (const c of spec.cards) c.url = pathToFileURL(resolve(ROOT, c.img)).href;

const cb = await import(pathToFileURL(join(ROOT, 'scripts/lib/color-card-back-svg.mjs')).href);
const schemes = spec.schemes && spec.schemes.length === spec.cards.length ? spec.schemes : cb.pickRandomSchemes(spec.cards.length);
const HALO = { navy: 'rgba(70,120,255,.85)', indigo: 'rgba(120,100,255,.85)', plum: 'rgba(170,80,230,.9)', teal: 'rgba(60,200,210,.8)',
  rose: 'rgba(230,70,120,.85)', emerald: 'rgba(60,200,130,.8)', amber: 'rgba(240,170,60,.8)' };
const page_spec = { hook: spec.hook, cards: spec.cards, schemes, halo: schemes.map(k => HALO[k]),
  defs: cb.colorCardBackDefs(), rb: Object.fromEntries(schemes.map(k => [k, cb.colorCardBackSvg(60, 99, 1, k)])) };

let FF = 'ffmpeg';
try { FF = execFileSync('python3', ['-c', 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())']).toString().trim(); } catch {}
const ff = args => execFileSync(FF, ['-y', '-nostdin', '-loglevel', 'error', ...args]);
const BASE = /(^|\/)base$/.test(openPath);              // 'base' = v2와 같은 벨벳 배경(HTML이 그림), 오프닝 없음
const STILL = BASE || /\.(png|jpe?g|webp)$/i.test(openPath);   // 사진 한 장이면 오프닝 없이 사진 배경
const TOTAL = STILL ? 11.6 : 14.0, OPEN_USE = 2.4, XF = 2.5;
const tmp = fs.mkdtempSync(join(os.tmpdir(), 'part-v3-'));
fs.mkdirSync(outDir, { recursive: true });

if (BASE) {
  ff(['-f', 'lavfi', '-i', `color=c=black:s=1080x1920:r=30:d=${TOTAL}`, '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', join(tmp, 'bg.mp4')]);
} else if (STILL) {
  // 1) 배경: 테이블 사진 한 장(아주 느린 확대 + 약한 필름 입자). 흐리게 하지 않는다: 사진이 실물감을 맡는다
  ff(['-loop', '1', '-t', String(TOTAL), '-i', openPath, '-vf',
    'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,eq=brightness=-0.04,' +
    `zoompan=z='1.0+0.00012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,noise=alls=4:allf=t,format=yuv420p`,
    '-c:v', 'libx264', '-crf', '16', join(tmp, 'bg.mp4')]);
} else {
// 1) 배경 영상: 실사 오프닝(1080 업스케일·색보정·필름 입자) → 마지막 장면을 흐리고 남보라 톤으로 눌러 남은 시간 배경
const grade = 'scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,eq=contrast=1.04:saturation=1.06,colorbalance=rs=0.03:bs=-0.02';
ff(['-i', openPath, '-vf', `trim=0:${OPEN_USE},setpts=PTS-STARTPTS,${grade},tpad=stop_mode=clone:stop_duration=0.6,fps=30,format=yuv420p`,
  '-c:v', 'libx264', '-crf', '16', join(tmp, 'open.mp4')]);
ff(['-sseof', '-0.05', '-i', join(tmp, 'open.mp4'), '-frames:v', '1', join(tmp, 'last.png')]);
ff(['-loop', '1', '-t', String(TOTAL - XF + 0.5), '-i', join(tmp, 'last.png'), '-vf',
  'crop=ih*9/16*0.55:ih*0.55:0:0,scale=1080:1920,gblur=sigma=30,eq=brightness=-0.12:saturation=0.9,colorbalance=rs=-0.05:bs=0.10:rm=-0.03:bm=0.06,' +
  `zoompan=z='1.04+0.0004*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,format=yuv420p`,
  '-c:v', 'libx264', '-crf', '16', join(tmp, 'rest.mp4')]);
ff(['-i', join(tmp, 'open.mp4'), '-i', join(tmp, 'rest.mp4'), '-filter_complex',
  `[0:v][1:v]xfade=transition=fade:duration=0.5:offset=${XF},trim=0:${TOTAL},noise=alls=5:allf=t,format=yuv420p[v]`,
  '-map', '[v]', '-c:v', 'libx264', '-crf', '16', join(tmp, 'bg.mp4')]);
}

// 2) 카드·글자 오버레이(투명 PNG 연속)
let chromium;
for (const base of [ROOT + '/', HOME + '/.claude/tools/calc-runner/']) { try { chromium = createRequire(base)('playwright').chromium; break; } catch {} }
const launch = { args: ['--allow-file-access-from-files'] };
const cache = join(HOME, '.cache/ms-playwright');
if (fs.existsSync(cache)) { const c = fs.readdirSync(cache).filter(d => /^chromium-\d+$/.test(d)).sort().pop(); const exe = c && join(cache, c, 'chrome-linux64/chrome'); if (exe && fs.existsSync(exe)) launch.executablePath = exe; }
const emulib = join(HOME, '.local/emulib');
if (fs.existsSync(emulib)) launch.env = { ...process.env, LD_LIBRARY_PATH: emulib + ':' + (process.env.LD_LIBRARY_PATH || '') };
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(pathToFileURL(join(HERE, 'participation-v3.html')).href);
await page.evaluate(s => init(s), page_spec);
await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
await page.evaluate(() => fitNames());
if (BASE) await page.evaluate(() => { const b = document.getElementById('bg'); b.style.display = 'block'; const l = document.createElement('div'); l.id = 'light'; b.after(l); document.getElementById('shade').style.display = 'none'; });
if (STILL) await page.evaluate(() => Object.assign(T, { cardsIn: 0.3, cd: 1.8, flip: 6.8, names: 7.7, end: 9.0, total: 11.6 }));
const n = Math.round(TOTAL * 30);
for (let i = 0; i < n; i++) {
  await page.evaluate(t => render(t), i / 30);
  await page.screenshot({ path: join(tmp, 'o' + String(i).padStart(5, '0') + '.png'), omitBackground: true });
}
await browser.close();

// 3) 합성
ff(['-i', join(tmp, 'bg.mp4'), '-framerate', '30', '-i', join(tmp, 'o%05d.png'), '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
  '-filter_complex', '[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]', '-map', '[v]', '-map', '2:a', '-shortest',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-maxrate', '9M', '-bufsize', '18M', '-c:a', 'aac', '-b:a', '128k',
  '-movflags', '+faststart', join(outDir, 'reel.mp4')]);
// 검수용 프레임 묶음
const keys = STILL ? [0.2, 1.2, 3.0, 5.8, 7.3, 8.5, 10.5] : [0.3, 1.8, 3.2, 5.5, 8.5, 10.5, 12.5];
ff(['-i', join(outDir, 'reel.mp4'), '-vf', `select='${keys.map(k => `eq(n\\,${Math.round(k * 30)})`).join('+')}',scale=360:-1,tile=${keys.length}x1`, '-frames:v', '1', '-vsync', '0', join(outDir, 'check.png')]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`✅ ${outDir}/reel.mp4 (${TOTAL}초, 뒷면 ${schemes.join('/')}) + check.png`);
