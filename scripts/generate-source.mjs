#!/usr/bin/env node
// AltStore Classic 用 source.json を生成する。
//
// 使い方（GitHub Release に IPA を上げたあと）:
//   DOWNLOAD_URL=https://github.com/<user>/<repo>/releases/download/v1.0.0/Shadoreco.ipa \
//   ICON_URL=https://github.com/<user>/<repo>/releases/download/v1.0.0/icon-512.png \
//   VERSION=1.0.0 IPA_PATH=./Shadoreco.ipa \
//   node scripts/generate-source.mjs
//
// 環境変数を省略すると SoBerkelium/shadoreco の v1.0.0 向け source.json ができる。
// IPA_PATH を渡すとファイルサイズを実測して入れる。
import { existsSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const version = process.env.VERSION || '1.0.0';
const downloadURL =
  process.env.DOWNLOAD_URL ||
  'https://github.com/SoBerkelium/shadoreco/releases/download/v1.0.0/Shadoreco.ipa';
const iconURL =
  process.env.ICON_URL ||
  'https://github.com/SoBerkelium/shadoreco/releases/download/v1.0.0/icon-512.png';
const ipaPath = process.env.IPA_PATH || join(root, 'Shadoreco.ipa');
const size = existsSync(ipaPath) ? statSync(ipaPath).size : 0;
const date = process.env.RELEASE_DATE || new Date().toISOString().slice(0, 10);

const source = {
  name: 'シャドレコ',
  identifier: 'dev.pages.pronunciationshadowing.shadoreco.source',
  subtitle: '英語発音シャドーイング',
  description:
    '単語やフレーズを検索すると、その言葉を話しているYouTube動画が出てきます。動画に合わせてシャドーイングして録音すると、発音のフィードバックももらえます。',
  iconURL,
  website: 'https://pronunciation-shadowing.pages.dev',
  tintColor: '#0a84ff',
  apps: [
    {
      name: 'シャドレコ',
      bundleIdentifier: 'dev.pages.pronunciationshadowing.shadoreco',
      developerName: 'So',
      subtitle: '英語発音シャドーイング',
      localizedDescription:
        '単語やフレーズを検索すると、その言葉を話しているYouTube動画が出てきます。動画に合わせてシャドーイングして録音すると、発音のフィードバックももらえます。字幕の単語をタップすれば意味を見て単語帳にも入れられます。',
      iconURL,
      tintColor: '#0a84ff',
      screenshotURLs: [],
      category: 'education',
      versions: [
        {
          version,
          date,
          localizedDescription: '最初のリリース',
          downloadURL,
          size,
          minOSVersion: '16.0',
        },
      ],
      appPermissions: {
        entitlements: [],
        privacy: {
          NSMicrophoneUsageDescription:
            'シャドーイングの録音と発音チェックのためにマイクを使います。',
          NSSpeechRecognitionUsageDescription:
            '録音した声を聞き取って発音をチェックするために音声認識を使います。',
        },
      },
    },
  ],
  news: [],
};

const out = join(root, 'source.json');
writeFileSync(out, JSON.stringify(source, null, 2) + '\n');
console.log(`生成しました: ${out}`);
console.log(`  version=${version} size=${size} downloadURL=${downloadURL}`);
if (size === 0) console.log('  注意: IPAが見つからないため size=0 です。公開前に実測値へ更新してください。');

