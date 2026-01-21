/**
 * API client for the simplified Jupyter AI chat
 */
export interface Message {
  id: string;
  body: string;
  sender: string;
  time: number;
}
export interface NewMessage {
  body: string;
  sender: string;
  time?: number;
}
/**
 * API client for communicating with the Jupyter AI Lab chat backend
 */
export declare class ChatAPI {
  private baseUrl;
  constructor(baseUrl?: string);
  /**
   * Send a message to the chat backend
   */
  sendMessage(roomId: string, message: NewMessage): Promise<void>;
  /**
   * Get message history for a room
   */
  getMessages(roomId: string): Promise<Message[]>;
  /**
   * Subscribe to message stream using Server-Sent Events
   */
  subscribeToMessages(
    roomId: string,
    callback: (message: Message) => void
  ): () => void;
}
