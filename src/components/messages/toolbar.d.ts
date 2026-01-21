/// <reference types="react" />
/**
 * The toolbar attached to a message.
 */
export declare function MessageToolbar(
  props: MessageToolbar.IProps
): JSX.Element;
export declare namespace MessageToolbar {
  interface IProps {
    edit?: () => void;
    delete?: () => void;
  }
}
