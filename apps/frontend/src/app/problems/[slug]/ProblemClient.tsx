'use client'

import { useState, useEffect } from 'react'
import Editor, { OnMount } from '@monaco-editor/react'
import { useTheme } from 'next-themes'
import { Language } from '@/types/problem'
import { templates } from '@/lib/templates'

// Hooks
import { useProblemData } from '@/lib/useProblemData'
import { useCodeSubmission } from '@/lib/useCodeSubmission'

// Custom Sub-Components
import { ProblemHeader } from '@/components/problem/ProblemHeader'
import { SubmissionList } from '@/components/problem/SubmissionList'
import { EditorToolbar } from '@/components/problem/EditorToolbar'

// UI Components
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'

// Icons
import { Code2, ListChecks, History } from 'lucide-react'

export default function ProblemClient({ slug }: { slug: string }) {
  // 1. UI State
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [language, setLanguage] = useState<Language>('javascript')
  const [code, setCode] = useState<string>('')

  // 2. Logic Hooks
  const { problem, history, loading } = useProblemData(slug)
  const { submitCode, isSubmitting } = useCodeSubmission(problem?.id)

  // 3. Hydration & Template Effects
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    // Only set template if code is empty to avoid overwriting user work on lang switch
    // Or forcibly switch if that's the desired UX. Here we force switch:
    if (templates[language]) {
      setCode(templates[language])
    }
  }, [language])

  // 4. Loading Skeleton
  if (loading || !problem || !mounted) {
    return (
      <div className="h-screen p-4 space-y-4 bg-background overflow-hidden">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-64 rounded-lg" />
          <Skeleton className="h-8 w-32 rounded-lg" />
        </div>
        <div className="flex gap-4 h-[calc(100vh-80px)]">
          <Skeleton className="w-[40%] h-full rounded-lg" />
          <Skeleton className="w-[60%] h-full rounded-lg" />
        </div>
      </div>
    )
  }

  // 5. Render
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Top Header */}
      <ProblemHeader
        title={problem.title}
        difficulty="Medium" // Ideally comes from problem.difficulty
        isSubmitting={isSubmitting}
        onRun={() => alert('Run Code feature coming soon!')}
        onSubmit={() => submitCode(code, language)}
      />

      {/* Main Workspace */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full border-t">
          {/* LEFT PANEL: Problem Info, Solutions, History */}
          <ResizablePanel defaultSize={40} minSize={30} maxSize={70}>
            <div className="h-full flex flex-col bg-card/50">
              <Tabs
                defaultValue="description"
                className="flex-1 flex flex-col w-full"
              >
                {/* Tab Navigation */}
                <div className="px-4 border-b bg-background/95 backdrop-blur">
                  <TabsList className="w-full justify-start h-10 p-0 bg-transparent rounded-none">
                    <TabsTrigger
                      value="description"
                      className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none h-10 px-4 shadow-none"
                    >
                      <ListChecks className="mr-2 h-4 w-4" /> Description
                    </TabsTrigger>
                    <TabsTrigger
                      value="solution"
                      className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none h-10 px-4 shadow-none"
                    >
                      <Code2 className="mr-2 h-4 w-4" /> Solution
                    </TabsTrigger>
                    <TabsTrigger
                      value="submissions"
                      className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none h-10 px-4 shadow-none"
                    >
                      <History className="mr-2 h-4 w-4" /> History
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Tab Contents */}
                <TabsContent
                  value="description"
                  className="flex-1 p-0 m-0 outline-none h-full"
                >
                  <ScrollArea className="h-full">
                    <div className="p-6 prose prose-stone dark:prose-invert max-w-none">
                      <h2 className="text-xl font-bold mb-4">
                        {problem.title}
                      </h2>
                      <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                        {problem.description}
                      </p>

                      {/* Example Mock (Ideally comes from DB) */}
                      <div className="mt-8 space-y-4">
                        <div className="rounded-lg bg-muted/50 p-4 border">
                          <p className="font-semibold text-xs mb-2 uppercase tracking-wide text-muted-foreground">
                            Example 1
                          </p>
                          <div className="space-y-2 font-mono text-sm">
                            <div>
                              <span className="text-muted-foreground">
                                Input:
                              </span>{' '}
                              nums = [2,7,11,15], target = 9
                            </div>
                            <div>
                              <span className="text-muted-foreground">
                                Output:
                              </span>{' '}
                              [0,1]
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="solution" className="flex-1 p-0 m-0 h-full">
                  <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <Code2 className="h-10 w-10 mb-2 opacity-20" />
                    <p className="text-sm">Official solution not available.</p>
                  </div>
                </TabsContent>

                <TabsContent
                  value="submissions"
                  className="flex-1 p-0 m-0 h-full"
                >
                  <SubmissionList history={history} />
                </TabsContent>
              </Tabs>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* RIGHT PANEL: Code Editor */}
          <ResizablePanel defaultSize={60} minSize={30}>
            <div className="h-full flex flex-col">
              <EditorToolbar
                language={language}
                setLanguage={(l) => setLanguage(l as Language)}
              />

              <div className="flex-1 relative bg-[#1e1e1e]">
                {/* Note: bg-[#1e1e1e] matches VS Dark default to prevent white flash on load */}
                <Editor
                  theme={theme === 'dark' ? 'vs-dark' : 'light'}
                  language={language}
                  value={code}
                  onChange={(v) => setCode(v || '')}
                  options={{
                    fontSize: 14,
                    fontFamily:
                      "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    padding: { top: 16, bottom: 16 },
                    renderLineHighlight: 'all',
                    lineNumbers: 'on',
                    folding: true,
                    glyphMargin: false,
                    lineDecorationsWidth: 10,
                    lineNumbersMinChars: 3,
                    tabSize: 2,
                  }}
                  className="h-full w-full"
                />
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}
