/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Box, Typography } from '@mui/material';
import React from 'react';
/**
 * Classname on the root element. Used in E2E tests.
 */
const WRITERS_ELEMENT_CLASSNAME = 'jp-chat-writers';
/**
 * Format the writers list into a readable string.
 * Examples: "Alice is typing...", "Alice and Bob are typing...", "Alice, Bob, and Carol are typing..."
 */
function formatWritersText(writers) {
  if (writers.length === 0) {
    return '';
  }
  const names = writers.map(w => {
    var _a, _b, _c;
    return (_c =
      (_b =
        (_a = w.user.display_name) !== null && _a !== void 0
          ? _a
          : w.user.name) !== null && _b !== void 0
        ? _b
        : w.user.username) !== null && _c !== void 0
      ? _c
      : 'Unknown';
  });
  if (names.length === 1) {
    return `${names[0]} is typing...`;
  } else if (names.length === 2) {
    return `${names[0]} and ${names[1]} are typing...`;
  } else {
    const allButLast = names.slice(0, -1).join(', ');
    const last = names[names.length - 1];
    return `${allButLast}, and ${last} are typing...`;
  }
}
/**
 * The input writing indicator component, displaying typing status in the chat input area.
 */
export function InputWritingIndicator(props) {
  const { writers } = props;
  // Always render the container to reserve space, even if no writers
  const writersText = writers.length > 0 ? formatWritersText(writers) : '';
  return React.createElement(
    Box,
    {
      className: WRITERS_ELEMENT_CLASSNAME,
      sx: {
        minHeight: '16px'
      }
    },
    React.createElement(
      Typography,
      {
        variant: 'caption',
        sx: {
          color: 'var(--jp-ui-font-color2)',
          display: 'block',
          fontSize: '10px',
          fontFamily: 'var(--jp-ui-font-family)',
          lineHeight: '16px',
          visibility: writers.length > 0 ? 'visible' : 'hidden'
        }
      },
      writersText || '\u00A0'
    )
  );
}
//# sourceMappingURL=writing-indicator.js.map
