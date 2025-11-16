-- Seed data for meeting_rooms
INSERT INTO meeting_rooms (name, capacity) VALUES
  ('3인실', 3),
  ('5인실', 5),
  ('10인실', 10);

-- Seed data for participants (테스트용 참여자 10명)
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

-- Seed data for sample meetings (테스트용 예약 3개)
-- 오늘 14:00-15:00 3인실 예약
INSERT INTO meetings (name, start_time, end_time, room_id)
VALUES (
  '클라이언트 미팅',
  DATE_TRUNC('day', NOW()) + INTERVAL '14 hours',
  DATE_TRUNC('day', NOW()) + INTERVAL '15 hours',
  (SELECT id FROM meeting_rooms WHERE name = '3인실')
);

-- 오늘 16:00-18:00 5인실 예약
INSERT INTO meetings (name, start_time, end_time, room_id)
VALUES (
  '팀 기획회의',
  DATE_TRUNC('day', NOW()) + INTERVAL '16 hours',
  DATE_TRUNC('day', NOW()) + INTERVAL '18 hours',
  (SELECT id FROM meeting_rooms WHERE name = '5인실')
);

-- 내일 10:00-12:00 10인실 예약
INSERT INTO meetings (name, start_time, end_time, room_id)
VALUES (
  '전체 회의',
  DATE_TRUNC('day', NOW() + INTERVAL '1 day') + INTERVAL '10 hours',
  DATE_TRUNC('day', NOW() + INTERVAL '1 day') + INTERVAL '12 hours',
  (SELECT id FROM meeting_rooms WHERE name = '10인실')
);

-- Add participants to meetings
-- 클라이언트 미팅 참여자 (2명)
INSERT INTO meeting_participants (meeting_id, participant_id)
SELECT
  (SELECT id FROM meetings WHERE name = '클라이언트 미팅'),
  id
FROM participants
WHERE email IN ('kim.cs@example.com', 'lee.yh@example.com');

-- 팀 기획회의 참여자 (4명)
INSERT INTO meeting_participants (meeting_id, participant_id)
SELECT
  (SELECT id FROM meetings WHERE name = '팀 기획회의'),
  id
FROM participants
WHERE email IN ('park.ms@example.com', 'choi.jw@example.com', 'jung.sj@example.com', 'kang.dw@example.com');

-- 전체 회의 참여자 (8명)
INSERT INTO meeting_participants (meeting_id, participant_id)
SELECT
  (SELECT id FROM meetings WHERE name = '전체 회의'),
  id
FROM participants
WHERE email IN (
  'kim.cs@example.com',
  'lee.yh@example.com',
  'park.ms@example.com',
  'choi.jw@example.com',
  'jung.sj@example.com',
  'kang.dw@example.com',
  'yoon.sy@example.com',
  'lim.hn@example.com'
);
