/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
/*
 * Multi-chat panel for @jupyter/chat
 * Originally adapted from jupyterlab-chat's ChatPanel
 */
import { InputDialog } from '@jupyterlab/apputils';
import {
  addIcon,
  closeIcon,
  HTMLSelect,
  launchIcon,
  PanelWithToolbar,
  ReactWidget,
  SidePanel,
  Spinner,
  ToolbarButton
} from '@jupyterlab/ui-components';
import { Debouncer } from '@lumino/polling';
import { Signal } from '@lumino/signaling';
import React, { useState } from 'react';
import { ChatWidget } from './chat-widget';
import { chatIcon, readIcon } from '../icons';
const SIDEPANEL_CLASS = 'jp-chat-sidepanel';
const ADD_BUTTON_CLASS = 'jp-chat-add';
const OPEN_SELECT_CLASS = 'jp-chat-open';
const SECTION_CLASS = 'jp-chat-section';
const TOOLBAR_CLASS = 'jp-chat-section-toolbar';
/**
 * Generic sidepanel widget including multiple chats and the add chat button.
 */
export class MultiChatPanel extends SidePanel {
  constructor(options) {
    super(options);
    /**
     * Update the list of available chats.
     */
    this._updateChatList = async () => {
      var _a;
      try {
        const chatNames = await ((_a = this._getChatNames) === null ||
        _a === void 0
          ? void 0
          : _a.call(this));
        this._chatNamesChanged.emit(
          chatNames !== null && chatNames !== void 0 ? chatNames : {}
        );
      } catch (e) {
        console.error('Error getting chat files', e);
      }
    };
    this._chatNamesChanged = new Signal(this);
    this._sectionAdded = new Signal(this);
    this.id = 'jupyter-chat::multi-chat-panel';
    this.title.icon = chatIcon;
    this.title.caption = 'Jupyter Chat'; // TODO: i18n/
    this.addClass(SIDEPANEL_CLASS);
    this._chatOptions = options;
    this._inputToolbarFactory = options.inputToolbarFactory;
    this._getChatNames = options.getChatNames;
    this._createModel = options.createModel;
    this._openInMain = options.openInMain;
    this._renameChat = options.renameChat;
    if (this._createModel) {
      // Add chat button calls the createChat callback
      const addChat = new ToolbarButton({
        onClick: async () => {
          const addChatArgs = await this._createModel();
          this.addChat(addChatArgs);
        },
        icon: addIcon,
        label: 'Chat',
        tooltip: 'Add a new chat'
      });
      addChat.addClass(ADD_BUTTON_CLASS);
      this.toolbar.addItem('createChat', addChat);
    }
    if (this._getChatNames && this._createModel) {
      // Chat select dropdown
      this._openChatWidget = ReactWidget.create(
        React.createElement(ChatSelect, {
          chatNamesChanged: this._chatNamesChanged,
          handleChange: this._chatSelected.bind(this)
        })
      );
      this._openChatWidget.addClass(OPEN_SELECT_CLASS);
      this.toolbar.addItem('openChat', this._openChatWidget);
    }
    const content = this.content;
    content.expansionToggled.connect(this._onExpansionToggled, this);
    this._updateChatListDebouncer = new Debouncer(this._updateChatList, 200);
  }
  /**
   * The sections of the side panel.
   */
  get sections() {
    return this.widgets;
  }
  /**
   * A signal emitting when a section is added to the panel.
   */
  get sectionAdded() {
    return this._sectionAdded;
  }
  /**
   * Add a new widget to the chat panel.
   *
   * @param model - the model of the chat widget
   * @param displayName - the name of the chat.
   */
  addChat(args) {
    const { model, displayName } = args;
    if (!model) {
      return;
    }
    if (model.name && this.openIfExists(model.name)) {
      return;
    }
    const content = this.content;
    for (let i = 0; i < this.widgets.length; i++) {
      content.collapse(i);
    }
    // Create the toolbar registry.
    let inputToolbarRegistry;
    if (this._inputToolbarFactory) {
      inputToolbarRegistry = this._inputToolbarFactory.create();
    }
    // Create a new widget.
    const widget = new ChatWidget({
      model,
      ...this._chatOptions,
      inputToolbarRegistry,
      area: 'sidebar'
    });
    const section = new ChatSection({
      widget,
      openInMain: this._openInMain,
      renameChat: this._renameChat,
      displayName
    });
    this.addWidget(section);
    content.expand(this.widgets.length - 1);
    this._sectionAdded.emit(section);
    return widget;
  }
  /**
   * Invoke the update of the list of available chats.
   */
  updateChatList() {
    this._updateChatListDebouncer.invoke();
  }
  /**
   * Open a chat if it exists in the side panel.
   *
   * @param name - the name of the chat.
   * @returns a boolean, whether the chat existed in the side panel or not.
   */
  openIfExists(name) {
    const index = this._getChatIndex(name);
    if (index > -1) {
      this._expandChat(index);
    }
    return index > -1;
  }
  /**
   * A message handler invoked on an `'after-attach'` message.
   */
  onAfterAttach() {
    var _a, _b;
    (_b =
      (_a = this._openChatWidget) === null || _a === void 0
        ? void 0
        : _a.renderPromise) === null || _b === void 0
      ? void 0
      : _b.then(() => this.updateChatList());
  }
  /**
   * Return the index of the chat in the list (-1 if not opened).
   *
   * @param name - the chat name.
   */
  _getChatIndex(name) {
    return this.sections.findIndex(section => {
      var _a;
      return (
        ((_a = section.model) === null || _a === void 0 ? void 0 : _a.name) ===
        name
      );
    });
  }
  /**
   * Expand the chat from its index.
   */
  _expandChat(index) {
    if (!this.widgets[index].isVisible) {
      this.content.expand(index);
    }
  }
  /**
   * Handle `change` events for the HTMLSelect component.
   */
  async _chatSelected(event) {
    const selection = event.target.value;
    if (selection === '-') {
      return;
    }
    if (this._createModel) {
      const addChatArgs = await this._createModel(selection);
      this.addChat(addChatArgs);
    }
    event.target.selectedIndex = 0;
  }
  /**
   * Triggered when a section is toggled. If the section is opened, all others
   * sections are closed.
   */
  _onExpansionToggled(panel, index) {
    if (!this.widgets[index].isVisible) {
      return;
    }
    for (let i = 0; i < this.widgets.length; i++) {
      if (i !== index) {
        panel.collapse(i);
      }
    }
  }
}
/**
 * The chat section containing a chat widget.
 */
