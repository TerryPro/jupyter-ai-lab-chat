import { PromiseDelegate } from '@lumino/coreutils';
import React from 'react';
import { IChatMessage } from '../../types';
/**
 * The message component props.
 */
type ChatMessageProps = {
  /**
   * The message to display.
   */
  message: IChatMessage;
  /**
   * The index of the message in the list.
   */
  index: number;
  /**
   * The promise to resolve when the message is rendered.
   */
  renderedPromise: PromiseDelegate<void>;
};
/**
 * The message component body.
 */
export declare const ChatMessage: React.ForwardRefExoticComponent<
  ChatMessageProps & React.RefAttributes<HTMLDivElement>
>;
export {};
