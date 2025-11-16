// Application-level types for the database
// These will be replaced with auto-generated types once we run: npx supabase gen types typescript

export interface MeetingRoom {
  id: string;
  name: string;
  capacity: number;
  created_at: string;
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Meeting {
  id: string;
  name: string;
  start_time: string;
  end_time: string;
  room_id: string;
  created_at: string;
  updated_at: string;
}

export interface MeetingParticipant {
  meeting_id: string;
  participant_id: string;
}

// Extended types with relations
export interface MeetingWithDetails extends Meeting {
  room: MeetingRoom;
  participants: Participant[];
}

// Form input types
export interface CreateBookingInput {
  name: string;
  startTime: Date;
  endTime: Date;
  roomId: string;
  participantIds: string[];
}

export interface UpdateBookingInput extends Partial<CreateBookingInput> {
  id: string;
}

// Filter types
export interface BookingFilters {
  date?: Date;
  roomId?: string;
}
