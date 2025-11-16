# 회의실 예약 키오스크 시스템 - 개발 태스크 목록

> 이 문서는 PRD와 Plans.md를 기반으로 작성된 상세 개발 태스크 목록입니다.
> 각 Phase별로 구체적인 작업 항목과 체크리스트를 포함합니다.

## 📋 전체 개발 진행 현황

- [ ] Phase 1: 프로젝트 초기 설정
- [ ] Phase 2: 데이터베이스 구축
- [ ] Phase 3: 공통 컴포넌트 개발
- [ ] Phase 4: 예약 조회 기능
- [ ] Phase 5: 예약 생성 기능
- [ ] Phase 6: 예약 수정 기능
- [ ] Phase 7: 실시간 동기화
- [ ] Phase 8: 최적화 및 테스트
- [ ] Phase 9: 배포 및 모니터링

---

## Phase 1: 프로젝트 초기 설정 (예상 1일)

### 1.1 Next.js 프로젝트 생성
- [ ] Next.js 14 프로젝트 생성 (App Router 사용)
  ```bash
  pnpm create next-app@latest vibe-coding --typescript --tailwind --app --src-dir --import-alias "@/*"
  ```
- [ ] 프로젝트 디렉토리 구조 확인
- [ ] package.json 확인 및 스크립트 설정

**체크리스트:**
- [ ] `pnpm dev` 실행 시 localhost:3000에서 정상 작동
- [ ] TypeScript strict mode 활성화 확인
- [ ] Tailwind CSS 정상 작동 확인

### 1.2 개발 도구 설치 및 설정
- [ ] 필수 패키지 설치
  ```bash
  pnpm add @supabase/supabase-js
  pnpm add @tanstack/react-query
  pnpm add zustand
  pnpm add react-hook-form @hookform/resolvers
  pnpm add zod
  pnpm add date-fns
  pnpm add -D @tanstack/eslint-plugin-query
  ```
- [ ] shadcn/ui 설치 및 초기 설정
  ```bash
  pnpm dlx shadcn-ui@latest init
  ```
- [ ] ESLint 설정 파일 작성 (.eslintrc.json)
- [ ] Prettier 설정 파일 작성 (.prettierrc)
- [ ] Husky와 lint-staged 설정
  ```bash
  pnpm add -D husky lint-staged
  pnpm exec husky init
  ```

**체크리스트:**
- [ ] 모든 패키지 설치 완료
- [ ] shadcn/ui 설정 완료 (components.json 생성 확인)
- [ ] ESLint 실행 시 오류 없음
- [ ] Prettier 포맷팅 정상 작동

