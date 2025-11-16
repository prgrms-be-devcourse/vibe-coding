# 회의실 예약 키오스크 시스템 - 기술 명세서 및 구현 계획

## 1. 기술 스택 선정

### 1.1 프론트엔드
- **Framework**: Next.js 14 (App Router)
  - 이유: SSR/SSG 지원, 뛰어난 성능, Vercel 최적화, TypeScript 기본 지원
- **Language**: TypeScript
  - 이유: 타입 안정성, 개발 생산성 향상, 런타임 오류 감소
- **UI Framework**: Tailwind CSS
  - 이유: 빠른 개발 속도, 키오스크 터치 UI 커스터마이징 용이, 반응형 디자인 구현 편리
- **Component Library**: shadcn/ui
  - 이유: Tailwind 기반, 접근성 우수, 커스터마이징 자유도 높음, 키오스크 대형 UI 최적화 가능
- **상태 관리**: Zustand
  - 이유: 간결한 API, React Query와 호환성 우수, 보일러플레이트 최소화
- **서버 상태 관리**: TanStack Query (React Query v5)
  - 이유: 캐싱, 동기화, 에러 처리 자동화, 낙관적 업데이트 지원
- **폼 관리**: React Hook Form + Zod
  - 이유: 성능 최적화된 폼 처리, Zod로 타입 안전한 스키마 검증
- **날짜/시간**: date-fns
  - 이유: 가벼움, 트리 쉐이킹 지원, 한국어 로케일 지원

### 1.2 백엔드
- **Database**: Supabase (PostgreSQL)
  - 실시간 구독 지원 (동시 예약 충돌 방지)
  - Row Level Security (RLS)로 데이터 보호
  - Auto-generated REST API & TypeScript types
  - Edge Functions 지원 (복잡한 비즈니스 로직 처리)
- **ORM/Client**: Supabase JavaScript Client
- **인증**: 불필요 (키오스크 환경)

### 1.3 개발 도구
- **패키지 매니저**: pnpm
  - 이유: 빠른 속도, 디스크 공간 절약, 엄격한 의존성 관리
- **코드 품질**: ESLint + Prettier
- **타입 체크**: TypeScript strict mode
- **Git Hooks**: Husky + lint-staged
- **테스트**: Vitest + React Testing Library (선택적)

### 1.4 배포 및 인프라
- **Frontend Hosting**: Vercel
  - Next.js 최적화
  - 자동 HTTPS
  - Edge Network (CDN)
  - GitHub 연동 자동 배포
- **Database**: Supabase Cloud (Free tier → Pro)
- **환경 변수 관리**: Vercel Environment Variables

## 2. 프로젝트 구조

```
vibe-coding/
├── .github/
│   └── workflows/          # GitHub Actions (CI/CD)
├── docs/
│   ├── prd.md
│   └── plans.md
├── public/
│   └── images/
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx        # 메인 화면
│   │   ├── bookings/
│   │   │   ├── page.tsx    # 예약 조회
│   │   │   ├── new/
│   │   │   │   └── page.tsx # 예약 생성
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx # 예약 수정
│   │   └── api/            # API routes (필요시)
│   ├── components/
│   │   ├── ui/             # shadcn/ui components
│   │   ├── features/
│   │   │   ├── booking/
│   │   │   │   ├── BookingForm.tsx
│   │   │   │   ├── BookingList.tsx
│   │   │   │   └── BookingCard.tsx
│   │   │   ├── room/
│   │   │   │   └── RoomSelector.tsx
│   │   │   └── participant/
│   │   │       ├── ParticipantSearch.tsx
│   │   │       └── ParticipantList.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── Navigation.tsx
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts   # Supabase 클라이언트
│   │   │   ├── queries.ts  # 쿼리 함수들
│   │   │   └── types.ts    # Database types
│   │   ├── validations/
│   │   │   └── schemas.ts  # Zod 스키마
│   │   └── utils/
│   │       ├── date.ts     # 날짜 유틸리티
│   │       └── cn.ts       # className 유틸리티
│   ├── hooks/
│   │   ├── useBookings.ts
│   │   ├── useRooms.ts
│   │   └── useParticipants.ts
│   ├── stores/
│   │   └── booking-store.ts # Zustand store
│   └── types/
│       └── index.ts
├── supabase/
│   ├── migrations/         # SQL 마이그레이션 파일
│   ├── functions/          # Edge Functions
│   └── seed.sql           # 초기 데이터
├── .env.local
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 3. 데이터베이스 설계

### 3.1 Supabase 테이블 구조

```sql
-- meeting_rooms 테이블
CREATE TABLE meeting_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL UNIQUE,
  capacity INTEGER NOT NULL CHECK (capacity IN (3, 5, 10)),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- participants 테이블
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- meetings 테이블
CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  room_id UUID NOT NULL REFERENCES meeting_rooms(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CHECK (end_time > start_time)
);

