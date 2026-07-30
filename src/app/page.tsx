'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ModeToggle } from '@/components/mode-toggle'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { Code2, Palette, Zap } from 'lucide-react'

export default function Home() {
  const handleToast = () => {
    toast.success('완벽하게 설정되었습니다! 🎉')
  }

  return (
    <div className="from-background via-background to-muted min-h-screen bg-gradient-to-br">
      {/* 헤더 */}
      <header className="border-border/40 bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="from-primary to-primary/70 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br">
              <Code2 className="text-primary-foreground h-4 w-4" />
            </div>
            <span className="hidden text-lg font-bold sm:inline">스타터킷</span>
          </div>
          <ModeToggle />
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* 히어로 섹션 */}
        <section className="mb-20">
          <div className="mb-8 space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Next.js 웹 개발
              <span className="text-gradient from-primary to-primary/70 block bg-gradient-to-r bg-clip-text text-transparent">
                스타터킷
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Next.js, TypeScript, TailwindCSS, shadcn/ui가 통합된 프로덕션
              레벨의 프로젝트 템플릿입니다. 반복되는 초기 설정을 건너뛰고 바로
              개발을 시작하세요.
            </p>
          </div>

          {/* 기술 스택 배지 */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="default">Next.js 15</Badge>
            <Badge variant="default">React 19</Badge>
            <Badge variant="default">TypeScript</Badge>
            <Badge variant="secondary">TailwindCSS v4</Badge>
            <Badge variant="secondary">shadcn/ui</Badge>
            <Badge variant="secondary">next-themes</Badge>
          </div>
        </section>

        <Separator className="my-12" />

        {/* 주요 기능 카드 */}
        <section className="mb-20">
          <h2 className="mb-8 text-2xl font-bold">주요 기능</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* 다크모드 카드 */}
            <Card>
              <CardHeader>
                <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                  <Palette className="text-primary h-6 w-6" />
                </div>
                <CardTitle>다크모드 지원</CardTitle>
                <CardDescription>
                  next-themes로 라이트/다크/시스템 테마 전환
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  상단 우측 토글 버튼으로 테마를 변경해보세요. 선택이 자동으로
                  저장됩니다.
                </p>
              </CardContent>
            </Card>

            {/* shadcn/ui 카드 */}
            <Card>
              <CardHeader>
                <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                  <Code2 className="text-primary h-6 w-6" />
                </div>
                <CardTitle>shadcn/ui 컴포넌트</CardTitle>
                <CardDescription>
                  즉시 사용 가능한 UI 컴포넌트 세트
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Button, Card, Input, Dialog 등 핵심 컴포넌트가 미리 설치되어
                  있습니다.
                </p>
              </CardContent>
            </Card>

            {/* 코드 품질 카드 */}
            <Card>
              <CardHeader>
                <div className="bg-primary/10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                  <Zap className="text-primary h-6 w-6" />
                </div>
                <CardTitle>코드 품질 도구</CardTitle>
                <CardDescription>ESLint와 Prettier 사전 구성</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  <code className="bg-muted rounded px-2 py-1 text-xs">
                    npm run lint
                  </code>
                  ,{' '}
                  <code className="bg-muted rounded px-2 py-1 text-xs">
                    npm run format
                  </code>{' '}
                  준비 완료
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12" />

        {/* 컴포넌트 테스트 섹션 */}
        <section className="mb-20">
          <h2 className="mb-8 text-2xl font-bold">컴포넌트 테스트</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* 버튼 테스트 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">버튼 컴포넌트</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Button>기본</Button>
                  <Button variant="secondary">보조</Button>
                  <Button variant="outline">외곽선</Button>
                  <Button variant="destructive">삭제</Button>
                </div>
                <Button className="w-full" onClick={handleToast}>
                  Toast 표시하기
                </Button>
              </CardContent>
            </Card>

            {/* 입력 필드 테스트 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">입력 필드</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    placeholder="example@email.com"
                    type="email"
                  />
                </div>
              </CardContent>
            </Card>

            {/* 토스트 알림 테스트 (dialog 대신 sonner 사용) */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">알림 메시지</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() =>
                    toast.info(
                      '이 스타터킷으로 멋진 프로젝트를 만들어보세요! 🚀'
                    )
                  }
                >
                  정보 메시지 표시
                </Button>
              </CardContent>
            </Card>

            {/* 배지 테스트 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">배지</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge>기본</Badge>
                  <Badge variant="secondary">보조</Badge>
                  <Badge variant="destructive">삭제</Badge>
                  <Badge variant="outline">외곽선</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12" />

        {/* 빠른 시작 섹션 */}
        <section>
          <h2 className="mb-8 text-2xl font-bold">빠른 시작</h2>
          <Card>
            <CardHeader>
              <CardTitle>다음 단계</CardTitle>
              <CardDescription>
                스타터킷이 정상적으로 설정되었습니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <div className="bg-primary/10 mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full">
                    <span className="text-primary text-xs font-semibold">
                      1
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">컴포넌트 추가</p>
                    <p className="text-muted-foreground text-xs">
                      <code className="bg-muted rounded px-2 py-1">
                        npx shadcn@latest add [컴포넌트명]
                      </code>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary/10 mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full">
                    <span className="text-primary text-xs font-semibold">
                      2
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">개발 시작</p>
                    <p className="text-muted-foreground text-xs">
                      <code className="bg-muted rounded px-2 py-1">
                        npm run dev
                      </code>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary/10 mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full">
                    <span className="text-primary text-xs font-semibold">
                      3
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">코드 품질 검사</p>
                    <p className="text-muted-foreground text-xs">
                      <code className="bg-muted rounded px-2 py-1">
                        npm run lint && npm run format
                      </code>
                    </p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="border-border/40 bg-background/50 mt-16 border-t py-8">
        <div className="text-muted-foreground mx-auto max-w-7xl px-4 text-center text-sm sm:px-6 lg:px-8">
          <p>
            Next.js 웹 개발 스타터킷 •{' '}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Next.js
            </a>{' '}
            •{' '}
            <a
              href="https://ui.shadcn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              shadcn/ui
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
