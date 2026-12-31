# logDebugInfo.js

シンプルなデバッグログ出力用ユーティリティ。

---

## 概要

* 呼び出し元の**ファイル名 / 行番号 / 時刻**を自動付与
* オブジェクトは自動でJSON化（例外あり）
* jQuery / HTMLElementはそのまま出力

---

## 使い方

### 基本

```javascript
const _log = logDebugInfo();
_log("message");
```

---

### DEBUGフラグで制御

```javascript
const _log = window.CONFIG?.DEBUG ? logDebugInfo() : () => {};
```

---

## 出力形式

```text
連番 行番号 時刻 [ファイル名] メッセージ...
```

例：

```
1 123 12:34:56.789 [content.js] test message
```

---

## 補足

* 本ライブラリは**自動初期化しない**
* `_log` は呼び出し側で定義すること
* 無効時は no-op 関数を使用

---

## バージョン

* version: 1.0.0

---

## ライセンス

[MIT License](LICENSE)
