import { useQuery } from '@tanstack/react-query';
import { fetchRooms } from '@/lib/supabase/queries';

export function useRooms() {
  return useQuery({
    queryKey: ['rooms'],
    queryFn: fetchRooms,
    staleTime: 1000 * 60 * 60, // 1시간 (회의실 정보는 자주 변하지 않음)
  });
}
