/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Autocomplete, Box, TextField } from '@mui/material';
import clsx from 'clsx';
import React, { useEffect, useRef, useState } from 'react';
import { useChatCommands } from './use-chat-commands';
import { AttachmentPreviewList } from '../attachments';
import { useChatContext } from '../../context';
import { InputWritingIndicator } from './writing-indicator';
const INPUT_BOX_CLASS = 'jp-chat-input-container';
const INPUT_TEXTFIELD_CLASS = 'jp-chat-input-textfield';
const INPUT_TOOLBAR_CLASS = 'jp-chat-input-toolbar';
export function ChatInput(props) {
  var _a;
  const { model } = props;
  const { area, chatCommandRegistry, inputToolbarRegistry } = useChatContext();
  const chatModel = useChatContext().model;
  const [input, setInput] = useState(model.value);
  const inputRef = useRef();
  const chatCommands = useChatCommands(model, chatCommandRegistry);
  const [sendWithShiftEnter, setSendWithShiftEnter] = useState(
    (_a = model.config.sendWithShiftEnter) !== null && _a !== void 0
      ? _a
      : false
  );
  const [attachments, setAttachments] = useState(model.attachments);
  const [toolbarElements, setToolbarElements] = useState([]);
  const [writers, setWriters] = useState([]);
  /**
   * Auto-focus the input when the component is first mounted.
   */
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  /**
   * Handle the changes on the model that affect the input.
   * - focus requested
   * - config changed
   * - attachments changed
   */
  useEffect(() => {
    var _a, _b;
    const inputChanged = (_, value) => {
      setInput(value);
    };
    model.valueChanged.connect(inputChanged);
    const configChanged = (_, config) => {
      var _a;
      setSendWithShiftEnter(
        (_a = config.sendWithShiftEnter) !== null && _a !== void 0 ? _a : false
      );
    };
    model.configChanged.connect(configChanged);
    const focusInputElement = () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    };
    (_a = model.focusInputSignal) === null || _a === void 0
      ? void 0
      : _a.connect(focusInputElement);
    const attachmentChanged = (_, attachments) => {
      setAttachments([...attachments]);
    };
    (_b = model.attachmentsChanged) === null || _b === void 0
      ? void 0
      : _b.connect(attachmentChanged);
    return () => {
      var _a, _b, _c;
      (_a = model.configChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(configChanged);
      (_b = model.focusInputSignal) === null || _b === void 0
        ? void 0
        : _b.disconnect(focusInputElement);
      (_c = model.attachmentsChanged) === null || _c === void 0
        ? void 0
        : _c.disconnect(attachmentChanged);
    };
  }, [model]);
  /**
   * Handle the changes in the toolbar items.
   */
  useEffect(() => {
    const updateToolbar = () => {
      setToolbarElements(
        (inputToolbarRegistry === null || inputToolbarRegistry === void 0
          ? void 0
          : inputToolbarRegistry.getItems()) || []
      );
    };
    inputToolbarRegistry === null || inputToolbarRegistry === void 0
      ? void 0
      : inputToolbarRegistry.itemsChanged.connect(updateToolbar);
    updateToolbar();
    return () => {
      inputToolbarRegistry === null || inputToolbarRegistry === void 0
        ? void 0
        : inputToolbarRegistry.itemsChanged.disconnect(updateToolbar);
    };
  }, [inputToolbarRegistry]);
  /**
   * Handle the changes in the writers list.
   */
  useEffect(() => {
    var _a;
    if (!chatModel) {
      return;
    }
    const updateWriters = (_, writers) => {
      // Show all writers for now - AI generating responses will have messageID
      setWriters(writers);
    };
    // Set initial writers state
    const initialWriters = chatModel.writers;
    setWriters(initialWriters);
    (_a = chatModel.writersChanged) === null || _a === void 0
      ? void 0
      : _a.connect(updateWriters);
    return () => {
      var _a;
      (_a =
        chatModel === null || chatModel === void 0
          ? void 0
          : chatModel.writersChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(updateWriters);
    };
  }, [chatModel]);
  const inputExists = !!input.trim();
  /**
   * `handleKeyDown()`: callback invoked when the user presses any key in the
   * `TextField` component. This is used to send the message when a user presses
   * "Enter". This also handles many of the edge cases in the MUI Autocomplete
   * component.
   */
  async function handleKeyDown(event) {
    /**
     * IMPORTANT: This statement ensures that arrow keys can be used to navigate
     * the multiline input when the chat commands menu is closed.
     */
    if (
      ['ArrowDown', 'ArrowUp'].includes(event.key) &&
      !chatCommands.menu.open
    ) {
      event.stopPropagation();
      return;
    }
    // remainder of this function only handles the "Enter" key.
    if (event.key !== 'Enter') {
      return;
    }
    /**
     * IMPORTANT: This statement ensures that when the chat commands menu is
     * open, the "Enter" key should select the command (handled by Autocomplete)
     * instead of sending the message.
     *
     * This is done by returning early and letting the event propagate to the
     * `Autocomplete` component, which will select the auto-highlighted option
     * thanks to autoSelect: true.
     */
    if (chatCommands.menu.open) {
      return;
    }
    // remainder of this function only handles the "Enter" key pressed while the
    // commands menu is closed.
    /**
     * IMPORTANT: This ensures that when the "Enter" key is pressed with the
     * commands menu closed, the event is not propagated up to the
     * `Autocomplete` component. Without this, `Autocomplete.onChange()` gets
     * called with an invalid `string` instead of a `ChatCommand`.
     */
    event.stopPropagation();
    // Do not send empty messages, and avoid adding new line in empty message.
    if (!inputExists) {
      event.stopPropagation();
      event.preventDefault();
      return;
    }
    // Finally, send the message when all other conditions are met.
    if (
      (sendWithShiftEnter && event.shiftKey) ||
      (!sendWithShiftEnter && !event.shiftKey)
    ) {
      // Run all command providers
      await (chatCommandRegistry === null || chatCommandRegistry === void 0
        ? void 0
        : chatCommandRegistry.onSubmit(model));
      model.send(model.value);
      event.stopPropagation();
      event.preventDefault();
    }
  }
  const horizontalPadding = area === 'sidebar' ? 1.5 : 2;
  return React.createElement(
    Box,
    {
      sx: props.sx,
      className: clsx(INPUT_BOX_CLASS),
      'data-input-id': model.id
    },
    React.createElement(
      Box,
      {
        sx: {
          border: '1px solid',
          borderColor: 'var(--jp-border-color1)',
          borderRadius: 2,
          transition: 'border-color 0.2s ease',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }
      },
      attachments.length > 0 &&
        React.createElement(
          Box,
          {
            sx: {
              px: horizontalPadding,
              pt: 1,
              pb: 1
            }
          },
          React.createElement(AttachmentPreviewList, {
            attachments: attachments,
            onRemove: model.removeAttachment
          })
        ),
      React.createElement(Autocomplete, {
        ...chatCommands.autocompleteProps,
        slotProps: {
          ...(chatCommands.autocompleteProps.slotProps || {}),
          popper: {
            placement: 'top-start'
          },
          listbox: {
            sx: {
              padding: 0
            }
          }
        },
        renderInput: params =>
          React.createElement(TextField, {
            ...params,
            fullWidth: true,
            variant: 'standard',
            className: INPUT_TEXTFIELD_CLASS,
            multiline: true,
            maxRows: 10,
            onKeyDown: handleKeyDown,
            placeholder: 'Type a chat message, @ to mention...',
            inputRef: inputRef,
            onSelect: () => {
              var _a, _b;
              return (model.cursorIndex =
                (_b =
                  (_a = inputRef.current) === null || _a === void 0
                    ? void 0
                    : _a.selectionStart) !== null && _b !== void 0
                  ? _b
                  : null);
            },
            sx: {
              padding: 1.5,
              margin: 0,
              boxSizing: 'border-box',
              backgroundColor: 'var(--jp-layout-color0)',
              transition: 'background-color 0.2s ease',
              '& .MuiInputBase-root': {
                padding: 0,
                margin: 0,
                '&:before': {
                  display: 'none'
                },
                '&:after': {
                  display: 'none'
                }
              },
              '& .MuiInputBase-input': {
                overflowWrap: 'break-word',
                wordBreak: 'break-word'
              }
            },
            InputProps: {
              ...params.InputProps,
              disableUnderline: true
            },
            FormHelperTextProps: {
              sx: { display: 'none' }
            }
          }),
        inputValue: input,
        onInputChange: (_, newValue, reason) => {
          // Skip value updates when an autocomplete option is selected.
          // The 'onChange' callback handles the replacement via replaceCurrentWord.
          // 'selectOption' - user selected an option (newValue is just the option label)
          // 'reset' - autocomplete is resetting after selection
          // 'blur' - when user blurs the input (newValue is set to empty string)
          if (
            reason === 'selectOption' ||
            reason === 'reset' ||
            reason === 'blur'
          ) {
            return;
          }
          model.value = newValue;
        }
      }),
      React.createElement(
        Box,
        {
          className: INPUT_TOOLBAR_CLASS,
          sx: {
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 2,
            padding: 1.5,
            borderTop: '1px solid',
            borderColor: 'var(--jp-border-color1)',
            backgroundColor: 'var(--jp-layout-color0)',
            transition: 'background-color 0.2s ease'
          }
        },
        toolbarElements.map((item, index) =>
          React.createElement(item.element, {
            key: index,
            model: model,
            chatCommandRegistry: chatCommandRegistry,
            chatModel: chatModel,
            edit: props.edit
          })
        )
      )
    ),
    React.createElement(InputWritingIndicator, { writers: writers })
  );
}
//# sourceMappingURL=chat-input.js.map
