/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import React, { useEffect, useState } from 'react';
import { TooltippedIconButton } from '../../mui-extras';
const SEND_BUTTON_CLASS = 'jp-chat-send-button';
/**
 * The send button.
 */
export function SendButton(props) {
  const { model, chatModel, chatCommandRegistry, edit } = props;
  // Don't show this button when in edit mode
  if (edit) {
    return React.createElement(React.Fragment, null);
  }
  const [disabled, setDisabled] = useState(false);
  const [tooltip, setTooltip] = useState('');
  useEffect(() => {
    var _a;
    const inputChanged = () => {
      const inputExist = !!model.value.trim() || model.attachments.length;
      setDisabled(!inputExist);
    };
    model.valueChanged.connect(inputChanged);
    (_a = model.attachmentsChanged) === null || _a === void 0
      ? void 0
      : _a.connect(inputChanged);
    inputChanged();
    const configChanged = (_, config) => {
      var _a;
      setTooltip(
        (
          (_a = config.sendWithShiftEnter) !== null && _a !== void 0
            ? _a
            : false
        )
          ? 'Send message (SHIFT+ENTER)'
          : 'Send message (ENTER)'
      );
    };
    model.configChanged.connect(configChanged);
    // Initialize the tooltip.
    configChanged(model, model.config);
    return () => {
      var _a, _b;
      model.valueChanged.disconnect(inputChanged);
      (_a = model.attachmentsChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(inputChanged);
      (_b = model.configChanged) === null || _b === void 0
        ? void 0
        : _b.disconnect(configChanged);
    };
  }, [model]);
  async function send() {
    // Run all command providers
    await (chatCommandRegistry === null || chatCommandRegistry === void 0
      ? void 0
      : chatCommandRegistry.onSubmit(model));
    // send message through chat model
    await (chatModel === null || chatModel === void 0
      ? void 0
      : chatModel.sendMessage({
          body: model.value,
          id: `msg_${Date.now()}`
        }));
    // clear input model value & re-focus
    model.value = '';
    model.focus();
  }
  return React.createElement(
    TooltippedIconButton,
    {
      onClick: send,
      tooltip: tooltip,
      disabled: disabled,
      iconButtonProps: {
        title: tooltip,
        className: SEND_BUTTON_CLASS
      },
      'aria-label': tooltip
    },
    React.createElement(ArrowUpwardIcon, null)
  );
}
//# sourceMappingURL=send-button.js.map
