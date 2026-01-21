import { PromiseDelegate } from '@lumino/coreutils';
import React from 'react';
/**
 * The type of the props for the MessageRenderer component.
 */
type MessageRendererProps = {
  /**
   * The string to render.
   */
  markdownStr: string;
  /**
   * The promise to resolve when the message is rendered.
   */
  rendered: PromiseDelegate<void>;
  /**
   * Whether to append the content to the existing content or not.
   */
  appendContent?: boolean;
  /**
   * The function to call to edit a message.
   */
  edit?: () => void;
  /**
   * the function to call to delete a message.
   */
  delete?: () => void;
};
/**
 * The message renderer base component.
 */
declare function MessageRendererBase(props: MessageRendererProps): JSX.Element;
export declare const MessageRenderer: React.MemoExoticComponent<
  typeof MessageRendererBase
>;
export {};
