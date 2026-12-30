import { io } from "socket.io-client"
import type { Socket } from "socket.io-client"
import type { ClientToServerEvents, ServerToClientEvents } from "@repo/types"

export const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io(
  "http://localhost:5005",
  {
    autoConnect: false,
  },
)
