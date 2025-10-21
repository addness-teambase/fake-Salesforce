import { Representative, List } from '@/types'

/**
 * 担当者IDから担当者名を取得
 */
export const getRepresentativeName = (
  repId: string,
  representatives: Representative[]
): string => {
  const rep = representatives.find(r => r.id === repId)
  return rep ? rep.name : '未設定'
}

/**
 * リストIDからリスト名を取得
 */
export const getListName = (
  listId: string | undefined,
  lists: List[]
): string => {
  if (!listId) return '未分類'
  const list = lists.find(l => l.id === listId)
  return list ? list.name : '未分類'
}

/**
 * 見込み度ランクから表示テキストを取得
 */
export const getProspectScoreText = (rank?: string): string => {
  if (!rank) return '未設定'

  const rankMap: Record<string, string> = {
    'S': 'S: 決済者ノリノリ',
    'A': 'A: 決済者もう一押し',
    'B': 'B: 決済者乗り気じゃない',
    'C': 'C: 担当者ノリノリ',
    'D': 'D: 担当者検討中',
    'E': 'E: 担当者冷めてる',
    'F': 'F: 担当者不明だけどノリノリ',
    'G': 'G: 担当者不明で微妙',
    'Z': 'Z: 営業VS営業',
  }

  return rankMap[rank] || '未設定'
}

/**
 * 商談ステータスを日本語に変換
 */
export const getNegotiationStatusText = (status?: string): string => {
  if (!status) return '未設定'

  const statusMap: Record<string, string> = {
    'contract': '受注',
    'trial': 'トライアル中',
    'negotiating': '商談中',
    'proposal_submitted': '提案済み',
    'considering': '検討中',
    'failed': '失注',
    'pending': '保留',
  }

  return statusMap[status] || status
}

/**
 * 活動タイプを日本語に変換
 */
export const getActivityTypeText = (type: string): string => {
  const typeMap: Record<string, string> = {
    'phone': '架電',
    'email': 'メール',
    'negotiation': '商談',
  }

  return typeMap[type] || type
}

/**
 * 日付を「YYYY/MM/DD」形式にフォーマット
 */
export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`
}

/**
 * 日時を「YYYY/MM/DD HH:MM」形式にフォーマット
 */
export const formatDateTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  const datePart = formatDate(d)
  const timePart = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  return `${datePart} ${timePart}`
}

/**
 * 金額を3桁カンマ区切りでフォーマット
 */
export const formatAmount = (amount?: number): string => {
  if (amount === undefined || amount === null) return '-'
  return `¥${amount.toLocaleString()}`
}

/**
 * 確率をパーセント表示
 */
export const formatProbability = (probability?: number): string => {
  if (probability === undefined || probability === null) return '-'
  return `${probability}%`
}
