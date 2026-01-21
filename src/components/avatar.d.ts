/// <reference types="react" />
import { IUser } from '../types';
/**
 * The avatar props.
 */
type AvatarProps = {
  /**
   * The user to display an avatar.
   */
  user: IUser;
  /**
   * Whether the avatar should be small.
   */
  small?: boolean;
};
/**
 * The avatar component.
 */
export declare function Avatar(props: AvatarProps): JSX.Element | null;
export {};
