#!/usr/bin/env node
// ウェブサイト側（../pronunciation-shadowing-site/index.html）の最新版を
// アプリの www/index.html にコピーする。サイトを更新したらこれを実行してから
// `npx cap sync ios` すること。
import { copyFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, '..', 'pronunciation-shadowing-site', 'index.html');
const dst = join(root, 'www', 'index.html');

if (!existsSync(src)) {
  console.error(`見つかりません: ${src}`);
  console.error('GitHub上など、サイト側フォルダがない環境では www/index.html を直接更新してください。');
  process.exit(1);
}
copyFileSync(src, dst);
console.log(`コピーしました: ${src} -> ${dst} (${statSync(dst).size} bytes)`);
