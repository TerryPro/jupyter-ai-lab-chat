import { JupyterFrontEnd } from '@jupyterlab/application';
import { CodeEditor } from '@jupyterlab/codeeditor';
import { IEditorLanguageRegistry } from '@jupyterlab/codemirror';
import { Widget } from '@lumino/widgets';
import { ISignal, Signal } from '@lumino/signaling';
/**
 * The selection watcher namespace.
 */
export declare namespace SelectionWatcher {
  /**
   * The constructor options.
   */
  interface IOptions {
    /**
     * The current shell of the application.
     */
    shell: JupyterFrontEnd.IShell;
    /**
     * Editor language registry.
     */
    languages?: IEditorLanguageRegistry;
  }
  /**
   * The selection type.
   */
  type Selection = CodeEditor.ITextSelection & {
    /**
     * The text within the selection as a string.
     */
    text: string;
    /**
     * Number of lines contained by the text selection.
     */
    numLines: number;
    /**
     * The ID of the document widget in which the selection was made.
     */
    widgetId: string;
    /**
     * The language of the selection.
     */
    language?: string;
    /**
     * The ID of the cell in which the selection was made, if the original widget
     * was a notebook.
     */
    cellId?: string;
  };
}
/**
 * The selection watcher interface.
 */
export interface ISelectionWatcher {
  readonly selection: SelectionWatcher.Selection | null;
  readonly selectionChanged: ISignal<
    ISelectionWatcher,
    SelectionWatcher.Selection | null
  >;
  replaceSelection(selection: SelectionWatcher.Selection): void;
}
/**
 * The selection watcher, read/write selected text in a DocumentWidget.
 */
export declare class SelectionWatcher {
  constructor(options: SelectionWatcher.IOptions);
  get selection(): SelectionWatcher.Selection | null;
  get selectionChanged(): ISignal<this, SelectionWatcher.Selection | null>;
  replaceSelection(selection: SelectionWatcher.Selection): void;
  protected _poll(): Promise<void>;
  protected _shell: JupyterFrontEnd.IShell;
  protected _mainAreaDocumentWidget: Widget | null;
  protected _selection: SelectionWatcher.Selection | null;
  protected _selectionChanged: Signal<this, SelectionWatcher.Selection | null>;
  private _languages;
}