-- meeting_participants 중간 테이블
CREATE TABLE meeting_participants (
  meeting_id UUID REFERENCES meetings(id) ON DELETE CASCADE,
  participant_id UUID REFERENCES participants(id) ON DELETE CASCADE,
  PRIMARY KEY (meeting_id, participant_id)
);

-- 인덱스 생성 (성능 최적화)
CREATE INDEX idx_meetings_start_time ON meetings(start_time);
CREATE INDEX idx_meetings_room_id ON meetings(room_id);
CREATE INDEX idx_meetings_time_range ON meetings(start_time, end_time);
CREATE INDEX idx_meeting_participants_participant ON meeting_participants(participant_id);
```

### 3.2 RLS (Row Level Security) 정책

```sql
-- 키오스크 환경이므로 모든 사용자가 읽기/쓰기 가능
ALTER TABLE meeting_rooms ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all users" ON meeting_rooms FOR SELECT USING (true);

ALTER TABLE participants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable all access for all users" ON participants FOR ALL USING (true);

ALTER TABLE meetings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable all access for all users" ON meetings FOR ALL USING (true);

ALTER TABLE meeting_participants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable all access for all users" ON meeting_participants FOR ALL USING (true);
```

### 3.3 Database Functions (비즈니스 로직)

```sql
-- 회의실 예약 가능 여부 확인 함수
CREATE OR REPLACE FUNCTION check_room_availability(
  p_room_id UUID,
  p_start_time TIMESTAMPTZ,
  p_end_time TIMESTAMPTZ,
  p_exclude_meeting_id UUID DEFAULT NULL
)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN NOT EXISTS (
    SELECT 1 FROM meetings
    WHERE room_id = p_room_id
      AND (p_exclude_meeting_id IS NULL OR id != p_exclude_meeting_id)
      AND (
        (start_time, end_time) OVERLAPS (p_start_time, p_end_time)
      )
  );
END;
$$ LANGUAGE plpgsql;

-- 참여자 일정 충돌 확인 함수
CREATE OR REPLACE FUNCTION check_participant_availability(
  p_participant_id UUID,
  p_start_time TIMESTAMPTZ,
  p_end_time TIMESTAMPTZ,
  p_exclude_meeting_id UUID DEFAULT NULL
)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN NOT EXISTS (
    SELECT 1 FROM meetings m
    INNER JOIN meeting_participants mp ON m.id = mp.meeting_id
    WHERE mp.participant_id = p_participant_id
      AND (p_exclude_meeting_id IS NULL OR m.id != p_exclude_meeting_id)
      AND (
        (m.start_time, m.end_time) OVERLAPS (p_start_time, p_end_time)
      )
  );
END;
$$ LANGUAGE plpgsql;
```

## 4. API 설계 (React Query Hooks)

### 4.1 예약 관련 hooks

```typescript
// hooks/useBookings.ts
export const useBookings = (filters?: BookingFilters) => {
  return useQuery({
    queryKey: ['bookings', filters],
    queryFn: () => fetchBookings(filters)
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    }
  });
};

export const useUpdateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBookingData }) =>
      updateBooking(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    }
  });
};
```

### 4.2 검증 스키마 (Zod)

```typescript
// lib/validations/schemas.ts
import { z } from 'zod';

