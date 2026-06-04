# growi-plugin-code-copy

GROWI のページ本文のコードブロック (`<pre>`) に「コピー」ボタンを付与する
GROWI script プラグイン。GROWI 本体は改造せず、プラグインで後付けする。

- AI チャット機能は別プラグイン `growi-plugin-wiki-ai-chat` が担当（責務分離）。
- `src/code-copy.ts`: `<pre>` にボタンを付与。`MutationObserver`（`setTimeout`
  デバウンス）で SPA 遷移・遅延描画に追従。チャットウィジェット内 (`#wiki-ai-chat-root`)
  は対象外。

## ビルド / 配信

```bash
npm install
npm run build   # dist/ を生成（dist はコミットする）
```

GROWI 管理 → プラグイン から本リポジトリ (branch `main`) をインストール／再同期する。

## 関連

- 設計方針: `docs/plugin-first-policy.md`（可能な限りプラグインで対応）