export class ChatSection extends PanelWithToolbar {
  /**
   * Constructor of the chat section.
   */
  constructor(options) {
    var _a, _b, _c, _d, _e, _f;
    super(options);
    /**
     * Change the title when messages are unread.
     *
     * TODO: fix it upstream in @jupyterlab/ui-components.
     * Updating the title create a new Title widget, but does not attach again the
     * toolbar. The toolbar is attached only when the title widget is attached the first
     * time.
     */
    this._unreadChanged = (_, unread) => {
      this._markAsRead.enabled = unread.length > 0;
    };
    this._spinner = new Spinner();
    this._chatWidget = options.widget;
    this.addWidget(this._chatWidget);
    this.addWidget(this._spinner);
    this.addClass(SECTION_CLASS);
    this.toolbar.addClass(TOOLBAR_CLASS);
    this._displayName =
      (_a = options.displayName) !== null && _a !== void 0 ? _a : 'Chat';
    this._updateTitle();
    this._markAsRead = new ToolbarButton({
      icon: readIcon,
      iconLabel: 'Mark chat as read',
      className: 'jp-mod-styled',
      onClick: () => {
        if (this.model) {
          this.model.unreadMessages = [];
        }
      }
    });
    this.toolbar.addItem('markRead', this._markAsRead);
    if (options.renameChat) {
      const renameButton = new ToolbarButton({
        iconClass: 'jp-EditIcon',
        iconLabel: 'Rename chat',
        className: 'jp-mod-styled',
        onClick: async () => {
          var _a, _b;
          const oldName =
            (_a = this.model.name) !== null && _a !== void 0 ? _a : 'Chat';
          const result = await InputDialog.getText({
            title: 'Rename Chat',
            text: this.model.name,
            placeholder: 'new-name'
          });
          if (!result.button.accept) {
            return; // user cancelled
          }
          const newName = result.value;
          if (this.model && newName && newName !== oldName) {
            if (
              await ((_b = options.renameChat) === null || _b === void 0
                ? void 0
                : _b.call(options, oldName, newName))
            ) {
              this.model.name = newName;
              this._displayName = newName;
              this._updateTitle();
            }
          }
        }
      });
      this.toolbar.addItem('rename', renameButton);
    }
    if (options.openInMain) {
      const moveToMain = new ToolbarButton({
        icon: launchIcon,
        iconLabel: 'Move the chat to the main area',
        className: 'jp-mod-styled',
        onClick: async () => {
          var _a, _b, _c;
          const name = this.model.name;
          if (
            name &&
            (await ((_a = options.openInMain) === null || _a === void 0
              ? void 0
              : _a.call(options, name)))
          ) {
            (_c = (_b = this.model).dispose) === null || _c === void 0
              ? void 0
              : _c.call(_b);
            this.dispose();
          }
        }
      });
      this.toolbar.addItem('moveMain', moveToMain);
    }
    const closeButton = new ToolbarButton({
      icon: closeIcon,
      iconLabel: 'Close the chat',
      className: 'jp-mod-styled',
      onClick: () => {
        var _a, _b;
        (_b = (_a = this.model).dispose) === null || _b === void 0
          ? void 0
          : _b.call(_a);
        this.dispose();
      }
    });
    this.toolbar.addItem('close', closeButton);
    (_b = this.model.unreadChanged) === null || _b === void 0
      ? void 0
      : _b.connect(this._unreadChanged);
    this._markAsRead.enabled =
      ((_e =
        (_d =
          (_c = this.model) === null || _c === void 0
            ? void 0
            : _c.unreadMessages) === null || _d === void 0
          ? void 0
          : _d.length) !== null && _e !== void 0
        ? _e
        : 0) > 0;
    options.widget.node.style.height = '100%';
    /**
     * Remove the spinner when the chat is ready.
     */
    (_f = this.model.ready) === null || _f === void 0
      ? void 0
      : _f.then(() => {
          this._spinner.dispose();
        });
  }
  /**
   * The display name.
   */
  get displayName() {
    return this._displayName;
  }
  set displayName(value) {
    this._displayName = value;
    this._updateTitle();
  }
  /**
   * The chat widget of the section.
   */
  get widget() {
    return this._chatWidget;
  }
  /**
   * The model of the widget.
   */
  get model() {
    return this._chatWidget; // Placeholder - implement proper model access
  }
  /**
   * Dispose of the resources held by the widget.
   */
  dispose() {
    var _a;
    const model = this.model;
    if (model) {
      (_a = model.unreadChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(this._unreadChanged);
    }
    super.dispose();
  }
  /**
   *  * Update the section’s title based on the chat name.
   * */
  _updateTitle() {
    this.title.label = this._displayName;
    this.title.caption = this._displayName;
  }
}
/**
 * A component to select a chat from the drive.
 */
function ChatSelect({ chatNamesChanged, handleChange }) {
  // An object associating a chat name to its path. Both are purely indicative, the name
  // is the section title and the path is used as caption.
  const [chatNames, setChatNames] = useState({});
  // Update the chat list.
  chatNamesChanged.connect((_, chatNames) => {
    setChatNames(chatNames);
  });
  return React.createElement(
    HTMLSelect,
    { onChange: handleChange, value: '-' },
    React.createElement(
      'option',
      { value: '-', disabled: true, hidden: true },
      'Open a chat'
    ),
    Object.keys(chatNames).map(name =>
      React.createElement('option', { value: chatNames[name] }, name)
    )
  );
}
//# sourceMappingURL=multichat-panel.js.map
