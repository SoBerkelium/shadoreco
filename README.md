# シャドレコ

英語の発音をシャドーイングで練習するiPhoneアプリです。無料で使えます。

単語やフレーズを検索すると、その言葉を実際に話しているYouTube動画が出てきます。
動画に合わせて声に出して真似（シャドーイング）して録音すると、発音のフィードバックがもらえます。

ウェブ版はこちら: https://pronunciation-shadowing.pages.dev
（アプリを入れなくても、ブラウザやホーム画面追加でそのまま使えます）

## 機能

- 単語・フレーズ検索: その言葉を話しているYouTube動画を表示（アクセント別: ALL / US / UK / AUS / CA）
- シャドーイング再生: 字幕カラオケ強調、部分リピート、再生速度 0.5× / 1× / 2×
- 録音と発音チェック: 録音した声を聞き取って、どの音が伝わりにくかったかフィードバック
- 字幕の単語タップ: 意味・発音記号・音声を確認して単語帳に追加
- 単語帳: 意味・スラング・語源・例文・発音チェック
- 保存済み動画: 動画を保存して全字幕付きで再生、字幕タップでその場所へ移動、YouTubeリンクからインポート
- 日本語訳: 字幕の下に意訳を表示、タップで訳し方の解説
- アカウント同期: ログインすると保存した動画と単語が同期され、ウェブ版とアプリで共有できます
- 横向き画面: 動画と大きな字幕の2分割表示

## インストール方法（SideStore / AltStore Classic）

このアプリはApp Storeでは配布していません。SideStoreまたはAltStore Classicに
下のソースURLを追加してインストールしてください。

```
https://raw.githubusercontent.com/SoBerkelium/shadoreco/main/source.json
```

1. SideStore / AltStore Classicを開き、Sources（ソース）タブへ行く
2. ＋ボタンから上のソースURLを追加する
3. 「シャドレコ」が表示されたら、GET / インストールをタップする

IPAを直接ダウンロードして入れることもできます:
[Releases](https://github.com/SoBerkelium/shadoreco/releases) から最新の `Shadoreco.ipa` を
ダウンロードし、SideStore / AltStore ClassicのMy Appsの＋から選んでください。

対応OS: iOS 16.0以降

## 注意（無料Apple IDの制限）

- 無料のApple IDで入れたアプリは、Appleの決まりで**7日ごとに更新（Refresh）**が必要です。
  SideStore / AltStore Classicで更新すれば、また7日使えます。
- 無料Apple IDで同時に入れられるサイドロードアプリは、SideStore / AltStore自体を含めて**3つまで**です。
- 更新やインストールには、SideStore / AltStore Classicの案内に従ってVPN（WireGuardなど）を
  オンにする必要がある場合があります。
- AltStore PAL（有料のApple Developer Programが必要な方）ではインストールできません。
  AltStore ClassicまたはSideStoreを使ってください。

## 開発メモ

ウェブサイト版（単一HTML）をCapacitorで包んだアプリです。
未署名IPAをGitHub ActionsのmacOSランナーでビルドし、Releaseに公開しています。
インストール時に各ユーザーのApple IDで再署名されるため、有料のApple Developerアカウントは不要です。

- appId / bundleIdentifier: `dev.pages.pronunciationshadowing.shadoreco`
- `www/index.html` がアプリ本体、`source.json` がAltStore / SideStore用ソース
- `scripts/generate-source.mjs` で `source.json` を生成
- `source.json` の `appPermissions.privacy`（マイク・音声認識の説明文）は
  `ios/App/App/Info.plist` の宣言と一致させること（不一致だとインストールが拒否されます）
