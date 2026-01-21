/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */

/**
 * Simplified message interface for Jupyter AI Lab
 */
export interface Message {
  id: string;
  body: string;
  sender: string;
  time: number;
}

/**
 * New message interface for sending messages
 */
export interface INewMessage {
  body: string;
  id?: string;
}

/**
 * Chat configuration interface
 */
export interface ChatConfig {
  roomId?: string;
  currentUser?: string;
  apiBaseUrl?: string;
}

/**
 * User interface
 */
export interface IUser {
  username: string;
  name?: string;
  display_name?: string;
  initials?: string;
  color?: string;
  avatar_url?: string;
  mention_name?: string;
  bot?: boolean;
}

/**
 * Attachment interface
 */
export type IAttachment = IFileAttachment | INotebookAttachment;

export interface IFileAttachment {
  type: 'file';
  value: string;
  mimetype?: string;
  selection?: any; // IAttachmentSelection
}

export interface INotebookAttachmentCell {
  id: string;
  input_type: 'code' | 'markdown' | 'raw';
}

export interface INotebookAttachment {
  type: 'notebook';
  value: string;
  cells: INotebookAttachmentCell[];
}

/**
 * Chat message interface
 */
export interface IChatMessage {
  type: 'msg';
  body: string;
  id: string;
  time: number;
  sender: IUser;
  attachments?: IAttachment[];
  mentions?: IUser[];
  raw_time?: boolean;
  deleted?: boolean;
  edited?: boolean;
  stacked?: boolean;
}

/**
 * Chat history interface
 */
export interface IChatHistory {
  messages: IChatMessage[];
}

/**
 * Configuration interface
 */
export interface IConfig {
  [key: string]: any;
}

/**
 * Chat area type
 */
export type ChatArea = 'main' | 'sidebar' | 'panel';

/**
 * Backward compatibility alias
 */
export type NewMessage = INewMessage;
