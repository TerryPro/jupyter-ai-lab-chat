import { JupyterFrontEnd } from '@jupyterlab/application';
import { INotebookTracker } from '@jupyterlab/notebook';
import { IError as CellError } from '@jupyterlab/nbformat';
import { ISignal } from '@lumino/signaling';
type CellContent = {
  type: string;
  source: string;
  language?: string;
};
type CellWithErrorContent = {
  type: 'code';
  source: string;
  language?: string;
  error: {
    name: string;
    value: string;
    traceback: string[];
  };
};
/**
 * The active cell interface.
 */
export interface IActiveCellManager {
  /**
   * Whether the notebook is available and an active cell exists.
   */
  readonly available: boolean;
  /**
   * The `CellError` output within the active cell, if any.
   */
  readonly activeCellError: CellError | null;
  /**
   * A signal emitting when the active cell changed.
   */
  readonly availabilityChanged: ISignal<this, boolean>;
  /**
   * A signal emitting when the error state of the active cell changed.
   */
  readonly activeCellErrorChanged: ISignal<this, CellError | null>;
  /**
   * Returns an `ActiveCellContent` object that describes the current active
   * cell. If no active cell exists, this method returns `null`.
   *
   * When called with `withError = true`, this method returns `null` if the
   * active cell does not have an error output. Otherwise it returns an
   * `ActiveCellContentWithError` object that describes both the active cell and
   * the error output.
   */
  getContent(withError: boolean): CellContent | CellWithErrorContent | null;
  /**
   * Inserts `content` in a new cell above the active cell.
   */
  insertAbove(content: string): void;
  /**
   * Inserts `content` in a new cell below the active cell.
   */
  insertBelow(content: string): void;
  /**
   * Replaces the contents of the active cell.
   */
  replace(content: string): Promise<void>;
}
/**
 * The active cell manager namespace.
 */
export declare namespace ActiveCellManager {
  /**
   * The constructor options.
   */
  interface IOptions {
    /**
     * The notebook tracker.
     */
    tracker: INotebookTracker;
    /**
     * The current shell of the application.
     */
    shell: JupyterFrontEnd.IShell;
  }
}
/**
 * A manager that maintains a reference to the current active notebook cell in
 * the main panel (if any), and provides methods for inserting or appending
 * content to the active cell.
 *
 * The current active cell should be obtained by listening to the
 * `activeCellChanged` signal.
 */
export declare class ActiveCellManager implements IActiveCellManager {
  constructor(options: ActiveCellManager.IOptions);
  /**
   * Whether the notebook is available and an active cell exists.
   */
  get available(): boolean;
  /**
   * The `CellError` output within the active cell, if any.
   */
  get activeCellError(): CellError | null;
  /**
   * A signal emitting when the active cell changed.
   */
  get availabilityChanged(): ISignal<this, boolean>;
  /**
   * A signal emitting when the error state of the active cell changed.
   */
  get activeCellErrorChanged(): ISignal<this, CellError | null>;
  /**
   * Returns an `ActiveCellContent` object that describes the current active
   * cell. If no active cell exists, this method returns `null`.
   *
   * When called with `withError = true`, this method returns `null` if the
   * active cell does not have an error output. Otherwise it returns an
   * `ActiveCellContentWithError` object that describes both the active cell and
   * the error output.
   */
  getContent(withError: false): CellContent | null;
  getContent(withError: true): CellWithErrorContent | null;
  /**
   * Inserts `content` in a new cell above the active cell.
   */
  insertAbove(content: string): void;
  /**
   * Inserts `content` in a new cell below the active cell.
   */
  insertBelow(content: string): void;
  /**
   * Replaces the contents of the active cell.
   */
  replace(content: string): Promise<void>;
  private _onMainAreaChanged;
  /**
   * Handle the change of active notebook cell.
   */
  private _onActiveCellChanged;
  /**
   * Handle the change of the active cell state.
   */
  private _cellStateChange;
  /**
   * The notebook tracker.
   */
  private _notebookTracker;
  /**
   * Whether the current notebook panel is visible or not.
   */
  private _notebookVisible;
  /**
   * The active cell.
   */
  private _activeCell;
  private _available;
  private _activeCellError;
  private _availabilityChanged;
  private _activeCellErrorChanged;
}
export {};
