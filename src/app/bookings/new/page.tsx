'use client';

import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NewBookingPage() {
  return (
    <div className="container py-8">
      <div className="mb-6">
        <Link href="/bookings">
          <Button variant="ghost" size="sm">
            ← 뒤로가기
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">새 예약</h1>

        <Card className="p-8">
          <div className="text-center space-y-4">
            <div className="text-6xl">🚧</div>
            <h3 className="text-2xl font-bold">예약 생성 기능 개발 중</h3>
            <p className="text-muted-foreground">
              Phase 5에서 구현될 예정입니다
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
