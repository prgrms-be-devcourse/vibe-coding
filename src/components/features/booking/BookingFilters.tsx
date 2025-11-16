'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { formatDate } from '@/lib/utils/date';
import type { MeetingRoom, BookingFilters } from '@/lib/supabase/types';
import { ko } from 'date-fns/locale';

interface BookingFiltersProps {
  rooms: MeetingRoom[];
  filters: BookingFilters;
  onFilterChange: (filters: BookingFilters) => void;
}

export function BookingFilters({ rooms, filters, onFilterChange }: BookingFiltersProps) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleDateChange = (date: Date | undefined) => {
    onFilterChange({ ...filters, date });
    setIsCalendarOpen(false);
  };

  const handleRoomChange = (roomId: string) => {
    onFilterChange({
      ...filters,
      roomId: roomId === 'all' ? undefined : roomId,
    });
  };

  const handleReset = () => {
    onFilterChange({});
  };

  return (
    <div className="flex flex-wrap gap-4 items-center">
      <div className="flex-1 min-w-[200px]">
        <label className="text-sm font-medium mb-2 block">날짜</label>
        <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal min-h-[48px]"
            >
              {filters.date ? formatDate(filters.date) : '전체'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={filters.date}
              onSelect={handleDateChange}
              locale={ko}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex-1 min-w-[200px]">
        <label className="text-sm font-medium mb-2 block">회의실</label>
        <Select
          value={filters.roomId || 'all'}
          onValueChange={handleRoomChange}
        >
          <SelectTrigger className="min-h-[48px]">
            <SelectValue placeholder="전체" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체</SelectItem>
            {rooms.map((room) => (
              <SelectItem key={room.id} value={room.id}>
                {room.name} ({room.capacity}명)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-end">
        <Button
          variant="outline"
          onClick={handleReset}
          className="min-h-[48px] min-w-[100px]"
        >
          필터 초기화
        </Button>
      </div>
    </div>
  );
}
