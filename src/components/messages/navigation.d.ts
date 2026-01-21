import React from 'react';
/**
 * The navigation component props.
 */
type NavigationProps = {
  /**
   * The reference to the messages container.
   */
  refMsgBox: React.RefObject<HTMLDivElement>;
  /**
   * Whether all the messages has been rendered once on first display.
   */
  allRendered: boolean;
};
/**
 * The navigation component, to navigate to unread messages.
 */
export declare function Navigation(props: NavigationProps): JSX.Element;
export {};
