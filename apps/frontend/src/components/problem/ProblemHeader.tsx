'use client'

import { useRouter } from 'next/navigation'
import { ChevronLeft, Play, Send, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface ProblemHeaderProps {
  title: string
  difficulty?: string
  isSubmitting: boolean
  onRun: () => void
  onSubmit: () => void
}

export function ProblemHeader({
  title,
  difficulty = 'Medium',
  isSubmitting,
  onRun,
  onSubmit,
}: ProblemHeaderProps) {
  const router = useRouter()

  // Helper for difficulty badge colors
  const getDifficultyColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case 'easy':
        return 'text-green-500 bg-green-500/10 border-green-500/20'
      case 'medium':
        return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
      case 'hard':
        return 'text-red-500 bg-red-500/10 border-red-500/20'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b bg-card z-10">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push('/problems')}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold tracking-tight truncate max-w-50 sm:max-w-100">
            {title || 'Loading...'}
          </h1>
          <Badge
            variant="outline"
            className={`${getDifficultyColor(difficulty)} transition-colors`}
          >
            {difficulty}
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="gap-2"
          onClick={onRun}
          disabled={isSubmitting}
        >
          <Play className="h-4 w-4 fill-current" />
          <span className="hidden sm:inline">Run</span>
        </Button>

        <Button
          size="sm"
          className="gap-2 bg-green-600 hover:bg-green-700 text-white"
          onClick={onSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">
            {isSubmitting ? 'Running...' : 'Submit'}
          </span>
        </Button>
      </div>
    </header>
  )
}
