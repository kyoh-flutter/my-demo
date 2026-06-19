export type ClimbingStyle = 'lead' | 'boulder' | 'outdoor';
export type ScheduleDay = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export type ScheduleTime = 'morning' | 'afternoon' | 'evening';

export interface Schedule {
  day: ScheduleDay;
  time: ScheduleTime;
}

export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  belay: number;
  punctuality: number;
  communication: number;
  safety: number;
  wouldMatch: number;
  comment: string;
  createdAt: string;
}

export interface Partner {
  id: string;
  name: string;
  emoji: string;
  level: string;
  styles: ClimbingStyle[];
  gym: string;
  city: string;
  schedules: Schedule[];
  certVerified: boolean;
  matchCount: number;
  reviews: Review[];
  trustScore: number;
  bio: string;
}

export type MatchStatus = 'pending' | 'accepted' | 'rejected' | 'completed';

export interface MatchRequest {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  status: MatchStatus;
  createdAt: string;
  gym?: string;
  date?: string;
}

export interface ChatMessage {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface ReviewDraft {
  matchId: string;
  partnerId: string;
  partnerName: string;
  belay: number;
  punctuality: number;
  communication: number;
  safety: number;
  wouldMatch: number;
  comment: string;
}

export type FilterLevel = 'all' | '5.9이하' | '5.10' | '5.11' | '5.12이상' | 'V4이하' | 'V5-V7' | 'V8이상';
export type FilterDay = 'all' | ScheduleDay;
export type FilterCity = 'all' | '서울' | '경기' | '부산' | '기타';

export interface Filters {
  city: FilterCity;
  level: FilterLevel;
  day: FilterDay;
  style: ClimbingStyle | 'all';
}
