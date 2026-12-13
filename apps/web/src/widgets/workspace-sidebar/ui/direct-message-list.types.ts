import type { Conversation } from "../../../entities/direct-message";

export interface DirectMessageListProps {
  workspaceId: string;
  conversations: readonly Conversation[];
}