export const bookingSchema = z.object({
  name: z.string().min(1, '일정 이름을 입력해주세요').max(50, '최대 50자까지 입력 가능합니다'),
  startTime: z.date().refine((date) => date > new Date(), {
    message: '과거 시간에는 예약할 수 없습니다'
  }),
  endTime: z.date(),
  roomId: z.string().uuid('회의실을 선택해주세요'),
  participantIds: z.array(z.string().uuid()).min(1, '최소 1명의 참여자가 필요합니다')
}).refine((data) => data.endTime > data.startTime, {
  message: '종료 시간은 시작 시간 이후여야 합니다',
  path: ['endTime']
});
```

## 5. UI/UX 설계 원칙 (키오스크 최적화)

### 5.1 디자인 시스템
- **최소 터치 영역**: 56x56px (모바일 44x44px보다 크게)
- **기본 폰트 크기**: 18px (본문), 24px (제목)
- **컬러 팔레트**:
  - Primary: Blue-600 (신뢰감)
  - Success: Green-600 (완료 상태)
  - Error: Red-600 (경고 메시지)
  - Gray: Slate-100~900 (배경, 텍스트)
- **간격**: 16px, 24px, 32px 단위 사용

### 5.2 반응형 설계
- **Desktop (키오스크)**: 1920x1080 (기본), 1280x720 (최소)
- **Tablet**: 768px~1024px (관리자 모드)
- **Mobile**: 제외 (키오스크 전용)

## 6. 구현 단계별 계획

### Phase 1: 프로젝트 초기 설정 (1일)
- [ ] Next.js 프로젝트 생성 및 설정
- [ ] Tailwind CSS, shadcn/ui 설치
- [ ] Supabase 프로젝트 생성 및 환경 변수 설정
- [ ] GitHub 리포지토리 생성 및 연동
- [ ] Vercel 프로젝트 연동
- [ ] 기본 폴더 구조 및 라우팅 설정

### Phase 2: 데이터베이스 구축 (2일)
- [ ] Supabase 테이블 생성 (마이그레이션 파일)
- [ ] RLS 정책 설정
- [ ] Database Functions 작성
- [ ] 초기 seed 데이터 생성 (회의실 3개, 테스트 참여자)
- [ ] TypeScript 타입 생성 (`supabase gen types`)

### Phase 3: 공통 컴포넌트 개발 (2일)
- [ ] Layout 컴포넌트 (Header, Navigation)
- [ ] shadcn/ui 컴포넌트 커스터마이징 (Button, Input, Select, Card 등)
- [ ] 날짜/시간 선택 컴포넌트
- [ ] 에러 메시지 Toast 컴포넌트
- [ ] Loading 상태 컴포넌트

### Phase 4: 예약 조회 기능 (3일)
- [ ] Supabase 쿼리 함수 작성 (fetchBookings)
- [ ] React Query hooks 구현 (useBookings)
- [ ] 예약 리스트 컴포넌트 (BookingList)
- [ ] 예약 카드 컴포넌트 (BookingCard)
- [ ] 날짜별 필터링 UI
- [ ] 회의실별 필터링 UI

### Phase 5: 예약 생성 기능 (4일)
- [ ] 예약 생성 폼 컴포넌트 (BookingForm)
- [ ] 회의실 선택 컴포넌트 (RoomSelector)
- [ ] 참여자 검색 컴포넌트 (ParticipantSearch)
- [ ] 참여자 리스트 관리 (ParticipantList)
- [ ] Zod 스키마 검증 통합
- [ ] 중복 예약 방지 로직 (클라이언트 + 서버)
- [ ] 낙관적 업데이트 구현
- [ ] 에러 핸들링 및 사용자 피드백

### Phase 6: 예약 수정 기능 (2일)
- [ ] 예약 수정 페이지 및 라우팅
- [ ] 기존 데이터 로드 및 폼 초기화
- [ ] 수정 API 통합
- [ ] 참여자 추가/제거 기능
- [ ] 회의실 변경 시 재검증

### Phase 7: 실시간 동기화 (1일)
- [ ] Supabase Realtime 구독 설정
- [ ] 예약 변경 시 자동 리스트 갱신
- [ ] 동시 예약 충돌 방지 UI 알림

### Phase 8: 최적화 및 테스트 (2일)
- [ ] 성능 최적화 (React.memo, useMemo)
- [ ] 이미지 최적화 (Next.js Image)
- [ ] SEO 메타데이터 설정
- [ ] 접근성 검사 (ARIA labels)
- [ ] 크로스 브라우저 테스트
- [ ] 에러 바운더리 추가

### Phase 9: 배포 및 모니터링 (1일)
- [ ] Vercel 환경 변수 설정
- [ ] Production 배포
- [ ] Supabase Production 데이터베이스 설정
- [ ] 도메인 연결 (선택적)
- [ ] 에러 모니터링 설정 (Sentry 또는 Vercel Analytics)

## 7. 환경 변수 설정

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Vercel에서도 동일하게 설정
```

## 8. 성능 목표

- **Lighthouse Score**: 90+ (모든 항목)
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Time to Interactive (TTI)**: < 3s
- **API 응답 시간**:
  - 조회: < 500ms
  - 생성/수정: < 1s

## 9. 보안 고려사항

- HTTPS 통신 (Vercel 자동 지원)
- Supabase RLS 정책으로 데이터 보호
- 환경 변수로 민감 정보 관리
- SQL Injection 방지 (Supabase Client 사용)
- XSS 방지 (React의 기본 이스케이핑)
- CORS 정책 설정

## 10. Git 전략

### 브랜치 전략
- `main`: Production 브랜치 (Vercel 자동 배포)
- `develop`: 개발 브랜치
- `feature/*`: 기능 개발 브랜치
- `hotfix/*`: 긴급 수정 브랜치

### Commit 컨벤션
```
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 포맷팅
refactor: 리팩토링
test: 테스트 추가
chore: 빌드 설정 등
```

## 11. 향후 확장 계획

### v1.1 (MVP 이후)
- 반복 일정 기능
- 예약 삭제 기능
- 회의실 통계 대시보드

### v1.2
- QR 코드 체크인
- 이메일 알림 (Supabase Edge Functions + Resend)
- 관리자 페이지

### v2.0
- Google Calendar 연동
- 모바일 앱 (React Native)
- 다국어 지원 (i18n)

## 12. 예상 일정

- **총 개발 기간**: 18일 (약 3.5주)
- **MVP 배포**: 15일차
- **버퍼**: 3일 (버그 수정 및 피드백 반영)

## 13. 참고 자료

- [Next.js 14 Documentation](https://nextjs.org/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [TanStack Query](https://tanstack.com/query/latest)
- [shadcn/ui](https://ui.shadcn.com/)
- [Zod](https://zod.dev/)
