'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MatchRequest, ChatMessage, ReviewDraft, Filters } from './types';
import { INITIAL_MATCHES, INITIAL_CHATS } from './data';

interface BelayState {
  matches: MatchRequest[];
  chats: ChatMessage[];
  sentRequestIds: string[];
  filters: Filters;

  sendRequest: (partnerId: string, message: string) => void;
  acceptMatch: (matchId: string) => void;
  rejectMatch: (matchId: string) => void;
  completeMatch: (matchId: string, gym: string, date: string) => void;
  sendChat: (matchId: string, text: string) => void;
  submitReview: (draft: ReviewDraft) => void;
  setFilters: (f: Partial<Filters>) => void;
}

export const useBelayStore = create<BelayState>()(
  persist(
    (set, get) => ({
      matches: INITIAL_MATCHES,
      chats: INITIAL_CHATS,
      sentRequestIds: [],
      filters: { city: 'all', level: 'all', day: 'all', style: 'all' },

      sendRequest: (partnerId, message) => {
        const newMatch: MatchRequest = {
          id: `m${Date.now()}`,
          senderId: 'me',
          receiverId: partnerId,
          message,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          matches: [...s.matches, newMatch],
          sentRequestIds: [...s.sentRequestIds, partnerId],
        }));
      },

      acceptMatch: (matchId) =>
        set((s) => ({
          matches: s.matches.map((m) =>
            m.id === matchId ? { ...m, status: 'accepted' } : m
          ),
        })),

      rejectMatch: (matchId) =>
        set((s) => ({
          matches: s.matches.map((m) =>
            m.id === matchId ? { ...m, status: 'rejected' } : m
          ),
        })),

      completeMatch: (matchId, gym, date) =>
        set((s) => ({
          matches: s.matches.map((m) =>
            m.id === matchId ? { ...m, status: 'completed', gym, date } : m
          ),
        })),

      sendChat: (matchId, text) => {
        const msg: ChatMessage = {
          id: `c${Date.now()}`,
          matchId,
          senderId: 'me',
          text,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ chats: [...s.chats, msg] }));
      },

      submitReview: (draft) => {
        // mark match completed (review submitted = done)
        set((s) => ({
          matches: s.matches.map((m) =>
            m.id === draft.matchId ? { ...m, status: 'completed' } : m
          ),
        }));
      },

      setFilters: (f) =>
        set((s) => ({ filters: { ...s.filters, ...f } })),
    }),
    { name: 'belay-store' }
  )
);
