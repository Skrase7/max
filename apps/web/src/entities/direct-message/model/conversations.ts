export interface Conversation {
  id: string;
  participantName: string;
  avatarUrl?: string | null;
}

export const MOCK_CONVERSATIONS: readonly Conversation[] = [
  { id: "user-1", participantName: "Пользователь 1" },
  { id: "user-2", participantName: "Пользователь 2" },
  { id: "user-3", participantName: "Пользователь 3" },
];
