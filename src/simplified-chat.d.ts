/**
 * Simplified chat manager for Jupyter AI Lab
 */
import { Message } from './api';
/**
 * Simplified chat manager that handles messages and API communication
 */
export declare class SimplifiedChat {
  private messages;
  private api;
  private roomId;
  private unsubscribe?;
  private messageCallbacks;
  constructor(roomId?: string);
  /**
   * Initialize the chat by loading message history and setting up SSE
   */
  initialize(): Promise<void>;
  /**
   * Send a message
   */
  sendMessage(body: string, sender: string): Promise<void>;
  /**
   * Get current messages
   */
  getMessages(): Message[];
  /**
   * Add a callback for message updates
   */
  onMessagesChanged(callback: (messages: Message[]) => void): () => void;
  /**
   * Notify all message callbacks
   */
  private notifyMessageCallbacks;
  /**
   * Clean up resources
   */
  destroy(): void;
}
