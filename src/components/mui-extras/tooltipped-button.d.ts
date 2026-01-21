import {
  ButtonOwnProps,
  ButtonProps,
  SxProps,
  TooltipProps
} from '@mui/material';
import React from 'react';
export declare const TOOLTIPPED_WRAP_CLASS = 'jp-chat-tooltipped-wrap';
export declare const DEFAULT_BUTTON_PROPS: Partial<ButtonOwnProps>;
export declare const DEFAULT_BUTTON_SX: {
  minWidth: string;
  width: string;
  height: string;
  lineHeight: number;
  '&:disabled': {
    opacity: number;
  };
};
export declare const INPUT_TOOLBAR_BUTTON_SX: {
  backgroundColor: string;
  color: string;
  borderRadius: string;
  boxShadow: string;
  '&:hover': {
    backgroundColor: string;
    boxShadow: string;
  };
  '&:disabled': {
    backgroundColor: string;
    color: string;
    opacity: number;
  };
};
export type TooltippedButtonProps = {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  tooltip: string;
  children: JSX.Element;
  inputToolbar?: boolean;
  disabled?: boolean;
  placement?: TooltipProps['placement'];
  /**
   * The offset of the tooltip popup.
   *
   * The expected syntax is defined by the Popper library:
   * https://popper.js.org/docs/v2/modifiers/offset/
   */
  offset?: [number, number];
  'aria-label'?: string;
  /**
   * Props passed directly to the MUI `Button` component.
   */
  buttonProps?: ButtonProps;
  /**
   * Styles applied to the MUI `Button` component.
   */
  sx?: SxProps;
};
/**
 * A component that renders an MUI `Button` with a high-contrast tooltip
 * provided by `ContrastingTooltip`. This component differs from the MUI
 * defaults in the following ways:
 *
 * - Shows the tooltip on hover even if disabled.
 * - Renders the tooltip above the button by default.
 * - Renders the tooltip closer to the button by default.
 * - Lowers the opacity of the Button when disabled.
 * - Renders the Button with `line-height: 0` to avoid showing extra
 * vertical space in SVG icons.
 *
 * NOTE TO DEVS: Please keep this component's features synchronized with
 * features available to `TooltippedIconButton`.
 */
export declare function TooltippedButton(
  props: TooltippedButtonProps
): JSX.Element;
