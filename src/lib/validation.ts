import { z } from 'zod'

/**
 * メールアドレスのバリデーションスキーマ
 */
export const emailSchema = z.string().email('有効なメールアドレスを入力してください')

/**
 * パスワードのバリデーションスキーマ
 * 最低8文字、英数字を含む
 */
export const passwordSchema = z
  .string()
  .min(8, 'パスワードは8文字以上である必要があります')
  .regex(/^(?=.*[A-Za-z])(?=.*\d)/, 'パスワードは英字と数字を含む必要があります')

/**
 * 企業情報のバリデーションスキーマ
 */
export const companySchema = z.object({
  name: z.string().min(1, '企業名は必須です').max(200, '企業名は200文字以内で入力してください'),
  contactPerson: z.string().min(1, '担当者名は必須です').max(100, '担当者名は100文字以内で入力してください'),
  department: z.string().max(100, '部署名は100文字以内で入力してください').optional().or(z.literal('')),
  position: z.string().max(100, '役職は100文字以内で入力してください').optional().or(z.literal('')),
  email: z.string().email('有効なメールアドレスを入力してください').or(z.literal('')),
  phoneNumber: z
    .string()
    .regex(/^[\d-+() ]*$/, '有効な電話番号を入力してください')
    .max(20, '電話番号は20文字以内で入力してください')
    .optional()
    .or(z.literal('')),
  representativeId: z.string().min(1, '担当者を選択してください'),
  listId: z.string().optional(),
  prospectScore: z.enum(['S', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'Z']).optional(),
  memo: z.string().max(1000, 'メモは1000文字以内で入力してください').optional().or(z.literal('')),
})

/**
 * 活動記録のバリデーションスキーマ
 */
export const activitySchema = z.object({
  companyId: z.string().min(1, '企業を選択してください'),
  date: z.date({ required_error: '日付は必須です' }),
  type: z.enum(['phone', 'email', 'negotiation'], {
    required_error: '活動タイプを選択してください',
  }),
  title: z.string().min(1, 'タイトルは必須です').max(200, 'タイトルは200文字以内で入力してください'),
  content: z.string().min(1, '内容は必須です').max(2000, '内容は2000文字以内で入力してください'),
  amount: z.number().min(0, '金額は0以上である必要があります').optional(),
  probability: z.number().min(0).max(100, '確度は0〜100の範囲で入力してください').optional(),
  status: z
    .enum([
      'contract',
      'trial',
      'negotiating',
      'proposal_submitted',
      'considering',
      'failed',
      'pending',
    ])
    .optional(),
  appointmentSecured: z.boolean().optional(),
  nextAction: z.string().max(200, '次のアクションは200文字以内で入力してください').optional().or(z.literal('')),
  nextActionDate: z.date().optional(),
})

/**
 * ユーザー登録のバリデーションスキーマ
 */
export const userRegistrationSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: z.string().min(1, '名前は必須です').max(100, '名前は100文字以内で入力してください'),
})

/**
 * ログインのバリデーションスキーマ
 */
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'パスワードを入力してください'),
})

/**
 * 担当者のバリデーションスキーマ
 */
export const representativeSchema = z.object({
  name: z.string().min(1, '担当者名は必須です').max(100, '担当者名は100文字以内で入力してください'),
  email: emailSchema,
})

/**
 * リストのバリデーションスキーマ
 */
export const listSchema = z.object({
  name: z.string().min(1, 'リスト名は必須です').max(100, 'リスト名は100文字以内で入力してください'),
  description: z.string().max(500, '説明は500文字以内で入力してください').optional().or(z.literal('')),
})

/**
 * 型推論のためのヘルパー型
 */
export type CompanyInput = z.infer<typeof companySchema>
export type ActivityInput = z.infer<typeof activitySchema>
export type UserRegistrationInput = z.infer<typeof userRegistrationSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type RepresentativeInput = z.infer<typeof representativeSchema>
export type ListInput = z.infer<typeof listSchema>
