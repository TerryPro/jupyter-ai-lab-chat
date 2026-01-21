/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { addAboveIcon, addBelowIcon } from '@jupyterlab/ui-components';
import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { CopyButton } from './copy-button';
import { TooltippedIconButton } from '../mui-extras';
import { replaceCellIcon } from '../../icons';
const CODE_TOOLBAR_CLASS = 'jp-chat-code-toolbar';
const CODE_TOOLBAR_ITEM_CLASS = 'jp-chat-code-toolbar-item';
export function CodeToolbar(props) {
  var _a;
  const { content, model } = props;
  const [toolbarEnable, setToolbarEnable] = useState(
    (_a = model.config.enableCodeToolbar) !== null && _a !== void 0 ? _a : true
  );
  const activeCellManager = model.activeCellManager;
  const selectionWatcher = model.selectionWatcher;
  const [toolbarBtnProps, setToolbarBtnProps] = useState({
    content,
    activeCellManager,
    selectionWatcher,
    activeCellAvailable: !!(activeCellManager === null ||
    activeCellManager === void 0
      ? void 0
      : activeCellManager.available),
    selectionExists: !!(selectionWatcher === null || selectionWatcher === void 0
      ? void 0
      : selectionWatcher.selection)
  });
  useEffect(() => {
    const toggleToolbar = () => {
      var _a;
      setToolbarEnable(
        (_a = model.config.enableCodeToolbar) !== null && _a !== void 0
          ? _a
          : true
      );
    };
    const selectionStatusChange = () => {
      setToolbarBtnProps({
        content,
        activeCellManager,
        selectionWatcher,
        activeCellAvailable: !!(activeCellManager === null ||
        activeCellManager === void 0
          ? void 0
          : activeCellManager.available),
        selectionExists: !!(selectionWatcher === null ||
        selectionWatcher === void 0
          ? void 0
          : selectionWatcher.selection)
      });
    };
    activeCellManager === null || activeCellManager === void 0
      ? void 0
      : activeCellManager.availabilityChanged.connect(selectionStatusChange);
    selectionWatcher === null || selectionWatcher === void 0
      ? void 0
      : selectionWatcher.selectionChanged.connect(selectionStatusChange);
    model.configChanged.connect(toggleToolbar);
    selectionStatusChange();
    return () => {
      activeCellManager === null || activeCellManager === void 0
        ? void 0
        : activeCellManager.availabilityChanged.disconnect(
            selectionStatusChange
          );
      selectionWatcher === null || selectionWatcher === void 0
        ? void 0
        : selectionWatcher.selectionChanged.disconnect(selectionStatusChange);
      model.configChanged.disconnect(toggleToolbar);
    };
  }, [model]);
  return activeCellManager === null || !toolbarEnable
    ? React.createElement(React.Fragment, null)
    : React.createElement(
        Box,
        {
          sx: {
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            padding: '2px 2px',
            marginBottom: '1em',
            border: 'none'
          },
          className: CODE_TOOLBAR_CLASS
        },
        React.createElement(InsertAboveButton, {
          ...toolbarBtnProps,
          className: CODE_TOOLBAR_ITEM_CLASS
        }),
        React.createElement(InsertBelowButton, {
          ...toolbarBtnProps,
          className: CODE_TOOLBAR_ITEM_CLASS
        }),
        React.createElement(ReplaceButton, {
          ...toolbarBtnProps,
          className: CODE_TOOLBAR_ITEM_CLASS
        }),
        React.createElement(CopyButton, {
          value: content,
          className: CODE_TOOLBAR_ITEM_CLASS
        })
      );
}
function InsertAboveButton(props) {
  const tooltip = props.activeCellAvailable
    ? 'Insert above active cell'
    : 'Insert above active cell (no active cell)';
  return React.createElement(
    TooltippedIconButton,
    {
      className: props.className,
      tooltip: tooltip,
      onClick: () => {
        var _a;
        return (_a = props.activeCellManager) === null || _a === void 0
          ? void 0
          : _a.insertAbove(props.content);
      },
      disabled: !props.activeCellAvailable,
      inputToolbar: false
    },
    React.createElement(addAboveIcon.react, { height: '16px', width: '16px' })
  );
}
function InsertBelowButton(props) {
  const tooltip = props.activeCellAvailable
    ? 'Insert below active cell'
    : 'Insert below active cell (no active cell)';
  return React.createElement(
    TooltippedIconButton,
    {
      className: props.className,
      tooltip: tooltip,
      disabled: !props.activeCellAvailable,
      onClick: () => {
        var _a;
        return (_a = props.activeCellManager) === null || _a === void 0
          ? void 0
          : _a.insertBelow(props.content);
      },
      inputToolbar: false
    },
    React.createElement(addBelowIcon.react, { height: '16px', width: '16px' })
  );
}
function ReplaceButton(props) {
  var _a, _b;
  const tooltip = props.selectionExists
    ? `Replace selection (${(_b = (_a = props.selectionWatcher) === null || _a === void 0 ? void 0 : _a.selection) === null || _b === void 0 ? void 0 : _b.numLines} line(s))`
    : props.activeCellAvailable
      ? 'Replace selection (active cell)'
      : 'Replace selection (no selection)';
  const disabled = !props.activeCellAvailable && !props.selectionExists;
  const replace = () => {
    var _a, _b, _c;
    if (props.selectionExists) {
      const selection =
        (_a = props.selectionWatcher) === null || _a === void 0
          ? void 0
          : _a.selection;
      if (!selection) {
        return;
      }
      (_b = props.selectionWatcher) === null || _b === void 0
        ? void 0
        : _b.replaceSelection({
            ...selection,
            text: props.content
          });
    } else if (props.activeCellAvailable) {
      (_c = props.activeCellManager) === null || _c === void 0
        ? void 0
        : _c.replace(props.content);
    }
  };
  return React.createElement(
    TooltippedIconButton,
    {
      className: props.className,
      tooltip: tooltip,
      disabled: disabled,
      onClick: replace,
      inputToolbar: false
    },
    React.createElement(replaceCellIcon.react, {
      height: '16px',
      width: '16px'
    })
  );
}
//# sourceMappingURL=code-toolbar.js.map
