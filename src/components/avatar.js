/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Avatar as MuiAvatar, Typography } from '@mui/material';
import React from 'react';
/**
 * The avatar component.
 */
export function Avatar(props) {
  var _a, _b;
  const { user } = props;
  const sharedStyles = {
    height: `${props.small ? '16' : '24'}px`,
    width: `${props.small ? '16' : '24'}px`,
    bgcolor: user.color,
    fontSize: `var(--jp-ui-font-size${props.small ? '0' : '1'})`
  };
  const name =
    (_b =
      (_a = user.display_name) !== null && _a !== void 0 ? _a : user.name) !==
      null && _b !== void 0
      ? _b
      : user.username || 'User undefined';
  return user.avatar_url
    ? React.createElement(MuiAvatar, {
        sx: {
          ...sharedStyles
        },
        src: user.avatar_url,
        alt: name,
        title: name
      })
    : user.initials
      ? React.createElement(
          MuiAvatar,
          {
            sx: {
              ...sharedStyles
            },
            alt: name,
            title: name
          },
          React.createElement(
            Typography,
            {
              sx: {
                fontSize: `var(--jp-ui-font-size${props.small ? '0' : '1'})`,
                color: 'var(--jp-ui-inverse-font-color1)'
              }
            },
            user.initials
          )
        )
      : null;
}
//# sourceMappingURL=avatar.js.map
