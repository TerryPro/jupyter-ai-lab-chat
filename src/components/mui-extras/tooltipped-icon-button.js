/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { classes } from '@jupyterlab/ui-components';
import { IconButton } from '@mui/material';
import React from 'react';
import { ContrastingTooltip } from './contrasting-tooltip';
import {
  DEFAULT_BUTTON_PROPS,
  DEFAULT_BUTTON_SX,
  INPUT_TOOLBAR_BUTTON_SX,
  TOOLTIPPED_WRAP_CLASS
} from './tooltipped-button';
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
export function TooltippedIconButton(props) {
  var _a, _b, _c;
  // Override the default icon font size from 'medium' to 'small'
  props.children.props.fontSize =
    (_a = props.fontSize) !== null && _a !== void 0 ? _a : 'small';
  return React.createElement(
    ContrastingTooltip,
    {
      title: props.tooltip,
      placement: (_b = props.placement) !== null && _b !== void 0 ? _b : 'top',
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
      { className: classes(props.className, TOOLTIPPED_WRAP_CLASS) },
      React.createElement(
        IconButton,
        {
          ...DEFAULT_BUTTON_PROPS,
          ...props.iconButtonProps,
          onClick: props.onClick,
          disabled: props.disabled,
          sx: {
            ...DEFAULT_BUTTON_SX,
            ...(((_c = props.inputToolbar) !== null && _c !== void 0
              ? _c
              : true) && INPUT_TOOLBAR_BUTTON_SX)
          },
          'aria-label': props['aria-label']
        },
        props.children
      )
    )
  );
}
//# sourceMappingURL=tooltipped-icon-button.js.map
