/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
export const MD_RENDERED_CLASS = 'jp-chat-rendered-markdown';
export const MD_MIME_TYPE = 'text/markdown';
/**
 * A namespace for the MarkdownRenderer.
 */
export var MarkdownRenderer;
(function (MarkdownRenderer) {
  /**
   * A generic function to render a markdown string into a DOM element.
   *
   * @param content - the markdown content.
   * @param rmRegistry - the rendermime registry.
   * @returns a promise that resolves to the renderer.
   */
  async function renderContent(options) {
    var _a;
    const { rmRegistry, content } = options;
    // initialize mime model
    const mdStr = escapeLatexDelimiters(content);
    const model = rmRegistry.createModel({
      data: { [MD_MIME_TYPE]: mdStr }
    });
    const renderer = rmRegistry.createRenderer(MD_MIME_TYPE);
    // step 1: render markdown
    await renderer.renderModel(model);
    if (!renderer.node) {
      throw new Error(
        'Rendermime was unable to render Markdown content within a chat message. Please report this upstream to Jupyter chat on GitHub.'
      );
    }
    // step 2: render LaTeX via MathJax.
    (_a = rmRegistry.latexTypesetter) === null || _a === void 0
      ? void 0
      : _a.typeset(renderer.node);
    return renderer;
  }
  MarkdownRenderer.renderContent = renderContent;
  /**
   * Escapes backslashes in LaTeX delimiters such that they appear in the DOM
   * after the initial MarkDown render. For example, this function takes '\(` and
   * returns `\\(`.
   *
   * Required for proper rendering of MarkDown + LaTeX markup in the chat by
   * `ILatexTypesetter`.
   */
  function escapeLatexDelimiters(text) {
    return text
      .replace(/\\\(/g, '\\\\(')
      .replace(/\\\)/g, '\\\\)')
      .replace(/\\\[/g, '\\\\[')
      .replace(/\\\]/g, '\\\\]');
  }
  MarkdownRenderer.escapeLatexDelimiters = escapeLatexDelimiters;
})(MarkdownRenderer || (MarkdownRenderer = {}));
//# sourceMappingURL=markdown-renderer.js.map
