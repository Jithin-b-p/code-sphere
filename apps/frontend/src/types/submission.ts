export type SubmissionStatus =
  | 'PENDING'
  | 'RUNNING'
  | 'ACCEPTED'
  | 'WRONG_ANSWER'
  | 'RUNTIME_ERROR'
  | 'TIME_LIMIT_EXCEEDED'
  | 'FAILED'

export interface Submission {
  id: number
  userId: number
  problemId: number
  language: string
  status: SubmissionStatus
  createdAt: string
  updatedAt: string
  timeMs?: number | null
  memoryKb?: number | null
  errorMsg?: string | null
}

export interface SubmissionSummary {
  id: number
  status: string
  createdAt: string
  timeMs?: number | null
}
