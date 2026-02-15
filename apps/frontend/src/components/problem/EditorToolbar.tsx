'use client'

import { Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Language } from '@/types/problem'

interface EditorToolbarProps {
  language: Language
  setLanguage: (lang: Language) => void
}

export function EditorToolbar({ language, setLanguage }: EditorToolbarProps) {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b bg-background/95">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Code
        </span>
        <Separator orientation="vertical" className="h-4" />

        <Select
          value={language}
          onValueChange={(val) => setLanguage(val as Language)}
        >
          <SelectTrigger className="h-7 w-32.5 border-none bg-transparent focus:ring-0 hover:bg-muted/50 transition-colors text-xs font-medium">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="javascript">JavaScript</SelectItem>
            <SelectItem value="python">Python</SelectItem>
            <SelectItem value="java">Java</SelectItem>
            <SelectItem value="cpp">C++</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-muted-foreground"
      >
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  )
}
