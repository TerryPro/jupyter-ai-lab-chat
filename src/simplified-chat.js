/**
 * Simplified chat manager for Jupyter AI Lab
 */
import { ChatAPI } from './api';
/**
 * Simplified chat manager that handles messages and API communication
 */
export class SimplifiedChat {
  constructor(roomId = 'default') {
    this.messages = [];
    this.messageCallbacks = [];
    this.roomId = roomId;
    this.api = new ChatAPI();
  }
  /**
   * Initialize the chat by loading message history and setting up SSE
   */
  async initialize() {
    try {
      // Load message history
      this.messages = await this.api.getMessages(this.roomId);
      // Set up SSE subscription
      this.unsubscribe = this.api.subscribeToMessages(this.roomId, message => {
        this.messages.push(message);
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
  async sendMessage(body, sender) {
    const message = {
      body,
      sender,
      time: Date.now()
    };
    // Add to local messages immediately for UI responsiveness
    const tempMessage = {
      id: `temp-${Date.now()}`,
      ...message,
      time: message.time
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
  getMessages() {
    return [...this.messages];
  }
  /**
   * Add a callback for message updates
   */
  onMessagesChanged(callback) {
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
  notifyMessageCallbacks() {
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
  destroy() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
    this.messageCallbacks = [];
  }
}
//# sourceMappingURL=simplified-chat.js.map
