/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, Tooltip } from '@mui/material';
import React from 'react';
import { PathExt } from '@jupyterlab/coreutils';
import { UUID } from '@lumino/coreutils';
import { useChatContext } from '../context';
const ATTACHMENT_CLASS = 'jp-chat-attachment';
const ATTACHMENT_CLICKABLE_CLASS = 'jp-chat-attachment-clickable';
const REMOVE_BUTTON_CLASS = 'jp-chat-attachment-remove';
/**
 * Generate a user-friendly display name for an attachment
 */
function getAttachmentDisplayName(attachment) {
  var _a;
  if (attachment.type === 'notebook') {
    // Extract notebook filename with extension
    const notebookName =
      PathExt.basename(attachment.value) || 'Unknown notebook';
    // Show info about attached cells if there are any
    if (
      ((_a = attachment.cells) === null || _a === void 0
        ? void 0
        : _a.length) === 1
    ) {
      return `${notebookName}: ${attachment.cells[0].input_type} cell`;
    } else if (attachment.cells && attachment.cells.length > 1) {
      return `${notebookName}: ${attachment.cells.length} cells`;
    }
    return notebookName;
  }
  if (attachment.type === 'file') {
    // Extract filename with extension
    const fileName = PathExt.basename(attachment.value) || 'Unknown file';
    return fileName;
  }
  return attachment.value || 'Unknown attachment';
}
/**
 * The Attachments component.
 */
export function AttachmentPreviewList(props) {
  return React.createElement(
    Box,
    {
      sx: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1,
        rowGap: 1,
        columnGap: 2
      }
    },
    props.attachments.map(attachment =>
      React.createElement(AttachmentPreview, {
        key: `${PathExt.basename(attachment.value)}-${UUID.uuid4()}`,
        ...props,
        attachment: attachment
      })
    )
  );
}
/**
 * The Attachment component.
 */
export function AttachmentPreview(props) {
  const remove_tooltip = 'Remove attachment';
  const { attachmentOpenerRegistry } = useChatContext();
  const isClickable = !!(attachmentOpenerRegistry === null ||
  attachmentOpenerRegistry === void 0
    ? void 0
    : attachmentOpenerRegistry.get(props.attachment.type));
  return React.createElement(
    Box,
    {
      className: ATTACHMENT_CLASS,
      sx: {
        border: '1px solid var(--jp-border-color1)',
        borderRadius: '2px',
        px: 1,
        py: 0.5,
        backgroundColor: 'var(--jp-layout-color2)',
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        fontSize: '0.8125rem'
      }
    },
    React.createElement(
      Tooltip,
      { title: props.attachment.value, placement: 'top', arrow: true },
      React.createElement(
        Box,
        {
          className: (
            attachmentOpenerRegistry === null ||
            attachmentOpenerRegistry === void 0
              ? void 0
              : attachmentOpenerRegistry.get(props.attachment.type)
          )
            ? ATTACHMENT_CLICKABLE_CLASS
            : '',
          component: 'span',
          onClick: () => {
            var _a;
            return (_a =
              attachmentOpenerRegistry === null ||
              attachmentOpenerRegistry === void 0
                ? void 0
                : attachmentOpenerRegistry.get(props.attachment.type)) ===
              null || _a === void 0
              ? void 0
              : _a(props.attachment);
          },
          sx: {
            cursor: isClickable ? 'pointer' : 'default',
            '&:hover': isClickable
              ? {
                  textDecoration: 'underline'
                }
              : {}
          }
        },
        getAttachmentDisplayName(props.attachment)
      )
    ),
    props.onRemove &&
      React.createElement(
        Tooltip,
        { title: remove_tooltip, placement: 'top', arrow: true },
        React.createElement(
          'span',
          null,
          React.createElement(
            Button,
            {
              onClick: () => props.onRemove(props.attachment),
              size: 'small',
              className: REMOVE_BUTTON_CLASS,
              'aria-label': remove_tooltip,
              sx: {
                minWidth: 'unset',
                padding: 0,
                lineHeight: 0,
                color: 'var(--jp-ui-font-color2)',
                '&:hover': {
                  color: 'var(--jp-ui-font-color0)',
                  backgroundColor: 'transparent'
                }
              }
            },
            React.createElement(CloseIcon, { fontSize: 'small' })
          )
        )
      )
  );
}
//# sourceMappingURL=attachments.js.map
