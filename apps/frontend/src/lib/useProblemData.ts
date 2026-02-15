import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { Problem } from '@/types/problem'
import { SubmissionSummary } from '@/types/submission'

export function useProblemData(slug: string) {
  const [problem, setProblem] = useState<Problem | null>(null)
  const [history, setHistory] = useState<SubmissionSummary[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    let mounted = true

    const fetchData = async () => {
      try {
        const { data: problemData } = await api.get<Problem>(
          `/problems/${slug}`
        )

        if (!mounted) return
        setProblem(problemData)

        // Fetch history only after problem is loaded
        const { data: historyData } = await api.get<{
          items: SubmissionSummary[]
        }>(`/submission/problem/${problemData.id}`)
        if (mounted) setHistory(historyData.items || [])
      } catch (error) {
        // Redirect if problem not found
        if (mounted) router.push('/problems')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchData()
    return () => {
      mounted = false
    }
  }, [slug, router])

  return { problem, history, loading }
}
