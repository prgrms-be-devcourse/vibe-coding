import { supabase } from './client';
import type {
  MeetingWithDetails,
  Meeting,
  MeetingRoom,
  Participant,
  CreateBookingInput,
  UpdateBookingInput,
  BookingFilters,
} from './types';

// Meeting Rooms Queries
export async function fetchRooms(): Promise<MeetingRoom[]> {
  const { data, error } = await supabase
    .from('meeting_rooms')
    .select('*')
    .order('capacity', { ascending: true });

  if (error) throw error;
  return data || [];
}

// Participants Queries
export async function searchParticipants(query: string): Promise<Participant[]> {
  const { data, error } = await supabase
    .from('participants')
    .select('*')
    .or(`name.ilike.%${query}%,email.ilike.%${query}%`)
    .limit(10);

  if (error) throw error;
  return data || [];
}

export async function fetchParticipantsByIds(ids: string[]): Promise<Participant[]> {
  if (ids.length === 0) return [];

  const { data, error } = await supabase
    .from('participants')
    .select('*')
    .in('id', ids);

  if (error) throw error;
  return data || [];
}

// Meetings Queries
export async function fetchBookings(filters?: BookingFilters): Promise<MeetingWithDetails[]> {
  let query = supabase
    .from('meetings')
    .select(`
      *,
      room:meeting_rooms(*),
      meeting_participants(
        participant:participants(*)
      )
    `)
    .order('start_time', { ascending: true });

  // Apply filters
  if (filters?.date) {
    const startOfDay = new Date(filters.date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(filters.date);
    endOfDay.setHours(23, 59, 59, 999);

    query = query
      .gte('start_time', startOfDay.toISOString())
      .lte('start_time', endOfDay.toISOString());
  }

  if (filters?.roomId) {
    query = query.eq('room_id', filters.roomId);
  }

  const { data, error } = await query;

  if (error) throw error;

  // Transform the data to match MeetingWithDetails type
  return (data || []).map((meeting: any) => ({
    ...meeting,
    participants: meeting.meeting_participants?.map((mp: any) => mp.participant) || [],
  }));
}

export async function fetchBookingById(id: string): Promise<MeetingWithDetails | null> {
  const { data, error } = await supabase
    .from('meetings')
    .select(`
      *,
      room:meeting_rooms(*),
      meeting_participants(
        participant:participants(*)
      )
    `)
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw error;
  }

  if (!data) return null;

  // Transform the data
  return {
    ...data,
    participants: data.meeting_participants?.map((mp: any) => mp.participant) || [],
  };
}

// Create Meeting
export async function createBooking(input: CreateBookingInput): Promise<Meeting> {
  // First, check room availability
  const { data: isRoomAvailable } = await supabase.rpc('check_room_availability', {
    p_room_id: input.roomId,
    p_start_time: input.startTime.toISOString(),
    p_end_time: input.endTime.toISOString(),
  });

  if (!isRoomAvailable) {
    throw new Error('선택한 회의실은 해당 시간에 예약되어 있습니다');
  }

  // Check participants availability
  for (const participantId of input.participantIds) {
    const { data: isParticipantAvailable } = await supabase.rpc('check_participant_availability', {
      p_participant_id: participantId,
      p_start_time: input.startTime.toISOString(),
      p_end_time: input.endTime.toISOString(),
    });

    if (!isParticipantAvailable) {
      // Get participant name for error message
      const { data: participant } = await supabase
        .from('participants')
        .select('name')
        .eq('id', participantId)
        .single();

      throw new Error(`${participant?.name || '참여자'}님은 해당 시간에 다른 일정이 있습니다`);
    }
  }

  // Create meeting
  const { data: meeting, error: meetingError } = await supabase
    .from('meetings')
    .insert({
      name: input.name,
      start_time: input.startTime.toISOString(),
      end_time: input.endTime.toISOString(),
      room_id: input.roomId,
    })
    .select()
    .single();

  if (meetingError) throw meetingError;

  // Add participants
  if (input.participantIds.length > 0) {
    const { error: participantsError } = await supabase
      .from('meeting_participants')
      .insert(
        input.participantIds.map(participantId => ({
          meeting_id: meeting.id,
          participant_id: participantId,
        }))
      );

    if (participantsError) {
      // Rollback: delete the created meeting
      await supabase.from('meetings').delete().eq('id', meeting.id);
      throw participantsError;
    }
  }

  return meeting;
}

// Update Meeting
export async function updateBooking(id: string, input: Partial<CreateBookingInput>): Promise<Meeting> {
  const updateData: any = {};

  if (input.name !== undefined) updateData.name = input.name;
  if (input.startTime !== undefined) updateData.start_time = input.startTime.toISOString();
  if (input.endTime !== undefined) updateData.end_time = input.endTime.toISOString();
  if (input.roomId !== undefined) updateData.room_id = input.roomId;

  // Check room availability if time or room changed
  if (input.roomId || input.startTime || input.endTime) {
    const currentMeeting = await fetchBookingById(id);
    if (!currentMeeting) throw new Error('예약을 찾을 수 없습니다');

    const roomId = input.roomId || currentMeeting.room_id;
    const startTime = input.startTime || new Date(currentMeeting.start_time);
    const endTime = input.endTime || new Date(currentMeeting.end_time);

    const { data: isRoomAvailable } = await supabase.rpc('check_room_availability', {
      p_room_id: roomId,
      p_start_time: startTime.toISOString(),
      p_end_time: endTime.toISOString(),
      p_exclude_meeting_id: id,
    });

    if (!isRoomAvailable) {
      throw new Error('선택한 회의실은 해당 시간에 예약되어 있습니다');
    }
  }

  // Update meeting
  const { data: meeting, error: meetingError } = await supabase
    .from('meetings')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (meetingError) throw meetingError;

  // Update participants if provided
  if (input.participantIds !== undefined) {
    // Check participants availability
    const startTime = input.startTime || new Date(meeting.start_time);
    const endTime = input.endTime || new Date(meeting.end_time);

    for (const participantId of input.participantIds) {
      const { data: isParticipantAvailable } = await supabase.rpc('check_participant_availability', {
        p_participant_id: participantId,
        p_start_time: startTime.toISOString(),
        p_end_time: endTime.toISOString(),
        p_exclude_meeting_id: id,
      });

      if (!isParticipantAvailable) {
        const { data: participant } = await supabase
          .from('participants')
          .select('name')
          .eq('id', participantId)
          .single();

        throw new Error(`${participant?.name || '참여자'}님은 해당 시간에 다른 일정이 있습니다`);
      }
    }

    // Delete existing participants
    await supabase
      .from('meeting_participants')
      .delete()
      .eq('meeting_id', id);

    // Add new participants
    if (input.participantIds.length > 0) {
      const { error: participantsError } = await supabase
        .from('meeting_participants')
        .insert(
          input.participantIds.map(participantId => ({
            meeting_id: id,
            participant_id: participantId,
          }))
        );

      if (participantsError) throw participantsError;
    }
  }

  return meeting;
}

// Delete Meeting
export async function deleteBooking(id: string): Promise<void> {
  const { error } = await supabase
    .from('meetings')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
