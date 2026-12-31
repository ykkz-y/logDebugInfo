# logDebugInfo.js

`console.log` に連番・時刻・ファイル名・行番号を付けるだけの関数。ライブラリを入れるほどでもないとき用。

---

## 概要

* 呼び出し元の**ファイル名 / 行番号 / 時刻**を自動付与
* オブジェクトは自動でJSON化（例外あり）
* jQuery / HTMLElementはそのまま出力

---

## 使い方

### manifest.json

```
  "content_scripts": [
    {
      "js": ["libs/Debug/logDebugInfo.js", "content.js"]
    }
  ]
```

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
連番 時刻 [ファイル名] 行番号 メッセージ...
```

例：

```
1 12:34:56.789 [content.js] 123 test message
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
