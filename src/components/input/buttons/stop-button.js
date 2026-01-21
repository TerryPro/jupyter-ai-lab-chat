/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import StopIcon from '@mui/icons-material/Stop';
import React, { useEffect, useState } from 'react';
import { TooltippedIconButton } from '../../mui-extras';
const STOP_BUTTON_CLASS = 'jp-chat-stop-button';
/**
 * The stop button.
 */
export function StopButton(props) {
  const { chatModel } = props;
  const [disabled, setDisabled] = useState(true);
  const tooltip = 'Stop generating';
  useEffect(() => {
    var _a;
    if (!chatModel) {
      setDisabled(true);
      return;
    }
    const checkWriters = () => {
      // Check if there's at least one AI agent writer (bot)
      const hasAIWriter = chatModel.writers.some(writer => writer.user.bot);
      setDisabled(!hasAIWriter);
    };
    // Check initially
    checkWriters();
    // Listen to writers changes
    (_a = chatModel.writersChanged) === null || _a === void 0
      ? void 0
      : _a.connect(checkWriters);
    return () => {
      var _a;
      (_a = chatModel.writersChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(checkWriters);
    };
  }, [chatModel]);
  function stop() {
    // TODO: Implement stop functionality
    // This will need to be implemented based on how the chat model handles stopping AI responses
    console.log('Stop button clicked');
  }
  return React.createElement(
    TooltippedIconButton,
    {
      onClick: stop,
      tooltip: tooltip,
      disabled: disabled,
      iconButtonProps: {
        title: tooltip,
        className: STOP_BUTTON_CLASS
      },
      'aria-label': tooltip
    },
    React.createElement(StopIcon, null)
  );
}
//# sourceMappingURL=stop-button.js.map
