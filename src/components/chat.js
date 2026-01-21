/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SettingsIcon from '@mui/icons-material/Settings';
import { IconButton } from '@mui/material';
import { Box } from '@mui/system';
import React, { useState } from 'react';
import { ChatInput, InputToolbarRegistry } from './input';
import { JlThemeProvider } from './jl-theme-provider';
import { ChatMessages } from './messages';
import { ChatReactContext } from '../context';
export function ChatBody(props) {
  const { model } = props;
  let { inputToolbarRegistry } = props;
  if (!inputToolbarRegistry) {
    inputToolbarRegistry = InputToolbarRegistry.defaultToolbarRegistry();
  }
  // const horizontalPadding = props.area === 'main' ? 8 : 4;
  const horizontalPadding = 4;
  const contextValue = {
    ...props,
    inputToolbarRegistry
  };
  return React.createElement(
    ChatReactContext.Provider,
    { value: contextValue },
    React.createElement(ChatMessages, null),
    React.createElement(ChatInput, {
      sx: {
        paddingLeft: horizontalPadding,
        paddingRight: horizontalPadding,
        paddingTop: 0,
        paddingBottom: 0
      },
      model: model.input
    })
  );
}
export function Chat(props) {
  var _a;
  const [view, setView] = useState(Chat.View.chat);
  return React.createElement(
    JlThemeProvider,
    {
      themeManager:
        (_a = props.themeManager) !== null && _a !== void 0 ? _a : null
    },
    React.createElement(
      Box,
      // Add .jp-ThemedContainer for CSS compatibility in both JL <4.3.0 and >=4.3.0.
      // See: https://jupyterlab.readthedocs.io/en/latest/extension/extension_migration.html#css-styling
      {
        // Add .jp-ThemedContainer for CSS compatibility in both JL <4.3.0 and >=4.3.0.
        // See: https://jupyterlab.readthedocs.io/en/latest/extension/extension_migration.html#css-styling
        className: 'jp-ThemedContainer',
        // root box should not include padding as it offsets the vertical
        // scrollbar to the left
        sx: {
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          background: 'var(--jp-layout-color0)',
          display: 'flex',
          flexDirection: 'column'
        }
      },
      React.createElement(
        Box,
        { sx: { display: 'flex', justifyContent: 'space-between' } },
        view !== Chat.View.chat
          ? React.createElement(
              IconButton,
              { onClick: () => setView(Chat.View.chat) },
              React.createElement(ArrowBackIcon, null)
            )
          : React.createElement(Box, null),
        view !== Chat.View.settings && props.settingsPanel
          ? React.createElement(
              IconButton,
              { onClick: () => setView(Chat.View.settings) },
              React.createElement(SettingsIcon, null)
            )
          : React.createElement(Box, null)
      ),
      view === Chat.View.chat && React.createElement(ChatBody, { ...props }),
      view === Chat.View.settings &&
        props.settingsPanel &&
        React.createElement(props.settingsPanel, null)
    )
  );
}
/**
 * The chat UI namespace
 */
(function (Chat) {
  /**
   * The view to render.
   * The settings view is available only if the settings panel is provided in options.
   */
  let View;
  (function (View) {
    View[(View['chat'] = 0)] = 'chat';
    View[(View['settings'] = 1)] = 'settings';
  })((View = Chat.View || (Chat.View = {})));
})(Chat || (Chat = {}));
//# sourceMappingURL=chat.js.map
