import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatTimeRange } from '@/lib/utils/date';
import type { MeetingWithDetails } from '@/lib/supabase/types';

interface BookingCardProps {
  booking: MeetingWithDetails;
  onEdit?: (id: string) => void;
}

export function BookingCard({ booking, onEdit }: BookingCardProps) {
  const startTime = new Date(booking.start_time);
  const endTime = new Date(booking.end_time);

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{booking.name}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-semibold">
                {formatTimeRange(startTime, endTime)}
              </span>
            </div>
          </div>
          {onEdit && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(booking.id)}
              className="min-h-[44px] min-w-[80px]"
            >
              수정
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-base py-1 px-3">
              {booking.room.name}
            </Badge>
            <span className="text-sm text-muted-foreground">
              (최대 {booking.room.capacity}명)
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">👥 참여자:</span>
            <span className="font-medium">{booking.participants.length}명</span>
          </div>
          {booking.participants.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {booking.participants.map((participant) => (
                <Badge key={participant.id} variant="outline" className="text-xs">
                  {participant.name}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
