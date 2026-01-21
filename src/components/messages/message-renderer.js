/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MessageToolbar } from './toolbar';
import { CodeToolbar } from '../code-blocks/code-toolbar';
import { useChatContext } from '../../context';
import { MarkdownRenderer, MD_RENDERED_CLASS } from '../../markdown-renderer';
/**
 * The message renderer base component.
 */
function MessageRendererBase(props) {
  const { markdownStr } = props;
  const { model, rmRegistry } = useChatContext();
  const appendContent = props.appendContent || false;
  const [renderedContent, setRenderedContent] = useState(null);
  // each element is a two-tuple with the structure [codeToolbarRoot, codeToolbarProps].
  const [codeToolbarDefns, setCodeToolbarDefns] = useState([]);
  useEffect(() => {
    const renderContent = async () => {
      const renderer = await MarkdownRenderer.renderContent({
        content: markdownStr,
        rmRegistry
      });
      const newCodeToolbarDefns = [];
      // Attach CodeToolbar root element to each <pre> block
      const preBlocks = renderer.node.querySelectorAll('pre');
      preBlocks.forEach(preBlock => {
        var _a;
        const codeToolbarRoot = document.createElement('div');
        (_a = preBlock.parentNode) === null || _a === void 0
          ? void 0
          : _a.insertBefore(codeToolbarRoot, preBlock.nextSibling);
        newCodeToolbarDefns.push([
          codeToolbarRoot,
          { model: model, content: preBlock.textContent || '' }
        ]);
      });
      setCodeToolbarDefns(newCodeToolbarDefns);
      setRenderedContent(renderer.node);
      // Resolve the rendered promise.
      props.rendered.resolve();
    };
    renderContent();
  }, [markdownStr, rmRegistry]);
  return React.createElement(
    'div',
    { className: MD_RENDERED_CLASS },
    renderedContent &&
      (appendContent
        ? React.createElement('div', {
            ref: node => node && node.appendChild(renderedContent)
          })
        : React.createElement('div', {
            ref: node => node && node.replaceChildren(renderedContent)
          })),
    React.createElement(MessageToolbar, {
      edit: props.edit,
      delete: props.delete
    }),
    // Render a `CodeToolbar` element underneath each code block.
    // We use ReactDOM.createPortal() so each `CodeToolbar` element is able
    // to use the context in the main React tree.
    codeToolbarDefns.map(codeToolbarDefn => {
      const [codeToolbarRoot, codeToolbarProps] = codeToolbarDefn;
      return createPortal(
        React.createElement(CodeToolbar, { ...codeToolbarProps }),
        codeToolbarRoot
      );
    })
  );
}
export const MessageRenderer = React.memo(MessageRendererBase);
//# sourceMappingURL=message-renderer.js.map
