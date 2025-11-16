import { useQuery } from '@tanstack/react-query';
import { searchParticipants } from '@/lib/supabase/queries';

export function useSearchParticipants(query: string) {
  return useQuery({
    queryKey: ['participants', 'search', query],
    queryFn: () => searchParticipants(query),
    enabled: query.length >= 2, // 2자 이상 입력 시 검색
    staleTime: 1000 * 60, // 1분
  });
}
