/// <reference types="react" />
import { IconButtonProps, SvgIconOwnProps, TooltipProps } from '@mui/material';
export type TooltippedIconButtonProps = {
  onClick: () => unknown;
  tooltip: string;
  children: JSX.Element;
  className?: string;
  inputToolbar?: boolean;
  disabled?: boolean;
  placement?: TooltipProps['placement'];
  /**
   * The font size of the icon. By default it will be set to 'small'.
   */
  fontSize?: SvgIconOwnProps['fontSize'];
  /**
   * The offset of the tooltip popup.
   *
   * The expected syntax is defined by the Popper library:
   * https://popper.js.org/docs/v2/modifiers/offset/
   */
  offset?: [number, number];
  'aria-label'?: string;
  /**
   * Props passed directly to the MUI `IconButton` component.
   */
  iconButtonProps?: IconButtonProps;
};
/**
 * A component that renders an MUI `IconButton` with a high-contrast tooltip
 * provided by `ContrastingTooltip`. This component differs from the MUI
 * defaults in the following ways:
 *
 * - Shows the tooltip on hover even if disabled.
 * - Renders the tooltip above the button by default.
 * - Renders the tooltip closer to the button by default.
 * - Lowers the opacity of the IconButton when disabled.
 * - Renders the IconButton with `line-height: 0` to avoid showing extra
 * vertical space in SVG icons.
 */
export declare function TooltippedIconButton(
  props: TooltippedIconButtonProps
): JSX.Element;
