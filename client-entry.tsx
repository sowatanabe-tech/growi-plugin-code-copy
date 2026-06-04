// GROWI script プラグインのエントリポイント。
// 役割: GROWI ページ本文のコードブロック (pre) に「コピー」ボタンを付与する。
// AI チャット (別プラグイン growi-plugin-wiki-ai-chat) とは責務を分離している。
import { enableCodeCopy } from './src/code-copy';

const PLUGIN_ID = 'growi-plugin-code-copy';

const activate = (): void => {
  // DOM 準備後にコードコピーを有効化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enableCodeCopy, { once: true });
  } else {
    enableCodeCopy();
  }
};

const deactivate = (): void => {
  // ボタン/監視の撤去は最小実装では行わない (実害が小さいため)。
};

(window as any).pluginActivators = (window as any).pluginActivators || {};
(window as any).pluginActivators[PLUGIN_ID] = { activate, deactivate };

// GROWI が activate() を自動で呼ばないタイミングに備え、自分でも起動する。
// enableCodeCopy は多重起動しても既存ボタンを重複付与しない (付与済みは skip)。
activate();
