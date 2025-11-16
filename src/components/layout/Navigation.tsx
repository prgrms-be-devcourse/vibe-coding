'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="container py-6">
      <div className="flex gap-4">
        <Link href="/">
          <Button
            variant={pathname === '/' ? 'default' : 'outline'}
            size="lg"
            className="min-h-[56px] min-w-[120px] text-base"
          >
            메인
          </Button>
        </Link>
        <Link href="/bookings">
          <Button
            variant={pathname.startsWith('/bookings') ? 'default' : 'outline'}
            size="lg"
            className="min-h-[56px] min-w-[120px] text-base"
          >
            예약 조회
          </Button>
        </Link>
        <Link href="/bookings/new">
          <Button
            variant="default"
            size="lg"
            className="min-h-[56px] min-w-[120px] text-base bg-primary"
          >
            새 예약하기
          </Button>
        </Link>
      </div>
    </nav>
  );
}
