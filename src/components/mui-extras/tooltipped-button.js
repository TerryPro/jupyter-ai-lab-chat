/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Button } from '@mui/material';
import React from 'react';
import { ContrastingTooltip } from './contrasting-tooltip';
export const TOOLTIPPED_WRAP_CLASS = 'jp-chat-tooltipped-wrap';
export const DEFAULT_BUTTON_PROPS = {
  size: 'small',
  variant: 'contained'
};
export const DEFAULT_BUTTON_SX = {
  minWidth: '24px',
  width: '24px',
  height: '24px',
  lineHeight: 0,
  '&:disabled': {
    opacity: 0.5
  }
};
export const INPUT_TOOLBAR_BUTTON_SX = {
  backgroundColor: 'var(--jp-brand-color1)',
  color: 'white',
  borderRadius: '4px',
  boxShadow: 'none',
  '&:hover': {
    backgroundColor: 'var(--jp-brand-color0)',
    boxShadow: 'none'
  },
  '&:disabled': {
    backgroundColor: 'var(--jp-border-color2)',
    color: 'var(--jp-ui-font-color3)',
    opacity: 0.5
  }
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
export function TooltippedButton(props) {
  var _a, _b, _c;
  return React.createElement(
    ContrastingTooltip,
    {
      title: props.tooltip,
      placement: (_a = props.placement) !== null && _a !== void 0 ? _a : 'top',
      slotProps: {
        popper: {
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [0, -8]
              }
            }
          ]
        }
      }
    },
    React.createElement(
      'span',
      { style: { cursor: 'default' }, className: TOOLTIPPED_WRAP_CLASS },
      React.createElement(
        Button,
        {
          ...DEFAULT_BUTTON_PROPS,
          ...props.buttonProps,
          onClick: props.onClick,
          disabled: props.disabled,
          sx: {
            ...DEFAULT_BUTTON_SX,
            ...(((_b = props.inputToolbar) !== null && _b !== void 0
              ? _b
              : true) && INPUT_TOOLBAR_BUTTON_SX),
            ...props.sx
          },
          'aria-label':
            (_c = props['aria-label']) !== null && _c !== void 0
              ? _c
              : props.tooltip
        },
        props.children
      )
    )
  );
}
//# sourceMappingURL=tooltipped-button.js.map
