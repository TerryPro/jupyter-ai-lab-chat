/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import React, { forwardRef, useEffect, useState } from 'react';
import { MessageRenderer } from './message-renderer';
import { AttachmentPreviewList } from '../attachments';
import { ChatInput } from '../input';
import { useChatContext } from '../../context';
import { InputModel } from '../../input-model';
import { replaceSpanToMention } from '../../utils';
/**
 * The message component body.
 */
export const ChatMessage = forwardRef((props, ref) => {
  const { message } = props;
  const { model } = useChatContext();
  const [edit, setEdit] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [canEdit, setCanEdit] = useState(false);
  const [canDelete, setCanDelete] = useState(false);
  // Look if the message can be deleted or edited.
  useEffect(() => {
    var _a;
    // Init canDelete and canEdit state.
    setDeleted((_a = message.deleted) !== null && _a !== void 0 ? _a : false);
    if (model.user !== undefined && !message.deleted) {
      if (model.user.username === message.sender.username) {
        setCanEdit(model.updateMessage !== undefined);
        setCanDelete(model.deleteMessage !== undefined);
        return;
      }
      if (message.sender.bot) {
        setCanDelete(model.deleteMessage !== undefined);
      }
    } else {
      setCanEdit(false);
      setCanDelete(false);
    }
  }, [model, message]);
  // Create an input model only if the message is edited.
  const startEdition = () => {
    var _a;
    if (!canEdit) {
      return;
    }
    let body = message.body;
    (_a = message.mentions) === null || _a === void 0
      ? void 0
      : _a.forEach(user => {
          body = replaceSpanToMention(body, user);
        });
    const inputModel = new InputModel({
      chatContext: model.createChatContext(),
      onSend: (input, model) => updateMessage(message.id, input, model),
      onCancel: () => cancelEdition(),
      value: body,
      activeCellManager: model.activeCellManager,
      selectionWatcher: model.selectionWatcher,
      documentManager: model.documentManager,
      config: {
        sendWithShiftEnter: model.config.sendWithShiftEnter
      },
      attachments: message.attachments,
      mentions: message.mentions
    });
    model.addEditionModel(message.id, inputModel);
    setEdit(true);
  };
  // Cancel the current edition of the message.
  const cancelEdition = () => {
    var _a;
    (_a = model.getEditionModel(message.id)) === null || _a === void 0
      ? void 0
      : _a.dispose();
    setEdit(false);
  };
  // Update the content of the message.
  const updateMessage = (id, input, inputModel) => {
    var _a;
    if (!canEdit || !inputModel) {
      return;
    }
    // Update the message
    const updatedMessage = { ...message };
    updatedMessage.body = input;
    updatedMessage.attachments = inputModel.attachments;
    updatedMessage.mentions = inputModel.mentions;
    model.updateMessage(id, updatedMessage);
    (_a = model.getEditionModel(message.id)) === null || _a === void 0
      ? void 0
      : _a.dispose();
    setEdit(false);
  };
  // Delete the message.
  const deleteMessage = id => {
    if (!canDelete) {
      return;
    }
    model.deleteMessage(id);
  };
  // Empty if the message has been deleted.
  return deleted
    ? React.createElement('div', { ref: ref, 'data-index': props.index })
    : React.createElement(
        'div',
        { ref: ref, 'data-index': props.index },
        edit && canEdit && model.getEditionModel(message.id)
          ? React.createElement(ChatInput, {
              onCancel: () => cancelEdition(),
              model: model.getEditionModel(message.id),
              edit: true
            })
          : React.createElement(MessageRenderer, {
              markdownStr: message.body,
              edit: canEdit ? startEdition : undefined,
              delete: canDelete ? () => deleteMessage(message.id) : undefined,
              rendered: props.renderedPromise
            }),
        message.attachments &&
          !edit &&
          // Display the attachments only if message is not edited, otherwise the
          // input component display them.
          React.createElement(AttachmentPreviewList, {
            attachments: message.attachments
          })
      );
});
//# sourceMappingURL=message.js.map
