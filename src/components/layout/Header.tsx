export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center">
        <div className="flex-1">
          <h1 className="text-2xl font-bold md:text-3xl">
            회의실 예약 키오스크
          </h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {new Date().toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'short',
          })}
        </div>
      </div>
    </header>
  );
}
