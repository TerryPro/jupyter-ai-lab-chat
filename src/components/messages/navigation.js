/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Button } from '@jupyter/react-components';
import {
  LabIcon,
  caretDownEmptyIcon,
  classes
} from '@jupyterlab/ui-components';
import React, { useEffect, useState } from 'react';
import { useChatContext } from '../../context';
const NAVIGATION_BUTTON_CLASS = 'jp-chat-navigation';
const NAVIGATION_UNREAD_CLASS = 'jp-chat-navigation-unread';
const NAVIGATION_TOP_CLASS = 'jp-chat-navigation-top';
const NAVIGATION_BOTTOM_CLASS = 'jp-chat-navigation-bottom';
/**
 * The navigation component, to navigate to unread messages.
 */
export function Navigation(props) {
  const { model } = useChatContext();
  const [lastInViewport, setLastInViewport] = useState(true);
  const [unreadBefore, setUnreadBefore] = useState(null);
  const [unreadAfter, setUnreadAfter] = useState(null);
  const gotoMessage = (msgIdx, alignToTop = true) => {
    var _a, _b;
    (_b =
      (_a = props.refMsgBox.current) === null || _a === void 0
        ? void 0
        : _a.children.item(msgIdx)) === null || _b === void 0
      ? void 0
      : _b.scrollIntoView(alignToTop);
  };
  // Listen for change in unread messages, and find the first unread message before or
  // after the current viewport, to display navigation buttons.
  useEffect(() => {
    var _a;
    // Do not attempt to display navigation until messages are rendered, it can lead to
    // wrong assumption, because more messages are in the viewport before they are
    // rendered.
    if (!props.allRendered) {
      return;
    }
    const unreadChanged = (model, unreadIndexes) => {
      const viewport = model.messagesInViewport;
      if (!viewport) {
        return;
      }
      // Initialize the next values with the current values if there still relevant.
      let before =
        unreadBefore !== null &&
        unreadIndexes.includes(unreadBefore) &&
        unreadBefore < Math.min(...viewport)
          ? unreadBefore
          : null;
      let after =
        unreadAfter !== null &&
        unreadIndexes.includes(unreadAfter) &&
        unreadAfter > Math.max(...viewport)
          ? unreadAfter
          : null;
      unreadIndexes.forEach(unread => {
        if (
          viewport === null || viewport === void 0
            ? void 0
            : viewport.includes(unread)
        ) {
          return;
        }
        if (
          unread <
          (before !== null && before !== void 0
            ? before
            : Math.min(...viewport))
        ) {
          before = unread;
        } else if (
          unread > Math.max(...viewport) &&
          unread <
            (after !== null && after !== void 0 ? after : model.messages.length)
        ) {
          after = unread;
        }
      });
      setUnreadBefore(before);
      setUnreadAfter(after);
    };
    (_a = model.unreadChanged) === null || _a === void 0
      ? void 0
      : _a.connect(unreadChanged);
    unreadChanged(model, model.unreadMessages);
    // Move to the last the message after all the messages have been first rendered.
    gotoMessage(model.messages.length - 1, false);
    return () => {
      var _a;
      (_a = model.unreadChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(unreadChanged);
    };
  }, [model, props.allRendered]);
  // Listen for change in the viewport, to add a navigation button if the last is not
  // in viewport.
  useEffect(() => {
    var _a, _b;
    const viewportChanged = (model, viewport) => {
      setLastInViewport(
        model.messages.length === 0 ||
          viewport.includes(model.messages.length - 1)
      );
    };
    (_a = model.viewportChanged) === null || _a === void 0
      ? void 0
      : _a.connect(viewportChanged);
    viewportChanged(
      model,
      (_b = model.messagesInViewport) !== null && _b !== void 0 ? _b : []
    );
    return () => {
      var _a;
      (_a = model.viewportChanged) === null || _a === void 0
        ? void 0
        : _a.disconnect(viewportChanged);
    };
  }, [model]);
  return React.createElement(
    React.Fragment,
    null,
    unreadBefore !== null &&
      React.createElement(
        Button,
        {
          className: `${NAVIGATION_BUTTON_CLASS} ${NAVIGATION_UNREAD_CLASS} ${NAVIGATION_TOP_CLASS}`,
          onClick: () => gotoMessage(unreadBefore),
          title: 'Go to unread messages'
        },
        React.createElement(LabIcon.resolveReact, {
          display: 'flex',
          icon: caretDownEmptyIcon,
          iconClass: classes('jp-Icon')
        })
      ),
    (unreadAfter !== null || !lastInViewport) &&
      React.createElement(
        Button,
        {
          className: `${NAVIGATION_BUTTON_CLASS} ${unreadAfter !== null ? NAVIGATION_UNREAD_CLASS : ''} ${NAVIGATION_BOTTOM_CLASS}`,
          onClick:
            unreadAfter === null
              ? () => gotoMessage(model.messages.length - 1, false)
              : () => gotoMessage(unreadAfter),
          title:
            unreadAfter !== null
              ? 'Go to unread messages'
              : 'Go to last message'
        },
        React.createElement(LabIcon.resolveReact, {
          display: 'flex',
          icon: caretDownEmptyIcon,
          iconClass: classes('jp-Icon')
        })
      )
  );
}
//# sourceMappingURL=navigation.js.map
