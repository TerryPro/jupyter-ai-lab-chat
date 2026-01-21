/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import CloseIcon from '@mui/icons-material/Close';
import React from 'react';
import { TooltippedIconButton } from '../../mui-extras';
const CANCEL_BUTTON_CLASS = 'jp-chat-cancel-button';
/**
 * The cancel button.
 */
export function CancelButton(props) {
  if (!props.model.cancel) {
    return React.createElement(React.Fragment, null);
  }
  const tooltip = 'Cancel editing';
  return React.createElement(
    TooltippedIconButton,
    {
      onClick: props.model.cancel,
      tooltip: tooltip,
      iconButtonProps: {
        title: tooltip,
        className: CANCEL_BUTTON_CLASS
      }
    },
    React.createElement(CloseIcon, null)
  );
}
//# sourceMappingURL=cancel-button.js.map
