/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import CheckIcon from '@mui/icons-material/Check';
import React, { useEffect, useState } from 'react';
import { TooltippedIconButton } from '../../mui-extras';
const SAVE_EDIT_BUTTON_CLASS = 'jp-chat-save-edit-button';
/**
 * The save edit button.
 */
export function SaveEditButton(props) {
  const { model, chatCommandRegistry, edit } = props;
  // Don't show this button when not in edit mode
  if (!edit) {
    return React.createElement(React.Fragment, null);
  }
  const [disabled, setDisabled] = useState(false);
  const tooltip = 'Save edits';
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
    return () => {
      var _a;
      model.valueChanged.disconnect(inputChanged);
      (_a = model.attachmentsChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(inputChanged);
    };
  }, [model]);
  async function save() {
    await (chatCommandRegistry === null || chatCommandRegistry === void 0
      ? void 0
      : chatCommandRegistry.onSubmit(model));
    model.send(model.value);
  }
  return React.createElement(
    TooltippedIconButton,
    {
      onClick: save,
      tooltip: tooltip,
      disabled: disabled,
      iconButtonProps: {
        title: tooltip,
        className: SAVE_EDIT_BUTTON_CLASS
      },
      'aria-label': tooltip
    },
    React.createElement(CheckIcon, null)
  );
}
//# sourceMappingURL=save-edit-button.js.map
