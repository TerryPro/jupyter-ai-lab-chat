/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Box } from '@mui/material';
import React from 'react';
import { useChatContext } from '../../context';
/**
 * The chat footer component, which displays footer components on a row according to
 * their respective positions.
 */
export function MessageFooterComponent(props) {
  var _a, _b, _c;
  const { message } = props;
  const { model, messageFooterRegistry } = useChatContext();
  if (!messageFooterRegistry) {
    return null;
  }
  const footer = messageFooterRegistry.getFooter();
  return React.createElement(
    Box,
    { sx: { display: 'flex', justifyContent: 'space-between' } },
    ((_a = footer.left) === null || _a === void 0 ? void 0 : _a.component)
      ? React.createElement(footer.left.component, {
          message: message,
          model: model
        })
      : React.createElement('div', null),
    ((_b = footer.center) === null || _b === void 0 ? void 0 : _b.component)
      ? React.createElement(footer.center.component, {
          message: message,
          model: model
        })
      : React.createElement('div', null),
    ((_c = footer.right) === null || _c === void 0 ? void 0 : _c.component)
      ? React.createElement(footer.right.component, {
          message: message,
          model: model
        })
      : React.createElement('div', null)
  );
}
//# sourceMappingURL=footer.js.map
