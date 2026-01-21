/**
 * API client for the simplified Jupyter AI chat
 */
/**
 * API client for communicating with the Jupyter AI Lab chat backend
 */
export class ChatAPI {
  constructor(baseUrl = '/api/jupyter-ai-lab/chat') {
    this.baseUrl = baseUrl;
  }
  /**
   * Send a message to the chat backend
   */
  async sendMessage(roomId, message) {
    const response = await fetch(`${this.baseUrl}/${roomId}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(message)
    });
    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to send message: ${error}`);
    }
  }
  /**
   * Get message history for a room
   */
  async getMessages(roomId) {
    const response = await fetch(`${this.baseUrl}/${roomId}/messages`);
    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to get messages: ${error}`);
    }
    return response.json();
  }
  /**
   * Subscribe to message stream using Server-Sent Events
   */
  subscribeToMessages(roomId, callback) {
    const eventSource = new EventSource(`${this.baseUrl}/${roomId}/stream`);
    eventSource.onmessage = event => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'message') {
          callback(data);
        }
      } catch (error) {
        console.error('Failed to parse SSE message:', error);
      }
    };
    eventSource.onerror = error => {
      console.error('SSE error:', error);
      // Don't close the connection on error, let it retry
    };
    // Return cleanup function
    return () => {
      eventSource.close();
    };
  }
}
//# sourceMappingURL=api.js.map