### 1.3 Supabase 프로젝트 설정
- [ ] Supabase 계정 생성 (https://supabase.com)
- [ ] 새 프로젝트 생성 (이름: vibe-coding-kiosk)
- [ ] 프로젝트 URL 및 Anon Key 확인
- [ ] 환경 변수 파일 생성
  - [ ] `.env.local` 파일 생성
  - [ ] `.env.example` 파일 생성 (템플릿용)
  ```bash
  NEXT_PUBLIC_SUPABASE_URL=your-project-url
  NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
  ```
- [ ] `.gitignore`에 `.env.local` 추가 확인

**체크리스트:**
- [ ] Supabase 대시보드 접속 가능
- [ ] 환경 변수가 올바르게 설정됨
- [ ] `.env.local`이 Git에 커밋되지 않음

### 1.4 GitHub 리포지토리 설정
- [ ] GitHub에 새 리포지토리 생성 (vibe-coding)
- [ ] 로컬 Git 초기화 및 리모트 연결
  ```bash
  git init
  git add .
  git commit -m "chore: initial commit"
  git branch -M main
  git remote add origin <repository-url>
  git push -u origin main
  ```
- [ ] .gitignore 확인 및 수정
  - [ ] node_modules
  - [ ] .next
  - [ ] .env.local
  - [ ] .DS_Store

**체크리스트:**
- [ ] GitHub 리포지토리에 코드 푸시 완료
- [ ] .gitignore 정상 작동 확인
- [ ] README.md 기본 내용 작성

### 1.5 Vercel 프로젝트 연동
- [ ] Vercel 계정 생성/로그인 (https://vercel.com)
- [ ] GitHub 리포지토리 연동
- [ ] 프로젝트 Import 및 설정
- [ ] 환경 변수 설정 (Vercel Dashboard)
  - [ ] NEXT_PUBLIC_SUPABASE_URL
  - [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] 첫 배포 확인

**체크리스트:**
- [ ] Vercel 자동 배포 성공
- [ ] 배포된 URL 접속 가능
- [ ] 환경 변수 정상 작동 확인

### 1.6 기본 폴더 구조 설정
- [ ] 프로젝트 폴더 구조 생성
  ```
  src/
  ├── app/
  │   ├── layout.tsx
  │   ├── page.tsx
  │   └── globals.css
  ├── components/
  │   ├── ui/
  │   ├── features/
  │   └── layout/
  ├── lib/
  │   ├── supabase/
  │   ├── validations/
  │   └── utils/
  ├── hooks/
  ├── stores/
  └── types/
  ```
- [ ] Supabase 클라이언트 초기화 파일 작성
  - [ ] `src/lib/supabase/client.ts`
  - [ ] `src/lib/supabase/server.ts` (서버 컴포넌트용)
- [ ] 유틸리티 함수 파일 생성
  - [ ] `src/lib/utils/cn.ts` (className 병합)
  - [ ] `src/lib/utils/date.ts` (날짜 포맷팅)

**체크리스트:**
- [ ] 모든 폴더 생성 완료
- [ ] Supabase 클라이언트 정상 초기화
- [ ] 유틸리티 함수 테스트 완료

---

## Phase 2: 데이터베이스 구축 (예상 2일)

### 2.1 Supabase CLI 설정 및 마이그레이션 준비
- [ ] Supabase CLI 설치
  ```bash
  pnpm add -D supabase
  ```
- [ ] Supabase 프로젝트 초기화
  ```bash
  pnpm supabase init
  ```
- [ ] Supabase 로그인 및 프로젝트 연결
  ```bash
  pnpm supabase login
  pnpm supabase link --project-ref <project-ref>
  ```

**체크리스트:**
- [ ] Supabase CLI 정상 설치
- [ ] 로컬 Supabase 프로젝트와 원격 연결 완료

### 2.2 데이터베이스 테이블 생성
- [ ] 마이그레이션 파일 생성
  ```bash
  pnpm supabase migration new create_initial_tables
  ```
- [ ] meeting_rooms 테이블 생성 SQL 작성
  ```sql
  CREATE TABLE meeting_rooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) NOT NULL UNIQUE,
    capacity INTEGER NOT NULL CHECK (capacity IN (3, 5, 10)),
    created_at TIMESTAMPTZ DEFAULT NOW()
  );
  ```
- [ ] participants 테이블 생성 SQL 작성
  ```sql
  CREATE TABLE participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );
  ```
- [ ] meetings 테이블 생성 SQL 작성
  ```sql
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
  ```
- [ ] meeting_participants 중간 테이블 생성 SQL 작성
  ```sql
  CREATE TABLE meeting_participants (
    meeting_id UUID REFERENCES meetings(id) ON DELETE CASCADE,
    participant_id UUID REFERENCES participants(id) ON DELETE CASCADE,
    PRIMARY KEY (meeting_id, participant_id)
  );
  ```

**체크리스트:**
- [ ] 모든 테이블 생성 SQL 작성 완료
- [ ] SQL 문법 오류 없음
- [ ] 제약 조건 정확하게 설정

### 2.3 인덱스 생성
- [ ] 성능 최적화를 위한 인덱스 생성
  ```sql
  CREATE INDEX idx_meetings_start_time ON meetings(start_time);
  CREATE INDEX idx_meetings_room_id ON meetings(room_id);
  CREATE INDEX idx_meetings_time_range ON meetings(start_time, end_time);
  CREATE INDEX idx_meeting_participants_participant ON meeting_participants(participant_id);
  CREATE INDEX idx_participants_email ON participants(email);
  ```

**체크리스트:**
- [ ] 모든 인덱스 생성 완료
- [ ] 쿼리 성능 향상 확인 (EXPLAIN ANALYZE)

### 2.4 RLS (Row Level Security) 정책 설정
- [ ] meeting_rooms 테이블 RLS 활성화 및 정책 생성
  ```sql
  ALTER TABLE meeting_rooms ENABLE ROW LEVEL SECURITY;
  CREATE POLICY "Enable read access for all users" ON meeting_rooms FOR SELECT USING (true);
  CREATE POLICY "Enable insert access for all users" ON meeting_rooms FOR INSERT WITH CHECK (true);
  ```
- [ ] participants 테이블 RLS 정책
  ```sql
  ALTER TABLE participants ENABLE ROW LEVEL SECURITY;
  CREATE POLICY "Enable all access for all users" ON participants FOR ALL USING (true);
  ```
- [ ] meetings 테이블 RLS 정책
  ```sql
  ALTER TABLE meetings ENABLE ROW LEVEL SECURITY;
  CREATE POLICY "Enable all access for all users" ON meetings FOR ALL USING (true);
  ```
- [ ] meeting_participants 테이블 RLS 정책
  ```sql
  ALTER TABLE meeting_participants ENABLE ROW LEVEL SECURITY;
  CREATE POLICY "Enable all access for all users" ON meeting_participants FOR ALL USING (true);
  ```

**체크리스트:**
- [ ] 모든 테이블에 RLS 활성화
- [ ] 정책 정상 작동 확인
- [ ] 키오스크 환경에 맞는 접근 권한 설정

### 2.5 Database Functions 작성
- [ ] 회의실 예약 가능 여부 확인 함수
  ```sql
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
        AND (start_time, end_time) OVERLAPS (p_start_time, p_end_time)
    );
  END;
  $$ LANGUAGE plpgsql;
  ```
- [ ] 참여자 일정 충돌 확인 함수
  ```sql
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
        AND (m.start_time, m.end_time) OVERLAPS (p_start_time, p_end_time)
    );
  END;
  $$ LANGUAGE plpgsql;
  ```
- [ ] updated_at 자동 업데이트 트리거 생성
  ```sql
  CREATE OR REPLACE FUNCTION update_updated_at_column()
  RETURNS TRIGGER AS $$
  BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
  END;
  $$ LANGUAGE plpgsql;

  CREATE TRIGGER update_meetings_updated_at
    BEFORE UPDATE ON meetings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
  ```

**체크리스트:**
- [ ] 모든 함수 생성 완료
- [ ] 함수 테스트 완료 (정상 케이스, 예외 케이스)
- [ ] 트리거 정상 작동 확인

### 2.6 초기 Seed 데이터 생성
- [ ] seed.sql 파일 작성 (supabase/seed.sql)
- [ ] 회의실 3개 데이터 삽입
  ```sql
  INSERT INTO meeting_rooms (name, capacity) VALUES
    ('3인실', 3),
    ('5인실', 5),
    ('10인실', 10);
  ```
- [ ] 테스트용 참여자 10명 데이터 삽입
  ```sql
  INSERT INTO participants (name, email) VALUES
    ('김철수', 'kim.cs@example.com'),
    ('이영희', 'lee.yh@example.com'),
    ('박민수', 'park.ms@example.com'),
    ('최지원', 'choi.jw@example.com'),
    ('정수진', 'jung.sj@example.com'),
    ('강동욱', 'kang.dw@example.com'),
    ('윤서연', 'yoon.sy@example.com'),
    ('임하늘', 'lim.hn@example.com'),
    ('송미래', 'song.mr@example.com'),
    ('한별이', 'han.by@example.com');
  ```
- [ ] 테스트용 예약 데이터 3개 삽입
  ```sql
  -- 예시: 오늘 10:00-11:00 3인실 예약
  INSERT INTO meetings (name, start_time, end_time, room_id)
  VALUES (
    '클라이언트 미팅',
    NOW() + INTERVAL '2 hours',
    NOW() + INTERVAL '3 hours',
    (SELECT id FROM meeting_rooms WHERE name = '3인실')
  );
  ```

**체크리스트:**
- [ ] Seed 데이터 SQL 작성 완료
- [ ] Seed 데이터 실행 완료
- [ ] Supabase Dashboard에서 데이터 확인

### 2.7 마이그레이션 실행 및 타입 생성
- [ ] 마이그레이션 원격 푸시
  ```bash
  pnpm supabase db push
  ```
- [ ] TypeScript 타입 생성
  ```bash
  pnpm supabase gen types typescript --local > src/lib/supabase/database.types.ts
  ```
- [ ] 생성된 타입 확인 및 검증

**체크리스트:**
- [ ] 마이그레이션 성공적으로 실행
- [ ] TypeScript 타입 파일 생성 완료
- [ ] 타입 오류 없음

### 2.8 Database Types 및 Helper Types 작성
- [ ] `src/lib/supabase/types.ts` 파일 생성
- [ ] 애플리케이션 레벨 타입 정의
  ```typescript
  export type MeetingRoom = Database['public']['Tables']['meeting_rooms']['Row'];
  export type Participant = Database['public']['Tables']['participants']['Row'];
  export type Meeting = Database['public']['Tables']['meetings']['Row'];
  export type MeetingWithDetails = Meeting & {
    room: MeetingRoom;
    participants: Participant[];
  };
  ```

**체크리스트:**
- [ ] 모든 타입 정의 완료
- [ ] TypeScript 컴파일 오류 없음

---

## Phase 3: 공통 컴포넌트 개발 (예상 2일)

### 3.1 shadcn/ui 기본 컴포넌트 설치
- [ ] 필요한 shadcn/ui 컴포넌트 설치
  ```bash
  pnpm dlx shadcn-ui@latest add button
  pnpm dlx shadcn-ui@latest add input
  pnpm dlx shadcn-ui@latest add label
  pnpm dlx shadcn-ui@latest add card
  pnpm dlx shadcn-ui@latest add select
  pnpm dlx shadcn-ui@latest add dialog
  pnpm dlx shadcn-ui@latest add toast
  pnpm dlx shadcn-ui@latest add calendar
  pnpm dlx shadcn-ui@latest add popover
  pnpm dlx shadcn-ui@latest add badge
  pnpm dlx shadcn-ui@latest add separator
  ```

**체크리스트:**
- [ ] 모든 컴포넌트 설치 완료
- [ ] components/ui 폴더에 파일 생성 확인

### 3.2 Layout 컴포넌트 작성
- [ ] `src/components/layout/Header.tsx` 작성
  - [ ] 로고 또는 제목 표시
  - [ ] 키오스크 전용 헤더 디자인
  - [ ] 높이: 80px, 폰트 크기: 24px
- [ ] `src/components/layout/Navigation.tsx` 작성
  - [ ] 메인 네비게이션 버튼 (새 예약, 예약 조회)
  - [ ] 터치 최적화 버튼 크기 (최소 56x56px)
  - [ ] Active 상태 표시
- [ ] `src/app/layout.tsx` 업데이트
  - [ ] Header 컴포넌트 추가
  - [ ] React Query Provider 설정
  - [ ] Toast Provider 설정
  - [ ] 전역 스타일 적용

**체크리스트:**
- [ ] Header 컴포넌트 정상 렌더링
- [ ] Navigation 컴포넌트 정상 작동
- [ ] 반응형 레이아웃 확인
- [ ] 키오스크 터치 영역 검증 (56px 이상)

### 3.3 날짜/시간 선택 컴포넌트
- [ ] `src/components/ui/date-time-picker.tsx` 작성
  - [ ] Calendar 컴포넌트 활용
  - [ ] 시간 선택 드롭다운 (00:00 ~ 23:00, 30분 단위)
  - [ ] 날짜와 시간 통합 UI
  - [ ] date-fns 연동
- [ ] `src/components/ui/time-range-picker.tsx` 작성
  - [ ] 시작 시간 / 종료 시간 동시 선택
  - [ ] 종료 시간 자동 검증 (시작 시간 이후)
  - [ ] 시각적 피드백 (에러 상태 표시)

**체크리스트:**
- [ ] 날짜 선택 정상 작동
- [ ] 시간 선택 정상 작동
- [ ] 키보드 접근성 확인
- [ ] 터치 인터페이스 최적화

### 3.4 에러 메시지 및 Toast 컴포넌트
- [ ] Toast 설정 완료 (Toaster 컴포넌트)
- [ ] 커스텀 Toast 함수 작성
  - [ ] `showSuccessToast(message: string)`
  - [ ] `showErrorToast(message: string)`
  - [ ] `showWarningToast(message: string)`
- [ ] `src/components/ui/error-message.tsx` 작성
  - [ ] 인라인 에러 메시지 컴포넌트
  - [ ] 아이콘 + 텍스트
  - [ ] 에러 타입별 색상 구분

**체크리스트:**
- [ ] Toast 정상 표시
- [ ] 에러 메시지 스타일링 완료
- [ ] PRD의 에러 메시지 형식 준수

### 3.5 Loading 상태 컴포넌트
- [ ] `src/components/ui/loading-spinner.tsx` 작성
  - [ ] 전체 화면 로딩 스피너
  - [ ] 인라인 로딩 스피너
  - [ ] 크기 옵션 (small, medium, large)
- [ ] `src/components/ui/skeleton.tsx` 설치 및 커스터마이징
  ```bash
  pnpm dlx shadcn-ui@latest add skeleton
  ```
- [ ] 예약 카드 Skeleton 컴포넌트 작성

**체크리스트:**
- [ ] 로딩 스피너 정상 표시
- [ ] Skeleton UI 정상 작동
- [ ] 다양한 크기 옵션 테스트

### 3.6 공통 유틸리티 함수 작성
- [ ] `src/lib/utils/date.ts` 함수 작성
  - [ ] `formatDate(date: Date): string` - "2024년 1월 15일"
  - [ ] `formatTime(date: Date): string` - "14:00"
  - [ ] `formatDateTime(date: Date): string` - "2024년 1월 15일 14:00"
  - [ ] `formatTimeRange(start: Date, end: Date): string` - "14:00 - 16:00"
  - [ ] `isToday(date: Date): boolean`
  - [ ] `isFuture(date: Date): boolean`
- [ ] date-fns 한국어 로케일 설정
  ```typescript
  import { ko } from 'date-fns/locale';
  ```

**체크리스트:**
- [ ] 모든 날짜 유틸리티 함수 작성 완료
- [ ] 한국어 로케일 정상 작동
- [ ] 함수 단위 테스트 완료

### 3.7 Tailwind 커스텀 설정
- [ ] `tailwind.config.ts` 업데이트
  - [ ] 키오스크 전용 폰트 크기 추가
    ```typescript
    fontSize: {
      'kiosk-sm': '18px',
      'kiosk-base': '20px',
      'kiosk-lg': '24px',
      'kiosk-xl': '32px',
    }
    ```
  - [ ] 터치 영역 최소 크기 유틸리티
    ```typescript
    minHeight: {
      'touch': '56px',
    },
    minWidth: {
      'touch': '56px',
    }
    ```
  - [ ] 커스텀 컬러 팔레트 설정
- [ ] 전역 CSS 업데이트 (src/app/globals.css)

**체크리스트:**
- [ ] 커스텀 설정 정상 작동
- [ ] 키오스크 전용 스타일 적용 확인

---

## Phase 4: 예약 조회 기능 (예상 3일)

### 4.1 Supabase 쿼리 함수 작성
- [ ] `src/lib/supabase/queries.ts` 파일 생성
- [ ] 예약 목록 조회 함수
  ```typescript
  export async function fetchBookings(filters?: {
    date?: Date;
    roomId?: string;
  }): Promise<MeetingWithDetails[]>
  ```
  - [ ] JOIN으로 회의실 정보 포함
  - [ ] JOIN으로 참여자 목록 포함
  - [ ] 시작 시간 기준 정렬
  - [ ] 날짜 필터링 기능
  - [ ] 회의실 필터링 기능
- [ ] 특정 예약 조회 함수
  ```typescript
  export async function fetchBookingById(id: string): Promise<MeetingWithDetails>
  ```

**체크리스트:**
- [ ] 쿼리 함수 작성 완료
- [ ] Supabase 클라이언트 정상 연결
- [ ] 데이터 조회 테스트 완료
- [ ] 에러 핸들링 추가

### 4.2 React Query Hooks 작성
- [ ] `src/hooks/useBookings.ts` 작성
  ```typescript
  export function useBookings(filters?: BookingFilters) {
    return useQuery({
      queryKey: ['bookings', filters],
      queryFn: () => fetchBookings(filters),
      staleTime: 1000 * 60, // 1분
    });
  }
  ```
- [ ] `src/hooks/useBooking.ts` 작성 (단일 예약 조회)
- [ ] React Query Provider 설정 확인
  - [ ] `src/app/providers.tsx` 생성
  - [ ] QueryClient 설정
  - [ ] layout.tsx에 Provider 추가

**체크리스트:**
- [ ] React Query hooks 정상 작동
- [ ] 캐싱 정상 작동
- [ ] 로딩 상태 관리
- [ ] 에러 상태 관리

### 4.3 회의실 목록 조회 hooks
- [ ] `src/hooks/useRooms.ts` 작성
  ```typescript
  export function useRooms() {
    return useQuery({
      queryKey: ['rooms'],
      queryFn: fetchRooms,
      staleTime: 1000 * 60 * 60, // 1시간 (거의 변하지 않음)
    });
  }
  ```
- [ ] `src/lib/supabase/queries.ts`에 fetchRooms 함수 추가

**체크리스트:**
- [ ] 회의실 목록 조회 정상 작동
- [ ] 캐싱 전략 적절

### 4.4 예약 카드 컴포넌트 작성
- [ ] `src/components/features/booking/BookingCard.tsx` 작성
  - [ ] Props 타입 정의
    ```typescript
    interface BookingCardProps {
      booking: MeetingWithDetails;
      onEdit?: (id: string) => void;
    }
    ```
  - [ ] 일정 이름 표시
  - [ ] 시간 범위 표시 (formatTimeRange 사용)
  - [ ] 회의실 이름 + 수용 인원 표시
  - [ ] 참여자 수 표시 (아이콘 + 숫자)
  - [ ] 수정 버튼 (선택적)
  - [ ] 카드 호버/터치 효과
  - [ ] 키오스크 최적화 스타일링

**체크리스트:**
- [ ] 카드 디자인 PRD 와이어프레임과 일치
- [ ] 터치 영역 56px 이상
- [ ] 반응형 디자인 적용
- [ ] 접근성 (ARIA labels) 추가

### 4.5 예약 리스트 컴포넌트 작성
- [ ] `src/components/features/booking/BookingList.tsx` 작성
  - [ ] Props 타입 정의
    ```typescript
    interface BookingListProps {
      bookings: MeetingWithDetails[];
      isLoading: boolean;
      error: Error | null;
    }
    ```
  - [ ] 예약 목록 렌더링 (BookingCard 사용)
  - [ ] 로딩 상태 처리 (Skeleton)
  - [ ] 에러 상태 처리
  - [ ] 빈 목록 처리 ("예약된 일정이 없습니다")
  - [ ] 날짜별 그룹핑 (오늘, 내일, 날짜별)

**체크리스트:**
- [ ] 리스트 정상 렌더링
- [ ] 로딩 상태 UI 표시
- [ ] 에러 상태 UI 표시
- [ ] 빈 목록 UI 표시

### 4.6 필터링 UI 컴포넌트 작성
- [ ] `src/components/features/booking/BookingFilters.tsx` 작성
  - [ ] 날짜 선택 (Calendar 사용)
  - [ ] 회의실 선택 (Select 사용)
  - [ ] "전체" 옵션 추가
  - [ ] 필터 초기화 버튼
  - [ ] 필터 상태를 부모 컴포넌트로 전달 (onChange)

**체크리스트:**
- [ ] 날짜 필터 정상 작동
- [ ] 회의실 필터 정상 작동
- [ ] 필터 초기화 기능
- [ ] UI 터치 최적화

### 4.7 예약 조회 페이지 작성
- [ ] `src/app/bookings/page.tsx` 작성
  - [ ] "use client" 지시어 추가
  - [ ] useBookings hook 사용
  - [ ] BookingFilters 컴포넌트 추가
  - [ ] BookingList 컴포넌트 추가
  - [ ] 필터 상태 관리 (useState)
  - [ ] 페이지 제목 및 레이아웃
  - [ ] "새 예약하기" 버튼 (상단)

**체크리스트:**
- [ ] 페이지 정상 렌더링
- [ ] 필터링 정상 작동
- [ ] URL: /bookings 접속 가능
- [ ] 반응형 레이아웃 확인

### 4.8 메인 페이지 업데이트
- [ ] `src/app/page.tsx` 업데이트
  - [ ] 오늘의 일정 미리보기 (최대 5개)
  - [ ] "새 예약하기" 버튼 (대형, 강조)
  - [ ] "예약 조회" 버튼
  - [ ] 키오스크 메인 화면 디자인 (PRD 와이어프레임 참고)
  - [ ] useBookings(오늘 날짜 필터) 사용

**체크리스트:**
- [ ] 메인 화면 디자인 완성
- [ ] 오늘의 일정 정상 표시
- [ ] 버튼 네비게이션 작동
- [ ] 키오스크 UI 최적화 확인

---

## Phase 5: 예약 생성 기능 (예상 4일)

### 5.1 Zod 검증 스키마 작성
- [ ] `src/lib/validations/schemas.ts` 작성
- [ ] 예약 생성 스키마
  ```typescript
  export const createBookingSchema = z.object({
    name: z.string()
      .min(1, '일정 이름을 입력해주세요')
      .max(50, '최대 50자까지 입력 가능합니다'),
    startTime: z.date()
      .refine((date) => date > new Date(), {
        message: '과거 시간에는 예약할 수 없습니다'
      }),
    endTime: z.date(),
    roomId: z.string().uuid('회의실을 선택해주세요'),
    participantIds: z.array(z.string().uuid())
      .min(1, '최소 1명의 참여자가 필요합니다')
  }).refine((data) => data.endTime > data.startTime, {
    message: '종료 시간은 시작 시간 이후여야 합니다',
    path: ['endTime']
  });

  export type CreateBookingInput = z.infer<typeof createBookingSchema>;
  ```

**체크리스트:**
- [ ] 스키마 작성 완료
- [ ] 모든 검증 규칙 포함 (PRD 제약사항 참조)
- [ ] 타입 추론 정상 작동

### 5.2 참여자 검색 기능
- [ ] `src/lib/supabase/queries.ts`에 참여자 검색 함수 추가
  ```typescript
  export async function searchParticipants(query: string): Promise<Participant[]>
  ```
  - [ ] 이름 또는 이메일로 검색
  - [ ] ILIKE 사용 (대소문자 무시)
  - [ ] 최대 10개 결과 반환
- [ ] `src/hooks/useParticipants.ts` 작성
  ```typescript
  export function useSearchParticipants(query: string) {
    return useQuery({
      queryKey: ['participants', 'search', query],
      queryFn: () => searchParticipants(query),
      enabled: query.length >= 2, // 2자 이상 입력 시 검색
    });
  }
  ```

**체크리스트:**
- [ ] 검색 쿼리 정상 작동
- [ ] 성능 최적화 (debounce)
- [ ] 빈 결과 처리

### 5.3 참여자 검색 컴포넌트
- [ ] `src/components/features/participant/ParticipantSearch.tsx` 작성
  - [ ] 검색 입력 필드 (Input)
  - [ ] 실시간 검색 결과 표시 (Dropdown)
  - [ ] 검색 결과 클릭 시 선택
  - [ ] 로딩 상태 표시
  - [ ] 검색 결과 없음 처리
  - [ ] Debounce 적용 (500ms)
  - [ ] Props:
    ```typescript
    interface ParticipantSearchProps {
      onSelect: (participant: Participant) => void;
      selectedIds: string[]; // 이미 선택된 참여자 ID
    }
    ```

**체크리스트:**
- [ ] 검색 기능 정상 작동
- [ ] UI/UX 직관적
- [ ] 중복 선택 방지
- [ ] 터치 인터페이스 최적화

### 5.4 참여자 리스트 컴포넌트
- [ ] `src/components/features/participant/ParticipantList.tsx` 작성
  - [ ] 선택된 참여자 목록 표시
  - [ ] 각 참여자에 제거 버튼 (X)
  - [ ] 최소 1명 유지 검증 (마지막 참여자 제거 불가)
  - [ ] 참여자 수 카운트 표시
  - [ ] Props:
    ```typescript
    interface ParticipantListProps {
      participants: Participant[];
      onRemove: (id: string) => void;
      readonly?: boolean;
    }
    ```

**체크리스트:**
- [ ] 참여자 목록 정상 렌더링
- [ ] 제거 기능 정상 작동
- [ ] 최소 1명 제약 검증
- [ ] 빈 목록 UI 처리

### 5.5 회의실 선택 컴포넌트
- [ ] `src/components/features/room/RoomSelector.tsx` 작성
  - [ ] 회의실 3개 라디오 버튼 (3인실, 5인실, 10인실)
  - [ ] 각 회의실 정보 표시 (수용 인원)
  - [ ] 선택된 회의실 강조 표시
  - [ ] 대형 터치 영역 (카드 형태)
  - [ ] Props:
    ```typescript
    interface RoomSelectorProps {
      rooms: MeetingRoom[];
      selectedRoomId?: string;
      onChange: (roomId: string) => void;
      participantCount?: number; // 참여자 수에 따라 불가능한 방 비활성화
    }
    ```
  - [ ] 참여자 수 > 수용 인원인 회의실 비활성화 처리

**체크리스트:**
- [ ] 회의실 선택 정상 작동
- [ ] 수용 인원 검증
- [ ] 시각적 피드백 명확
- [ ] 터치 영역 최적화

### 5.6 예약 생성 폼 컴포넌트
- [ ] `src/components/features/booking/BookingForm.tsx` 작성
  - [ ] React Hook Form 설정
    ```typescript
    const form = useForm<CreateBookingInput>({
      resolver: zodResolver(createBookingSchema),
      defaultValues: {
        name: '',
        participantIds: [],
      }
    });
    ```
  - [ ] 일정 이름 입력 필드
  - [ ] 날짜/시간 선택 (DateTimePicker)
    - [ ] 시작 시간
    - [ ] 종료 시간
  - [ ] 회의실 선택 (RoomSelector)
  - [ ] 참여자 검색 및 선택 (ParticipantSearch + ParticipantList)
  - [ ] 제출 버튼 ("예약하기")
  - [ ] 취소 버튼
  - [ ] 실시간 검증 및 에러 메시지 표시
  - [ ] 로딩 상태 처리

**체크리스트:**
- [ ] 폼 검증 정상 작동
- [ ] 모든 필드 정상 입력
- [ ] 에러 메시지 PRD 형식 준수
- [ ] UI 레이아웃 PRD 와이어프레임 일치

### 5.7 중복 예약 방지 로직 (클라이언트)
- [ ] 회의실 예약 가능 여부 클라이언트 검증
  - [ ] 폼 제출 전 Supabase Function 호출
  - [ ] `check_room_availability` 함수 사용
- [ ] 참여자 일정 충돌 검증
  - [ ] `check_participant_availability` 함수 사용
  - [ ] 각 참여자별로 검증
  - [ ] 충돌 참여자 이름 목록 반환
- [ ] 검증 실패 시 명확한 에러 메시지
  - [ ] "선택한 회의실은 해당 시간에 예약되어 있습니다"
  - [ ] "김철수님은 해당 시간에 다른 일정이 있습니다"

**체크리스트:**
- [ ] 회의실 중복 검증 작동
- [ ] 참여자 충돌 검증 작동
- [ ] 에러 메시지 정확
- [ ] 사용자 피드백 명확

### 5.8 예약 생성 Mutation
- [ ] `src/lib/supabase/queries.ts`에 예약 생성 함수 추가
  ```typescript
  export async function createBooking(data: CreateBookingInput): Promise<Meeting>
  ```
  - [ ] meetings 테이블에 INSERT
  - [ ] meeting_participants 테이블에 INSERT (트랜잭션)
  - [ ] 에러 처리
- [ ] `src/hooks/useBookings.ts`에 mutation hook 추가
  ```typescript
  export function useCreateBooking() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: createBooking,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['bookings'] });
        showSuccessToast('예약이 완료되었습니다');
      },
      onError: (error) => {
        showErrorToast(error.message);
      }
    });
  }
  ```

**체크리스트:**
- [ ] 예약 생성 정상 작동
- [ ] 트랜잭션 처리 확인
- [ ] 캐시 무효화 정상 작동
- [ ] 성공/실패 메시지 표시

### 5.9 예약 생성 페이지 작성
- [ ] `src/app/bookings/new/page.tsx` 작성
  - [ ] BookingForm 컴포넌트 사용
  - [ ] 페이지 제목 "새 예약"
  - [ ] 뒤로가기 버튼
  - [ ] 예약 성공 시 리다이렉트 (/bookings)
  - [ ] 레이아웃 및 스타일링

**체크리스트:**
- [ ] 페이지 정상 렌더링
- [ ] URL: /bookings/new 접속 가능
- [ ] 폼 제출 후 리다이렉트 확인
- [ ] 키오스크 UI 최적화

### 5.10 낙관적 업데이트 구현
- [ ] useCreateBooking mutation에 낙관적 업데이트 추가
  ```typescript
  onMutate: async (newBooking) => {
    await queryClient.cancelQueries({ queryKey: ['bookings'] });
    const previousBookings = queryClient.getQueryData(['bookings']);
    queryClient.setQueryData(['bookings'], (old) => [...old, newBooking]);
    return { previousBookings };
  },
  onError: (err, newBooking, context) => {
    queryClient.setQueryData(['bookings'], context.previousBookings);
  },
  ```

**체크리스트:**
- [ ] 낙관적 업데이트 정상 작동
- [ ] 에러 시 롤백 확인
- [ ] 사용자 경험 향상 확인

---

## Phase 6: 예약 수정 기능 (예상 2일)

### 6.1 예약 수정 Mutation
- [ ] `src/lib/supabase/queries.ts`에 예약 수정 함수 추가
  ```typescript
  export async function updateBooking(
    id: string,
    data: Partial<CreateBookingInput>
  ): Promise<Meeting>
  ```
  - [ ] meetings 테이블 UPDATE
  - [ ] 참여자 변경 시 meeting_participants 재설정
    - [ ] 기존 참여자 DELETE
    - [ ] 새 참여자 INSERT
  - [ ] 트랜잭션 처리
- [ ] `src/hooks/useBookings.ts`에 mutation hook 추가
  ```typescript
  export function useUpdateBooking() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: ({ id, data }) => updateBooking(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['bookings'] });
        showSuccessToast('예약이 수정되었습니다');
      },
    });
  }
  ```

**체크리스트:**
- [ ] 수정 기능 정상 작동
- [ ] 트랜잭션 안전성 확인
- [ ] 캐시 무효화 작동

### 6.2 예약 수정 폼 컴포넌트
- [ ] `src/components/features/booking/BookingForm.tsx` 업데이트
  - [ ] Props에 `initialData` 추가 (수정 모드)
    ```typescript
    interface BookingFormProps {
      initialData?: MeetingWithDetails;
      onSuccess?: () => void;
    }
    ```
  - [ ] 초기 데이터로 폼 값 설정
  - [ ] 생성 모드 vs 수정 모드 구분
  - [ ] 수정 모드 시 "수정하기" 버튼 텍스트

**체크리스트:**
- [ ] 초기 데이터 로드 정상
- [ ] 생성/수정 모드 구분 작동
- [ ] 폼 제출 정상 작동

### 6.3 수정 시 중복 검증 로직
- [ ] 회의실 중복 검증 시 현재 예약 제외
  - [ ] `check_room_availability` 함수에 `exclude_meeting_id` 전달
- [ ] 참여자 충돌 검증 시 현재 예약 제외
  - [ ] `check_participant_availability` 함수에 `exclude_meeting_id` 전달

**체크리스트:**
- [ ] 자기 자신과의 충돌 방지
- [ ] 다른 예약과의 충돌 검증 정상

### 6.4 예약 수정 페이지 작성
- [ ] `src/app/bookings/[id]/edit/page.tsx` 작성
  - [ ] URL 파라미터에서 id 추출
  - [ ] useBooking(id) hook으로 기존 데이터 로드
  - [ ] 로딩 상태 처리
  - [ ] 에러 상태 처리 (예약 없음)
  - [ ] BookingForm 컴포넌트에 initialData 전달
  - [ ] 수정 성공 시 리다이렉트 (/bookings)

**체크리스트:**
- [ ] 페이지 정상 렌더링
- [ ] URL: /bookings/[id]/edit 접속 가능
- [ ] 기존 데이터 로드 및 표시
- [ ] 수정 후 리다이렉트 확인

### 6.5 예약 카드에 수정 버튼 추가
- [ ] BookingCard 컴포넌트 업데이트
  - [ ] "수정" 버튼 추가 (onEdit props 사용)
  - [ ] 버튼 클릭 시 /bookings/[id]/edit로 이동
- [ ] BookingList에서 onEdit 핸들러 전달
  ```typescript
  const router = useRouter();
  const handleEdit = (id: string) => {
    router.push(`/bookings/${id}/edit`);
  };
  ```

**체크리스트:**
- [ ] 수정 버튼 표시
- [ ] 클릭 시 수정 페이지 이동
- [ ] 네비게이션 정상 작동

### 6.6 참여자 추가/제거 기능 강화
- [ ] ParticipantList에서 제거 시 최소 1명 검증
  ```typescript
  const canRemove = participants.length > 1;
  ```
- [ ] 마지막 참여자 제거 시도 시 에러 메시지
  - [ ] "일정에는 최소 1명의 참여자가 필요합니다"
- [ ] ParticipantSearch에서 이미 선택된 참여자 비활성화

**체크리스트:**
- [ ] 최소 1명 제약 검증
- [ ] 에러 메시지 표시
- [ ] 중복 추가 방지

### 6.7 회의실 변경 시 재검증
- [ ] RoomSelector onChange 시 검증 트리거
- [ ] 참여자 수 > 새 회의실 수용 인원 시 경고
  - [ ] "선택한 회의실의 수용 인원(N명)을 초과했습니다"
- [ ] 자동으로 초과 참여자 제거 또는 사용자 선택 유도

**체크리스트:**
- [ ] 회의실 변경 시 검증 작동
- [ ] 수용 인원 초과 방지
- [ ] 사용자 피드백 명확

---

## Phase 7: 실시간 동기화 (예상 1일)

### 7.1 Supabase Realtime 설정
- [ ] Supabase Dashboard에서 Realtime 활성화 확인
- [ ] meetings 테이블에 Realtime 활성화
- [ ] meeting_participants 테이블에 Realtime 활성화

**체크리스트:**
- [ ] Realtime 기능 활성화 확인
- [ ] 테이블별 구독 설정 확인

### 7.2 Realtime 구독 Hook 작성
- [ ] `src/hooks/useRealtimeBookings.ts` 작성
  ```typescript
  export function useRealtimeBookings() {
    const queryClient = useQueryClient();

    useEffect(() => {
      const channel = supabase
        .channel('bookings-changes')
        .on('postgres_changes',
          { event: '*', schema: 'public', table: 'meetings' },
          (payload) => {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }, [queryClient]);
  }
  ```

**체크리스트:**
- [ ] 구독 Hook 작성 완료
- [ ] 실시간 업데이트 정상 작동
- [ ] 메모리 누수 방지 (cleanup)

### 7.3 예약 조회 페이지에 Realtime 적용
- [ ] `src/app/bookings/page.tsx`에 useRealtimeBookings 추가
- [ ] 실시간 업데이트 시 리스트 자동 갱신
- [ ] 부드러운 애니메이션 효과 (선택적)

**체크리스트:**
- [ ] 실시간 동기화 정상 작동
- [ ] 다른 사용자 예약 시 자동 갱신
- [ ] 성능 문제 없음

### 7.4 메인 페이지에 Realtime 적용
- [ ] `src/app/page.tsx`에 useRealtimeBookings 추가
- [ ] 오늘의 일정 실시간 업데이트

**체크리스트:**
- [ ] 메인 화면 실시간 갱신
- [ ] 성능 영향 최소화

### 7.5 동시 예약 충돌 UI 알림
- [ ] 예약 시도 중 다른 사용자가 동일 시간대 예약 시 알림
- [ ] Optimistic Locking 에러 감지
- [ ] Toast 메시지 표시
  - [ ] "선택한 시간대에 다른 예약이 생성되었습니다. 다시 시도해주세요."
- [ ] 폼 자동 갱신 (최신 데이터 반영)

**체크리스트:**
- [ ] 충돌 감지 정상 작동
- [ ] 사용자 알림 표시
- [ ] 폼 데이터 갱신

---

## Phase 8: 최적화 및 테스트 (예상 2일)

### 8.1 성능 최적화
- [ ] React.memo 적용
  - [ ] BookingCard 컴포넌트
  - [ ] ParticipantList 아이템
  - [ ] RoomSelector 카드
- [ ] useMemo 적용
  - [ ] 필터링된 예약 목록
  - [ ] 정렬된 참여자 목록
- [ ] useCallback 적용
  - [ ] 이벤트 핸들러 함수들
- [ ] React Query 캐싱 전략 최적화
  - [ ] staleTime 조정
  - [ ] cacheTime 조정

**체크리스트:**
- [ ] 불필요한 리렌더링 제거
- [ ] 성능 프로파일링 완료
- [ ] Lighthouse 성능 점수 90+ 달성

### 8.2 이미지 최적화
- [ ] Next.js Image 컴포넌트 사용
- [ ] 로고 이미지 최적화
- [ ] public/images 폴더 정리
- [ ] WebP 포맷 사용

**체크리스트:**
- [ ] 이미지 로딩 속도 개선
- [ ] Lazy loading 적용

### 8.3 SEO 메타데이터 설정
- [ ] `src/app/layout.tsx`에 메타데이터 추가
  ```typescript
  export const metadata: Metadata = {
    title: '회의실 예약 키오스크',
    description: '공용 업무 공간 회의실 예약 시스템',
  };
  ```
- [ ] 각 페이지별 동적 메타데이터
- [ ] favicon 설정
- [ ] Open Graph 태그

**체크리스트:**
- [ ] 메타 태그 정상 설정
- [ ] SEO 점수 확인

### 8.4 접근성 개선
- [ ] 모든 인터랙티브 요소에 ARIA labels 추가
- [ ] 키보드 네비게이션 테스트
- [ ] 포커스 표시 명확화
- [ ] alt 텍스트 추가
- [ ] 색상 대비 검사 (WCAG AA 기준)
- [ ] 스크린 리더 테스트

**체크리스트:**
- [ ] ARIA labels 추가 완료
- [ ] 키보드 네비게이션 가능
- [ ] 색상 대비 기준 충족
- [ ] Lighthouse 접근성 점수 90+ 달성

### 8.5 에러 바운더리 추가
- [ ] `src/components/ErrorBoundary.tsx` 작성
  - [ ] React Error Boundary 구현
  - [ ] 에러 UI 디자인
  - [ ] 에러 로깅 (콘솔 또는 Sentry)
  - [ ] "다시 시도" 버튼
- [ ] layout.tsx에 Error Boundary 추가
- [ ] 각 주요 페이지에 Error Boundary 추가

**체크리스트:**
- [ ] Error Boundary 정상 작동
- [ ] 에러 UI 표시
- [ ] 사용자 친화적 메시지

### 8.6 로딩 상태 개선
- [ ] Suspense 경계 추가
- [ ] 페이지별 loading.tsx 작성
  - [ ] /bookings/loading.tsx
  - [ ] /bookings/new/loading.tsx
- [ ] Skeleton UI 적용

**체크리스트:**
- [ ] 로딩 상태 개선
- [ ] Skeleton UI 정상 표시
- [ ] 사용자 경험 향상

### 8.7 크로스 브라우저 테스트
- [ ] Chrome 테스트
- [ ] Safari 테스트
- [ ] Firefox 테스트
- [ ] Edge 테스트
- [ ] 터치 디바이스 테스트
  - [ ] iPad
  - [ ] 터치 스크린 모니터

**체크리스트:**
- [ ] 모든 브라우저에서 정상 작동
- [ ] 터치 인터페이스 정상
- [ ] 반응형 디자인 확인

### 8.8 환경 변수 검증
- [ ] 환경 변수 존재 여부 검증
- [ ] 런타임 에러 방지
- [ ] .env.example 파일 최신화

**체크리스트:**
- [ ] 환경 변수 검증 로직 추가
- [ ] 누락 시 명확한 에러 메시지

### 8.9 TypeScript 엄격 모드 검증
- [ ] tsconfig.json strict 모드 확인
- [ ] any 타입 제거
- [ ] 모든 타입 오류 해결

**체크리스트:**
- [ ] TypeScript 컴파일 오류 0개
- [ ] strict 모드 활성화
- [ ] any 타입 최소화

---

## Phase 9: 배포 및 모니터링 (예상 1일)

### 9.1 Production 환경 변수 설정
- [ ] Vercel Dashboard에서 환경 변수 설정
  - [ ] NEXT_PUBLIC_SUPABASE_URL (Production)
  - [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY (Production)
- [ ] 환경 변수 값 확인
- [ ] Vercel 프로젝트 설정 확인

**체크리스트:**
- [ ] Production 환경 변수 설정 완료
- [ ] Supabase Production 프로젝트 연결

### 9.2 Supabase Production 데이터베이스 설정
- [ ] Production Supabase 프로젝트 생성 또는 기존 프로젝트 사용
- [ ] 마이그레이션 Production에 적용
  ```bash
  pnpm supabase db push --linked
  ```
- [ ] Seed 데이터 삽입
  - [ ] 회의실 3개
  - [ ] 테스트 참여자 데이터
- [ ] RLS 정책 확인
- [ ] Database Functions 확인

**체크리스트:**
- [ ] Production DB 마이그레이션 완료
- [ ] Seed 데이터 삽입 완료
- [ ] RLS 정상 작동

### 9.3 Production 배포
- [ ] GitHub main 브랜치에 최종 코드 푸시
  ```bash
  git add .
  git commit -m "chore: prepare for production deployment"
  git push origin main
  ```
- [ ] Vercel 자동 배포 확인
- [ ] 배포 로그 확인
- [ ] 배포 성공 확인

**체크리스트:**
- [ ] Vercel 배포 성공
- [ ] 배포 URL 접속 가능
- [ ] 모든 기능 정상 작동

### 9.4 Production 테스트
- [ ] 메인 페이지 접속 테스트
- [ ] 예약 생성 테스트
  - [ ] 정상 케이스
  - [ ] 에러 케이스 (중복 예약 등)
- [ ] 예약 조회 테스트
- [ ] 예약 수정 테스트
- [ ] 필터링 기능 테스트
- [ ] 실시간 동기화 테스트 (여러 탭)
- [ ] 모바일 반응형 테스트

**체크리스트:**
- [ ] 모든 기능 정상 작동
- [ ] 에러 핸들링 정상
- [ ] 성능 목표 달성

### 9.5 도메인 연결 (선택적)
- [ ] 커스텀 도메인 구매 (선택적)
- [ ] Vercel에 도메인 추가
- [ ] DNS 설정
- [ ] SSL 인증서 확인

**체크리스트:**
- [ ] 커스텀 도메인 연결 (선택 시)
- [ ] HTTPS 정상 작동

### 9.6 에러 모니터링 설정
- [ ] Vercel Analytics 활성화
  ```bash
  pnpm add @vercel/analytics
  ```
- [ ] Web Vitals 추적
- [ ] 에러 추적 설정
- [ ] (선택적) Sentry 설정

**체크리스트:**
- [ ] Analytics 활성화
- [ ] 에러 로깅 작동
- [ ] 대시보드 접속 가능

### 9.7 성능 모니터링
- [ ] Lighthouse 점수 확인 (Production)
  - [ ] Performance: 90+
  - [ ] Accessibility: 90+
  - [ ] Best Practices: 90+
  - [ ] SEO: 90+
- [ ] Core Web Vitals 확인
  - [ ] LCP < 2.5s
  - [ ] FID < 100ms
  - [ ] CLS < 0.1

**체크리스트:**
- [ ] Lighthouse 점수 목표 달성
- [ ] Core Web Vitals 기준 충족

### 9.8 문서화
- [ ] README.md 업데이트
  - [ ] 프로젝트 소개
  - [ ] 기술 스택
  - [ ] 설치 방법
  - [ ] 환경 변수 설정
  - [ ] 개발 서버 실행
  - [ ] 배포 방법
- [ ] .env.example 최종 확인
- [ ] 주석 및 코드 문서화

**체크리스트:**
- [ ] README.md 작성 완료
- [ ] 코드 주석 충분
- [ ] 문서화 완료

### 9.9 최종 체크리스트
- [ ] 모든 PRD 요구사항 충족 확인
  - [ ] 일정 생성 기능
  - [ ] 일정 조회 기능
  - [ ] 일정 수정 기능
  - [ ] 참여자 관리 기능
  - [ ] 중복 예약 방지
  - [ ] 실시간 동기화
- [ ] 비기능적 요구사항 충족
  - [ ] 성능 목표 달성
  - [ ] 키오스크 UI/UX 최적화
  - [ ] 보안 요구사항 충족
  - [ ] 접근성 기준 충족
- [ ] GitHub 리포지토리 정리
  - [ ] 불필요한 파일 제거
  - [ ] .gitignore 확인
  - [ ] 브랜치 정리

**체크리스트:**
- [ ] 모든 기능 요구사항 충족
- [ ] 모든 비기능 요구사항 충족
- [ ] 배포 완료

---

## 📊 개발 완료 기준

### 기능 요구사항
- [x] 일정 생성 (회의실 예약)
- [x] 일정 조회 (날짜별, 회의실별 필터링)
- [x] 일정 수정 (모든 필드 수정 가능)
- [x] 참여자 관리 (검색, 추가, 제거)
- [x] 중복 예약 방지 (회의실, 참여자)
- [x] 실시간 동기화

### 비기능 요구사항
- [x] 예약 소요 시간 2분 이내 (목표 달성)
- [x] 이중 예약 오류율 0%
- [x] 키오스크 UI 최적화 (터치 영역 56px+)
- [x] 성능 목표 달성 (Lighthouse 90+)
- [x] 접근성 기준 충족
- [x] 보안 요구사항 충족

### 배포
- [x] Vercel 배포 완료
- [x] Supabase Production DB 설정 완료
- [x] 커스텀 도메인 연결 (선택적)
- [x] 에러 모니터링 활성화

---

## 🔄 향후 개선 사항 (v1.1 이후)

### Phase 10: 추가 기능 (우선순위 낮음)
- [ ] 예약 삭제 기능
- [ ] 반복 일정 기능
- [ ] 회의실 통계 대시보드
- [ ] QR 코드 체크인
- [ ] 이메일 알림
- [ ] Google Calendar 연동
- [ ] 관리자 페이지
- [ ] 다국어 지원 (i18n)

---

## 📝 개발 시 주의사항

### 코드 품질
1. TypeScript strict 모드 준수
2. ESLint 규칙 준수
3. Prettier 포맷팅 적용
4. 의미있는 변수명 및 함수명 사용
5. 적절한 주석 작성

### PRD 준수
1. 모든 검증 규칙 구현
2. 정확한 에러 메시지 사용
3. UI/UX 와이어프레임 준수
4. 키오스크 최적화 (터치 영역, 폰트 크기)

### 성능
1. 불필요한 리렌더링 방지
2. 적절한 캐싱 전략
3. 이미지 최적화
4. Bundle 크기 최소화

### 보안
1. 환경 변수로 민감 정보 관리
2. Supabase RLS 정책 활용
3. XSS, SQL Injection 방지
4. HTTPS 통신

### 테스트
1. 각 기능별 수동 테스트
2. 엣지 케이스 테스트
3. 크로스 브라우저 테스트
4. 터치 디바이스 테스트

---

## ✅ 최종 점검 사항

배포 전 다음 항목을 반드시 확인하세요:

1. [ ] 모든 환경 변수가 올바르게 설정되었는가?
2. [ ] Supabase RLS 정책이 활성화되었는가?
3. [ ] 모든 TypeScript 오류가 해결되었는가?
4. [ ] ESLint 오류가 없는가?
5. [ ] 모든 PRD 요구사항이 충족되었는가?
6. [ ] Lighthouse 점수가 90점 이상인가?
7. [ ] 크로스 브라우저 테스트를 완료했는가?
8. [ ] README.md가 최신 상태인가?
9. [ ] .env.example이 업데이트되었는가?
10. [ ] GitHub 리포지토리가 정리되었는가?

---

**이 tasks.md 파일은 실제 개발 시 참조할 상세 가이드입니다.**
**각 Phase를 순차적으로 진행하며 체크리스트를 완료해 나가세요.**
