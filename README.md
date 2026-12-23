# シャドレコ（AltStore Classic向けiPhoneアプリ）

ウェブサイト版シャドレコ（https://pronunciation-shadowing.pages.dev 、単一HTML）を
Capacitorで包んだiPhoneアプリ。AltStore Classicで配るための**未署名IPA**を、
GitHub ActionsのmacOSランナーで無料ビルドする構成。

- appId / bundleIdentifier: `dev.pages.pronunciationshadowing.shadoreco`
- appName: シャドレコ
- バージョン: 1.0.0（`package.json` と Xcodeプロジェクトの `MARKETING_VERSION` の両方）
- 対応OS: iOS 16.0以降（Capacitor 9の要件）
- 署名: しない。AltStore Classicがインストール時に各ユーザーのApple IDで再署名する。
  有料のApple Developerアカウントは不要。ただし無料Apple IDでは7日ごとに更新が必要で、
  同時にサイドロードできるアプリは3つまで。

## 構成

| パス | 内容 |
|---|---|
| `www/index.html` | アプリ本体（ウェブサイト版の単一HTMLのコピー） |
| `assets/icon.png.b64` | 1024×1024 アイコンのbase64テキスト（リポジトリにバイナリを置かないため。CIで `assets/icon.png` に復元し、iOSアイコン/スプラッシュと512pxアイコンを生成） |
| `ios/` | Capacitorが生成したXcodeプロジェクト（Swift Package Manager方式、CocoaPods不要） |
| `.github/workflows/build-ipa.yml` | macOSランナーで未署名IPAをビルドするワークフロー |
| `scripts/sync-www.mjs` | サイト側の最新HTMLを `www/` にコピー |
| `scripts/generate-source.mjs` | AltStore用 `source.json` を生成 |
| `source.json` | 生成済み（SoBerkelium/shadoreco の v1.0.0 Release向け。sizeはIPAビルド後に実測値へ更新） |

`ios/App/App/Info.plist` には録音・発音チェック用に
`NSMicrophoneUsageDescription` と `NSSpeechRecognitionUsageDescription` を入れてある。
`source.json` の `appPermissions.privacy` も同じ文言にしてある
（AltStoreはIPA内の宣言とsource.jsonの宣言が一致しないとインストールを拒否するため、
片方だけ変えないこと）。

## サイトを更新したら

```sh
node scripts/sync-www.mjs   # ../pronunciation-shadowing-site/index.html を www/ へ
npx cap sync ios
```

バージョンを上げる場合は `package.json` の `version` と
`ios/App/App.xcodeproj/project.pbxproj` の `MARKETING_VERSION`（2か所）を揃える。

## IPAのビルド（GitHub Actions）

1. このフォルダをGitHubリポジトリ（SoBerkelium/shadoreco、public）にpushする。PNG等のバイナリはpush対象外（`.gitignore` 済み）。
2. Actionsタブ →「Build unsigned IPA (AltStore Classic)」→ Run workflow
   （または `v1.0.0` のようなタグをpush）。
3. ワークフローがやること:
   `npm ci` → アイコン復元＋`capacitor-assets generate --ios` → `npx cap sync ios` → `xcodebuild`（`CODE_SIGNING_ALLOWED=NO`）→
   `Payload/` に `.app` を入れてzipし `Shadoreco.ipa` 化 →
   `source.json` 生成（sizeは実測、downloadURLはそのリポジトリのReleaseを指す）→
   `Shadoreco.ipa`・`source.json`・`icon-512.png` をアーティファクト `Shadoreco-ipa` としてアップロード。

## AltStoreで配る手順（残作業）

1. このフォルダを SoBerkelium/shadoreco にpushする（バイナリ除外、push対象一覧は別途用意）。
2. ActionsでIPAをビルドする（Run workflow、version 1.0.0 / release_tag v1.0.0）。
3. GitHub Release（タグ `v1.0.0`）を作り、アーティファクトの `Shadoreco.ipa` と
   `icon-512.png` の両方を添付する（`source.json` の downloadURL / iconURL が
   このReleaseを指すため、タグ名とファイル名を合わせること）。
4. アーティファクトの生成済み `source.json`（size実測済み）でリポジトリの
   `source.json` を上書きしてコミットする。
5. 利用者はAltStore Classicの Sources に
   `https://raw.githubusercontent.com/SoBerkelium/shadoreco/main/source.json` を追加してインストールする。
   AltStore Classic自体の導入にはパソコン（Mac/Windows、AltServer）が必要。

## ローカル（Linux）で確認済みのこと

- `npm install` 成功（Capacitor 9.2.1）。
- `npx cap add ios` 成功。Capacitor 9はCocoaPodsを使わずSwift Package Manager方式なので、
  Linuxでもプロジェクト生成と `npx cap sync ios` が通る。`pod install` は不要。
- `npx capacitor-assets generate --ios` 成功（AppIconとSplashを生成）。
- `www/index.html` がサイト最新版と同一、`ios/App/App/public/index.html` への同期も確認。
- `source.json` 生成とJSON/YAMLの構文チェック通過。

## 未確認・注意

- 実際の `xcodebuild` はLinuxでは実行できないため、IPAビルドの成否はGitHub Actions初回実行で確認が必要。
- アプリ内はWKWebView。マイク録音（getUserMedia）はiOS 14.3以降のWKWebViewで使えるが、
  ウェブ版が使う音声認識（webkitSpeechRecognition）はWKWebViewでは利用できない可能性が高い。
  その場合、録音の再生はできても発音チェックの聞き取りが動かないことがある。
  実機確認のうえ、必要ならネイティブの音声認識プラグイン追加を検討する。
- YouTube/YouGlishの埋め込み、辞書・翻訳などの外部通信は、ウェブ版と同じくネット接続が必要。
- 保存済み動画・単語帳・アカウントのデータはアプリ内のローカルストレージに保存され、
  ウェブ版とは共有されない（引き継ぎ機能は未実装）。
