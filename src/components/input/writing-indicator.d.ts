/// <reference types="react" />
import { IChatModel } from '../../model';
/**
 * The input writing indicator component props.
 */
export interface IInputWritingIndicatorProps {
  /**
   * The list of users currently writing.
   */
  writers: IChatModel.IWriter[];
}
/**
 * The input writing indicator component, displaying typing status in the chat input area.
 */
export declare function InputWritingIndicator(
  props: IInputWritingIndicatorProps
): JSX.Element;
