/// <reference types="react" />
import { SxProps, Theme } from '@mui/material';
import { IInputModel } from '../../input-model';
export declare function ChatInput(props: ChatInput.IProps): JSX.Element;
/**
 * The chat input namespace.
 */
export declare namespace ChatInput {
  /**
   * The properties of the react element.
   */
  interface IProps {
    /**
     * The input model.
     */
    model: IInputModel;
    /**
     * The function to be called to cancel editing.
     */
    onCancel?: () => unknown;
    /**
     * Custom mui/material styles.
     */
    sx?: SxProps<Theme>;
    /**
     * Whether the input is in edit mode (editing an existing message).
     * Defaults to false (new message mode).
     */
    edit?: boolean;
  }
}
