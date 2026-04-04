// version: 1.0.0
/**
 * 【使い方】
 *   const _log = logDebugInfo();
 *   _log("logDebugInfo initialization complete.");
 *
 *   // configでDebugモードを設定する場合
 *   const _log = window.CONFIG?.DEBUG ? logDebugInfo() : () => {};
 *
 * ※ このライブラリは自動で初期化しないので、呼び出し側で設定すること
*/

// #region === Debug ===
function logDebugInfo() {
  /**
   * デバッグログ関数を生成するファクトリ
   *
   * @returns {function} ログ出力関数
   *
   * 使用例:
   *   const _log = logDebugInfo();
   *   _log("message");
   *
   * 出力内容:
   *   [連番, 時刻, ファイル名, 行番号, 引数...]
   *
   * 補足:
   *   - 呼び出し元のファイル名・行番号を自動取得
   *   - オブジェクトはJSON文字列化（例外あり）
   *   - jQuery / HTMLElement はそのまま出力
  */

  function formatDateDebug(f) {
    /**
     * 日付フォーマット関数（内部用）
     *
     * @param {string} f フォーマット文字列（例: "HH:mm:ss.fff"）
     * @returns {string} フォーマット済み日時文字列
     *
     * 使用例:
     *   formatDateDebug("yyyy/MM/dd HH:mm:ss")
    */

    const d = new Date(),
      DATE_FORMAT = {
        yyyy: d.getFullYear(),
        MM: (d.getMonth() + 1).toString().padStart(2, "0"),
        dd: d.getDate().toString().padStart(2, "0"),
        HH: d.getHours().toString().padStart(2, "0"),
        mm: d.getMinutes().toString().padStart(2, "0"),
        ss: d.getSeconds().toString().padStart(2, "0"),
        fff: d.getMilliseconds().toString().padStart(3, "0"),
      };
    return f.replace(/yyyy|MM|dd|HH|mm|ss|fff/g, (m) => DATE_FORMAT[m]);
  }

  let c = 0;

  return function (...args) {
    const t = formatDateDebug("HH:mm:ss.fff"),
      stackLine = (new Error().stack.split("\n")[2] || ""),
      l = (stackLine.match(/:(\d+):\d+\)?$/) || [])[1],
      line = l ? +l : -1,
      file = (stackLine.match(/at\s+(.*):\d+:\d+/) || [])[1]
        ? (stackLine.match(/at\s+(.*):\d+:\d+/)[1].split("/").pop())
        : "unknown",
      processed = args.map((arg) => {
        if (arg === null) return null;
        if (typeof arg === "object" && !(typeof jQuery !== "undefined" && arg instanceof jQuery) && !(arg instanceof HTMLElement)) {
          try {
            return JSON.stringify(arg);
          } catch {
            return arg;
          }
        }
        return arg;
      });

    console[line !== -1 ? "log" : "error"](c++, t, `[${file}]`, line, ...processed);
    return {cnt: c, time: t, file, line, args: processed,error: line === -1};
  };
}
// #endregion ^ Debug
