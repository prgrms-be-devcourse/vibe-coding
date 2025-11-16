'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BookingList } from '@/components/features/booking/BookingList';
import { BookingFilters } from '@/components/features/booking/BookingFilters';
import { useBookings } from '@/hooks/useBookings';
import { useRooms } from '@/hooks/useRooms';
import type { BookingFilters as BookingFiltersType } from '@/lib/supabase/types';

export default function BookingsPage() {
  const router = useRouter();
  const [filters, setFilters] = useState<BookingFiltersType>({
    date: new Date(), // 기본값: 오늘
  });

  const { data: bookings, isLoading, error } = useBookings(filters);
  const { data: rooms } = useRooms();

  const handleEdit = (id: string) => {
    router.push(`/bookings/${id}/edit`);
  };

  return (
    <div className="container py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">예약 조회</h1>
          <p className="text-muted-foreground mt-1">
            회의실 예약 목록을 확인하고 관리하세요
          </p>
        </div>
        <Link href="/bookings/new">
          <Button size="lg" className="min-h-[56px] min-w-[140px]">
            ➕ 새 예약하기
          </Button>
        </Link>
      </div>

      {rooms && (
        <div className="mb-8">
          <BookingFilters
            rooms={rooms}
            filters={filters}
            onFilterChange={setFilters}
          />
        </div>
      )}

      <BookingList
        bookings={bookings || []}
        isLoading={isLoading}
        error={error}
        onEdit={handleEdit}
      />
    </div>
  );
}
