import type { ClientToServerEvents, ServerToClientEvents } from "@repo/types"
import type { DefaultEventsMap, Server, Socket } from "socket.io"

interface ChatSocketData {
  userId: string
}

export type ChatServer = Server<
  ClientToServerEvents,
  ServerToClientEvents,
  DefaultEventsMap,
  ChatSocketData
>

export type ChatSocket = Socket<
  ClientToServerEvents,
  ServerToClientEvents,
  DefaultEventsMap,
  ChatSocketData
>
