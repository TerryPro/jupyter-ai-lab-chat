/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
// import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box } from '@mui/material';
import React from 'react';
import { TooltippedIconButton } from '../mui-extras';
const TOOLBAR_CLASS = 'jp-chat-toolbar';
/**
 * The toolbar attached to a message.
 */
export function MessageToolbar(props) {
  const buttons = [];
  // if (props.edit !== undefined) {
  //   const editButton = (
  //     <TooltippedIconButton
  //       tooltip={'edit'}
  //       onClick={props.edit}
  //       aria-label={'Edit'}
  //       inputToolbar={false}
  //     >
  //       <EditIcon />
  //     </TooltippedIconButton>
  //   );
  //   buttons.push(editButton);
  // }
  if (props.delete !== undefined) {
    const deleteButton = React.createElement(
      TooltippedIconButton,
      {
        tooltip: 'Delete',
        onClick: props.delete,
        'aria-label': 'Delete',
        inputToolbar: false
      },
      React.createElement(DeleteIcon, null)
    );
    buttons.push(deleteButton);
  }
  return React.createElement(
    Box,
    {
      className: TOOLBAR_CLASS,
      sx: {
        display: 'flex',
        gap: 2
      }
    },
    buttons
  );
}
//# sourceMappingURL=toolbar.js.map
