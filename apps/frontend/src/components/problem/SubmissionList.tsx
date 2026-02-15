import { ScrollArea } from '@/components/ui/scroll-area'
import { SubmissionSummary } from '@/types/submission'
import { CheckCircle2, XCircle, Clock } from 'lucide-react'

interface SubmissionListProps {
  history: SubmissionSummary[]
}

export function SubmissionList({ history }: SubmissionListProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
        <Clock className="h-10 w-10 mb-2 opacity-20" />
        <p className="text-sm">No submissions yet.</p>
      </div>
    )
  }

  return (
    <ScrollArea className="h-full p-4">
      <div className="space-y-3">
        {history.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between p-3 rounded-lg border bg-card/50 hover:bg-card transition-colors"
          >
            <div className="flex items-center gap-3">
              {/* Status Icon */}
              {s.status === 'ACCEPTED' ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}

              <div className="flex flex-col">
                <span
                  className={`text-sm font-medium ${
                    s.status === 'ACCEPTED'
                      ? 'text-green-500'
                      : s.status === 'PENDING'
                        ? 'text-yellow-500'
                        : 'text-red-500'
                  }`}
                >
                  {s.status}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(s.createdAt).toLocaleDateString()} at{' '}
                  {new Date(s.createdAt).toLocaleTimeString()}
                </span>
              </div>
            </div>

            <div className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
              #{s.id}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
