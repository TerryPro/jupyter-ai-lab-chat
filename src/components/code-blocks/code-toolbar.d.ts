/// <reference types="react" />
import { IChatModel } from '../../model';
export type CodeToolbarProps = {
  /**
   * The chat model.
   */
  model: IChatModel;
  /**
   * The content of the Markdown code block this component is attached to.
   */
  content: string;
};
export declare function CodeToolbar(props: CodeToolbarProps): JSX.Element;
