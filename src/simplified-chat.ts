/**
 * Simplified chat manager for Jupyter AI Lab
 */

import { ChatAPI, Message, NewMessage } from './api';

/**
 * Simplified chat manager that handles messages and API communication
 */
export class SimplifiedChat {
  private messages: Message[] = [];
  private api: ChatAPI;
  private roomId: string;
  private unsubscribe?: () => void;
  private initializing?: Promise<void>;
  private messageCallbacks: ((messages: Message[]) => void)[] = [];

  constructor(roomId: string = 'default') {
    this.roomId = roomId;
    this.api = new ChatAPI();
  }

  /**
   * Initialize the chat by loading message history and setting up SSE
   */
  async initialize(): Promise<void> {
    if (this.initializing) {
      return this.initializing;
    }

    this.initializing = this.initializeInternal();
    try {
      await this.initializing;
    } finally {
      this.initializing = undefined;
    }
  }

  /**
   * 实际执行初始化的内部方法，用于避免重复建立 SSE 连接。
   */
  private async initializeInternal(): Promise<void> {
    try {
      if (this.unsubscribe) {
        this.unsubscribe();
        this.unsubscribe = undefined;
      }

      // Load message history
      this.messages = await this.api.getMessages(this.roomId);

      // Set up SSE subscription
      this.unsubscribe = this.api.subscribeToMessages(this.roomId, message => {
        const existingIndex = this.messages.findIndex(m => m.id === message.id);
        if (existingIndex !== -1) {
          const existing = this.messages[existingIndex];
          const nextBody = message.body.startsWith(existing.body)
            ? message.body
            : existing.body + message.body;
          this.messages[existingIndex] = {
            ...existing,
            body: nextBody,
            time: message.time
          };
        } else {
          this.messages.push(message);
        }
        this.notifyMessageCallbacks();
      });

      this.notifyMessageCallbacks();
    } catch (error) {
      console.error('Failed to initialize chat:', error);
      throw error;
    }
  }

  /**
   * Send a message
   */
  async sendMessage(body: string, sender: string): Promise<void> {
    const message: NewMessage = {
      body,
      sender,
      time: Date.now()
    };

    // Add to local messages immediately for UI responsiveness
    const tempMessage: Message = {
      id: `temp-${Date.now()}`,
      ...message,
      time: message.time!
    };
    this.messages.push(tempMessage);
    this.notifyMessageCallbacks();

    try {
      await this.api.sendMessage(this.roomId, message);
    } catch (error) {
      console.error('Failed to send message:', error);
      // Remove the temporary message on failure
      this.messages = this.messages.filter(msg => msg.id !== tempMessage.id);
      this.notifyMessageCallbacks();
      throw error;
    }
  }

  /**
   * Get current messages
   */
  getMessages(): Message[] {
    return [...this.messages];
  }

  /**
   * Add a callback for message updates
   */
  onMessagesChanged(callback: (messages: Message[]) => void): () => void {
    this.messageCallbacks.push(callback);

    // Return cleanup function
    return () => {
      const index = this.messageCallbacks.indexOf(callback);
      if (index > -1) {
        this.messageCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Notify all message callbacks
   */
  private notifyMessageCallbacks(): void {
    const messages = this.getMessages();
    this.messageCallbacks.forEach(callback => {
      try {
        callback(messages);
      } catch (error) {
        console.error('Error in message callback:', error);
      }
    });
  }

  /**
   * Clean up resources
   */
  destroy(): void {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = undefined;
    }
    this.messageCallbacks = [];
  }
}
