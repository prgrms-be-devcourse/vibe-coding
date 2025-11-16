import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold mb-2">환영합니다</h2>
        <p className="text-muted-foreground">
          회의실을 예약하시려면 아래 버튼을 눌러주세요
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
        <Link href="/bookings/new">
          <Card className="p-8 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary">
            <div className="text-center space-y-4">
              <div className="text-6xl">➕</div>
              <h3 className="text-2xl font-bold">새 예약하기</h3>
              <p className="text-muted-foreground">
                새로운 회의실 예약을 생성합니다
              </p>
            </div>
          </Card>
        </Link>

        <Link href="/bookings">
          <Card className="p-8 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary">
            <div className="text-center space-y-4">
              <div className="text-6xl">📋</div>
              <h3 className="text-2xl font-bold">예약 조회</h3>
              <p className="text-muted-foreground">
                기존 예약을 조회하고 관리합니다
              </p>
            </div>
          </Card>
        </Link>
      </div>

      <div className="mt-12 max-w-4xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">오늘의 일정</h3>
        <Card className="p-6">
          <p className="text-center text-muted-foreground">
            데이터베이스 연결 후 일정이 표시됩니다
          </p>
        </Card>
      </div>
    </div>
  );
}
