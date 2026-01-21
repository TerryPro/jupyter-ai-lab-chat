/// <reference types="react" />
/**
 * The component props.
 */
export interface IWelcomeMessageProps {
  /**
   * The content of the welcome message (markdown).
   */
  content: string;
}
/**
 * The welcome message component.
 * This message is displayed on top of the chat messages, and is rendered using a
 * markdown renderer.
 */
export declare function WelcomeMessage(
  props: IWelcomeMessageProps
): JSX.Element;
