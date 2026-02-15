import { useState, useRef, useEffect } from 'react'
import { api } from '@/lib/api'
import { Submission } from '@/types/submission'
import { toast } from 'sonner'

export function useCodeSubmission(problemId: number | undefined) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [lastSubmission, setLastSubmission] = useState<Submission | null>(null)
  const pollRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    return () => {
      if (pollRef.current) clearTimeout(pollRef.current)
    }
  }, [])

  const submitCode = async (code: string, language: string) => {
    if (!problemId) return

    setIsSubmitting(true)
    try {
      // 1. Create Submission
      const { data } = await api.post('/submission', {
        problemId,
        language,
        code,
      })

      const submissionId = data.submissionId
      toast.info('Submission received. Running tests...')

      // 2. Poll for results
      const poll = async () => {
        try {
          const { data: result } = await api.get<Submission>(
            `/submission/${submissionId}`
          )
          setLastSubmission(result)

          if (result.status === 'PENDING' || result.status === 'RUNNING') {
            pollRef.current = setTimeout(poll, 1000)
          } else {
            setIsSubmitting(false)
            if (result.status === 'ACCEPTED') {
              toast.success('Accepted! Great work.')
            } else {
              toast.error(`Failed: ${result.status}`)
            }
          }
        } catch (error) {
          setIsSubmitting(false)
          toast.error('Error checking submission status')
        }
      }

      poll()
    } catch (error) {
      setIsSubmitting(false)
      toast.error('Failed to submit code')
      console.error(error)
    }
  }

  return { submitCode, isSubmitting, lastSubmission }
}
