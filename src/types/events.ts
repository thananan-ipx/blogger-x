
export interface CalendarEvent {
  id: string;
  title: string;
  description: string | null;
  start_time: string; // ISO string from Supabase
  end_time: string; // ISO string from Supabase
  location: string;
  category: string;
  image_url?: string | null;
  color?: string | null;
  created_at?: string;
  updated_at?: string;
}

// Legacy interface for backward compatibility with existing components
export interface LegacyCalendarEvent {
  id: string;
  title: string;
  description: string;
  startTime: string; // ISO string
  endTime: string; // ISO string
  location: string;
  category: string;
  imageUrl?: string;
  color?: string;
}

// Utility functions to convert between formats
export const convertToLegacyFormat = (event: CalendarEvent): LegacyCalendarEvent => ({
  id: event.id,
  title: event.title,
  description: event.description || '',
  startTime: event.start_time,
  endTime: event.end_time,
  location: event.location,
  category: event.category,
  imageUrl: event.image_url || undefined,
  color: event.color || undefined,
});

export const convertFromLegacyFormat = (event: LegacyCalendarEvent): Omit<CalendarEvent, 'id' | 'created_at' | 'updated_at'> => ({
  title: event.title,
  description: event.description,
  start_time: event.startTime,
  end_time: event.endTime,
  location: event.location,
  category: event.category,
  image_url: event.imageUrl || null,
  color: event.color || '#E5DEFF',
});
