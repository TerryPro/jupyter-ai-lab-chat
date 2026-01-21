/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Box, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Avatar } from '../avatar';
const MESSAGE_HEADER_CLASS = 'jp-chat-message-header';
const MESSAGE_TIME_CLASS = 'jp-chat-message-time';
/**
 * The message header component.
 */
export function ChatMessageHeader(props) {
  var _a, _b;
  const message = props.message;
  // Don't render header for stacked messages not deleted or edited.
  if (message.stacked && !message.deleted && !message.edited) {
    return React.createElement(React.Fragment, null);
  }
  // Flag to display only the deleted or edited information (stacked message).
  const onlyState = message.stacked && (message.deleted || message.edited);
  const [datetime, setDatetime] = useState({});
  const sender = message.sender;
  /**
   * Effect: update cached datetime strings upon receiving a new message.
   */
  useEffect(() => {
    if (!datetime[message.time]) {
      const newDatetime = {};
      let datetime;
      const currentDate = new Date();
      const sameDay = date =>
        date.getFullYear() === currentDate.getFullYear() &&
        date.getMonth() === currentDate.getMonth() &&
        date.getDate() === currentDate.getDate();
      const msgDate = new Date(message.time * 1000); // Convert message time to milliseconds
      // Display only the time if the day of the message is the current one.
      if (sameDay(msgDate)) {
        // Use the browser's default locale
        datetime = msgDate.toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit'
        });
      } else {
        // Use the browser's default locale
        datetime = msgDate.toLocaleString([], {
          day: 'numeric',
          month: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit'
        });
      }
      newDatetime[message.time] = datetime;
      setDatetime(newDatetime);
    }
  });
  const avatar = message.stacked ? null : Avatar({ user: sender });
  const name =
    (_b =
      (_a = sender.display_name) !== null && _a !== void 0
        ? _a
        : sender.name) !== null && _b !== void 0
      ? _b
      : sender.username;
  return React.createElement(
    Box,
    {
      className: MESSAGE_HEADER_CLASS,
      sx: {
        display: 'flex',
        alignItems: 'center',
        '& > :not(:last-child)': {
          marginRight: 3
        },
        marginBottom: message.stacked || props.isCurrentUser ? '0px' : '12px'
      }
    },
    !props.isCurrentUser && !onlyState && avatar,
    React.createElement(
      Box,
      {
        sx: {
          display: 'flex',
          flexGrow: 1,
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center'
        }
      },
      React.createElement(
        Box,
        { sx: { display: 'flex', alignItems: 'center' } },
        !onlyState &&
          !props.isCurrentUser &&
          React.createElement(
            Typography,
            {
              sx: {
                fontWeight: 700,
                color: 'var(--jp-ui-font-color1)',
                paddingRight: '0.5em'
              }
            },
            name
          ),
        (message.deleted || message.edited) &&
          React.createElement(
            Typography,
            {
              sx: {
                fontStyle: 'italic',
                fontSize: 'var(--jp-content-font-size0)'
              }
            },
            message.deleted ? '(message deleted)' : '(edited)'
          )
      ),
      !onlyState &&
        React.createElement(
          Typography,
          {
            className: MESSAGE_TIME_CLASS,
            sx: {
              fontSize: '0.8em',
              color: 'var(--jp-ui-font-color2)',
              fontWeight: 300
            },
            title: message.raw_time ? 'Unverified time' : ''
          },
          `${datetime[message.time]}${message.raw_time ? '*' : ''}`
        )
    )
  );
}
//# sourceMappingURL=header.js.map
