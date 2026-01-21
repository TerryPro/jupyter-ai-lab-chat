/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { FileDialog } from '@jupyterlab/filebrowser';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import React from 'react';
import { TooltippedIconButton } from '../../mui-extras';
const ATTACH_BUTTON_CLASS = 'jp-chat-attach-button';
/**
 * The attach button.
 */
export function AttachButton(props) {
  const { model } = props;
  const tooltip = 'Add attachment';
  if (!model.documentManager || !model.addAttachment) {
    return React.createElement(React.Fragment, null);
  }
  const onclick = async () => {
    if (!model.documentManager || !model.addAttachment) {
      return;
    }
    try {
      const files = await FileDialog.getOpenFiles({
        title: 'Select files to attach',
        manager: model.documentManager
      });
      if (files.value) {
        files.value.forEach(file => {
          var _a;
          if (file.type !== 'directory') {
            (_a = model.addAttachment) === null || _a === void 0
              ? void 0
              : _a.call(model, { type: 'file', value: file.path });
          }
        });
      }
    } catch (e) {
      console.warn('Error selecting files to attach', e);
    }
  };
  return React.createElement(
    TooltippedIconButton,
    {
      onClick: onclick,
      tooltip: tooltip,
      iconButtonProps: {
        title: tooltip,
        className: ATTACH_BUTTON_CLASS
      }
    },
    React.createElement(AttachFileIcon, null)
  );
}
//# sourceMappingURL=attach-button.js.map
