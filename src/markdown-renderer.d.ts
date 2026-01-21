import { IRenderMime, IRenderMimeRegistry } from '@jupyterlab/rendermime';
export declare const MD_RENDERED_CLASS = 'jp-chat-rendered-markdown';
export declare const MD_MIME_TYPE = 'text/markdown';
/**
 * A namespace for the MarkdownRenderer.
 */
export declare namespace MarkdownRenderer {
  /**
   * The options for the MarkdownRenderer.
   */
  interface IOptions {
    /**
     * The rendermime registry.
     */
    rmRegistry: IRenderMimeRegistry;
    /**
     * The markdown content.
     */
    content: string;
  }
  /**
   * A generic function to render a markdown string into a DOM element.
   *
   * @param content - the markdown content.
   * @param rmRegistry - the rendermime registry.
   * @returns a promise that resolves to the renderer.
   */
  function renderContent(options: IOptions): Promise<IRenderMime.IRenderer>;
  /**
   * Escapes backslashes in LaTeX delimiters such that they appear in the DOM
   * after the initial MarkDown render. For example, this function takes '\(` and
   * returns `\\(`.
   *
   * Required for proper rendering of MarkDown + LaTeX markup in the chat by
   * `ILatexTypesetter`.
   */
  function escapeLatexDelimiters(text: string): string;
}
