/// <reference types="react" />
import { IChatMessage } from '../../types';
/**
 * The chat footer component properties.
 */
export interface IMessageFootersProps {
  /**
   * The chat model.
   */
  message: IChatMessage;
}
/**
 * The chat footer component, which displays footer components on a row according to
 * their respective positions.
 */
export declare function MessageFooterComponent(
  props: IMessageFootersProps
): JSX.Element | null;
