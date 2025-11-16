import { BookingCard } from './BookingCard';
import type { MeetingWithDetails } from '@/lib/supabase/types';
import { formatDate, isToday } from '@/lib/utils/date';

interface BookingListProps {
  bookings: MeetingWithDetails[];
  isLoading: boolean;
  error: Error | null;
  onEdit?: (id: string) => void;
}

export function BookingList({ bookings, isLoading, error, onEdit }: BookingListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-40 bg-muted animate-pulse rounded-lg"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive text-lg">
          예약 목록을 불러오는데 실패했습니다.
        </p>
        <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
      </div>
    );
  }

  if (!bookings || bookings.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📅</div>
        <p className="text-xl text-muted-foreground">
          예약된 일정이 없습니다
        </p>
      </div>
    );
  }

  // Group bookings by date
  const groupedBookings = bookings.reduce((groups, booking) => {
    const date = new Date(booking.start_time);
    const dateKey = formatDate(date);

    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(booking);
    return groups;
  }, {} as Record<string, MeetingWithDetails[]>);

  return (
    <div className="space-y-8">
      {Object.entries(groupedBookings).map(([dateKey, dateBookings]) => {
        const firstBooking = dateBookings[0];
        const date = new Date(firstBooking.start_time);
        const isTodayDate = isToday(date);

        return (
          <div key={dateKey}>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              {isTodayDate && (
                <span className="inline-flex items-center justify-center w-2 h-2 bg-primary rounded-full" />
              )}
              {isTodayDate ? '오늘' : dateKey}
              <span className="text-sm text-muted-foreground font-normal">
                ({dateBookings.length}개)
              </span>
            </h3>
            <div className="space-y-4">
              {dateBookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onEdit={onEdit}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
