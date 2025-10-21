/**
 * 環境変数ベースのロギングユーティリティ
 * 開発環境でのみログを出力し、本番環境では出力を抑制
 */

const isDevelopment = process.env.NODE_ENV === 'development'

export const logger = {
  /**
   * 情報ログ（開発環境のみ）
   */
  info: (...args: unknown[]) => {
    if (isDevelopment) {
      console.log('[INFO]', ...args)
    }
  },

  /**
   * 警告ログ（開発環境のみ）
   */
  warn: (...args: unknown[]) => {
    if (isDevelopment) {
      console.warn('[WARN]', ...args)
    }
  },

  /**
   * エラーログ（常に出力）
   * 本番環境では外部サービス（Sentry等）に送信することを推奨
   */
  error: (...args: unknown[]) => {
    console.error('[ERROR]', ...args)
    // TODO: 本番環境ではエラートラッキングサービスに送信
    // if (!isDevelopment) {
    //   Sentry.captureException(args[0])
    // }
  },

  /**
   * デバッグログ（開発環境のみ）
   */
  debug: (...args: unknown[]) => {
    if (isDevelopment) {
      console.debug('[DEBUG]', ...args)
    }
  },
}
