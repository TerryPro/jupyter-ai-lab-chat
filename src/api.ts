/**
 * API client for the simplified Jupyter AI chat
 */

export interface Message {
  id: string;
  body: string;
  sender: string;
  time: number;
  kind?: 'tool_call' | 'tool_result' | 'assistant';
}

export interface NewMessage {
  body: string;
  sender: string;
  time?: number;
}

/**
 * 将后端返回的错误文本规范化为可读信息，避免直接展示 HTML 页面。
 */
function formatBackendError(
  status: number,
  statusText: string,
  responseText: string,
  requestUrl: string
): string {
  const text = (responseText ?? '').trim();
  const isHtml = /^<!doctype html>/i.test(text) || /^<html[\s>]/i.test(text);

  if (isHtml) {
    if (status === 404) {
      return `后端接口不存在（404）。请确认已启用 jupyter_ai_lab_agent 服务端扩展并重启服务：${requestUrl}`;
    }
    return `后端返回了 HTML 错误页（HTTP ${status} ${statusText}）：${requestUrl}`;
  }

  if (!text) {
    return `后端请求失败（HTTP ${status} ${statusText}）：${requestUrl}`;
  }

  if (text.length > 500) {
    return `${text.slice(0, 500)}…`;
  }

  return text;
}

/**
 * API client for communicating with the Jupyter AI Lab chat backend
 */
export class ChatAPI {
  private baseUrl: string;

  constructor(baseUrl: string = '/api/jupyter-ai-lab/chat') {
    this.baseUrl = baseUrl;
  }

  /**
   * Send a message to the chat backend
   */
  async sendMessage(roomId: string, message: NewMessage): Promise<void> {
    const url = `${this.baseUrl}/${roomId}/messages`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(message)
    });

    if (!response.ok) {
      const errorText = await response.text();
      const msg = formatBackendError(
        response.status,
        response.statusText,
        errorText,
        url
      );
      throw new Error(`发送消息失败：${msg}`);
    }
  }

  /**
   * Get message history for a room
   */
  async getMessages(roomId: string): Promise<Message[]> {
    const url = `${this.baseUrl}/${roomId}/messages`;
    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text();
      const msg = formatBackendError(
        response.status,
        response.statusText,
        errorText,
        url
      );
      throw new Error(`获取消息失败：${msg}`);
    }

    return response.json();
  }

  /**
   * List available chat rooms
   */
  async listChats(): Promise<string[]> {
    // baseUrl is usually /api/jupyter-ai-lab/chat
    // We need /api/jupyter-ai-lab/chats
    const url = this.baseUrl.replace(/\/chat$/, '/chats');
    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text();
      const msg = formatBackendError(
        response.status,
        response.statusText,
        errorText,
        url
      );
      throw new Error(`获取聊天列表失败：${msg}`);
    }

    return response.json();
  }

  /**
   * Subscribe to message stream using Server-Sent Events
   */
  subscribeToMessages(
    roomId: string,
    callback: (message: Message) => void
  ): () => void {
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
