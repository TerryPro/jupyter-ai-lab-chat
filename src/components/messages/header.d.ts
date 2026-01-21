/// <reference types="react" />
import { IChatMessage } from '../../types';
/**
 * The message header props.
 */
type ChatMessageHeaderProps = {
  /**
   * The chat message.
   */
  message: IChatMessage;
  /**
   * Whether this message is from the current user.
   */
  isCurrentUser?: boolean;
};
/**
 * The message header component.
 */
export declare function ChatMessageHeader(
  props: ChatMessageHeaderProps
): JSX.Element;
export {};
