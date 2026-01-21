/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { LabShell } from '@jupyterlab/application';
import { NotebookActions } from '@jupyterlab/notebook';
import { Signal } from '@lumino/signaling';
/**
 * A manager that maintains a reference to the current active notebook cell in
 * the main panel (if any), and provides methods for inserting or appending
 * content to the active cell.
 *
 * The current active cell should be obtained by listening to the
 * `activeCellChanged` signal.
 */
export class ActiveCellManager {
  constructor(options) {
    var _a, _b;
    this._onMainAreaChanged = () => {
      var _a, _b;
      const value =
        (_b =
          (_a = this._notebookTracker.currentWidget) === null || _a === void 0
            ? void 0
            : _a.isVisible) !== null && _b !== void 0
          ? _b
          : false;
      if (value !== this._notebookVisible) {
        this._notebookVisible = value;
        this._available = !!this._activeCell && this._notebookVisible;
        this._availabilityChanged.emit(this._available);
      }
    };
    /**
     * Handle the change of active notebook cell.
     */
    this._onActiveCellChanged = (_, activeCell) => {
      var _a, _b;
      if (this._activeCell !== activeCell) {
        if (
          !((_a = this._activeCell) === null || _a === void 0
            ? void 0
            : _a.disposed)
        ) {
          (_b = this._activeCell) === null || _b === void 0
            ? void 0
            : _b.model.stateChanged.disconnect(this._cellStateChange);
        }
        this._activeCell = activeCell;
        activeCell === null || activeCell === void 0
          ? void 0
          : activeCell.ready.then(() => {
              var _a;
              (_a = this._activeCell) === null || _a === void 0
                ? void 0
                : _a.model.stateChanged.connect(this._cellStateChange);
              this._available = !!this._activeCell && this._notebookVisible;
              this._availabilityChanged.emit(this._available);
            });
      }
    };
    /**
     * Handle the change of the active cell state.
     */
    this._cellStateChange = (_, change) => {
      var _a;
      if (change.name === 'executionCount') {
        const currSharedModel =
          (_a = this._activeCell) === null || _a === void 0
            ? void 0
            : _a.model.sharedModel;
        const prevActiveCellError = this._activeCellError;
        let currActiveCellError = null;
        if (currSharedModel && 'outputs' in currSharedModel) {
          currActiveCellError =
            currSharedModel.outputs.find(
              output => output.output_type === 'error'
            ) || null;
        }
        // for some reason, the `CellError` object is not referentially stable,
        // meaning that this condition always evaluates to `true` and the
        // `activeCellErrorChanged` signal is emitted every 200ms, even when the
        // error output is unchanged. this is why we have to rely on
        // `execution_count` to track changes to the error output.
        if (prevActiveCellError !== currActiveCellError) {
          this._activeCellError = currActiveCellError;
          this._activeCellErrorChanged.emit(this._activeCellError);
        }
      }
    };
    /**
     * Whether the current notebook panel is visible or not.
     */
    this._notebookVisible = false;
    /**
     * The active cell.
     */
    this._activeCell = null;
    this._available = false;
    this._activeCellError = null;
    this._availabilityChanged = new Signal(this);
    this._activeCellErrorChanged = new Signal(this);
    this._notebookTracker = options.tracker;
    this._notebookTracker.activeCellChanged.connect(this._onActiveCellChanged);
    (_a = options.shell.currentChanged) === null || _a === void 0
      ? void 0
      : _a.connect(this._onMainAreaChanged);
    if (options.shell instanceof LabShell) {
      (_b = options.shell.layoutModified) === null || _b === void 0
        ? void 0
        : _b.connect(this._onMainAreaChanged);
    }
    this._onMainAreaChanged();
  }
  /**
   * Whether the notebook is available and an active cell exists.
   */
  get available() {
    return this._available;
  }
  /**
   * The `CellError` output within the active cell, if any.
   */
  get activeCellError() {
    return this._activeCellError;
  }
  /**
   * A signal emitting when the active cell changed.
   */
  get availabilityChanged() {
    return this._availabilityChanged;
  }
  /**
   * A signal emitting when the error state of the active cell changed.
   */
  get activeCellErrorChanged() {
    return this._activeCellErrorChanged;
  }
  getContent(withError = false) {
    var _a, _b, _c;
    const sharedModel =
      (_a = this._notebookTracker.activeCell) === null || _a === void 0
        ? void 0
        : _a.model.sharedModel;
    const language =
      (sharedModel === null || sharedModel === void 0
        ? void 0
        : sharedModel.cell_type) === 'code'
        ? (_c =
            (_b = this._notebookTracker.currentWidget) === null || _b === void 0
              ? void 0
              : _b.model) === null || _c === void 0
          ? void 0
          : _c.defaultKernelLanguage
        : undefined;
    if (!sharedModel) {
      return null;
    }
    // case where withError = false
    if (!withError) {
      return {
        type: sharedModel.cell_type,
        source: sharedModel.getSource(),
        language
      };
    }
    // case where withError = true
    const error = this._activeCellError;
    if (error) {
      return {
        type: 'code',
        source: sharedModel.getSource(),
        language,
        error: {
          name: error.ename,
          value: error.evalue,
          traceback: error.traceback
        }
      };
    }
    return null;
  }
  /**
   * Inserts `content` in a new cell above the active cell.
   */
  insertAbove(content) {
    const notebookPanel = this._notebookTracker.currentWidget;
    if (!notebookPanel || !notebookPanel.isVisible) {
      return;
    }
    // create a new cell above the active cell and mark new cell as active
    NotebookActions.insertAbove(notebookPanel.content);
    // replace content of this new active cell
    this.replace(content);
  }
  /**
   * Inserts `content` in a new cell below the active cell.
   */
  insertBelow(content) {
    const notebookPanel = this._notebookTracker.currentWidget;
    if (!notebookPanel || !notebookPanel.isVisible) {
      return;
    }
    // create a new cell below the active cell and mark new cell as active
    NotebookActions.insertBelow(notebookPanel.content);
    // replace content of this new active cell
    this.replace(content);
  }
  /**
   * Replaces the contents of the active cell.
   */
  async replace(content) {
    var _a;
    const notebookPanel = this._notebookTracker.currentWidget;
    if (!notebookPanel || !notebookPanel.isVisible) {
      return;
    }
    // get reference to active cell directly from Notebook API. this avoids the
    // possibility of acting on an out-of-date reference.
    const activeCell = this._notebookTracker.activeCell;
    if (!activeCell) {
      return;
    }
    // wait for editor to be ready
    await activeCell.ready;
    // replace the content of the active cell
    /**
     * NOTE: calling this method sometimes emits an error to the browser console:
     *
     * ```
     * Error: Calls to EditorView.update are not allowed while an update is in progress
     * ```
     *
     * However, there seems to be no impact on the behavior/stability of the
     * JupyterLab application after this error is logged. Furthermore, this is
     * the official API for setting the content of a cell in JupyterLab 4,
     * meaning that this is likely unavoidable.
     */
    (_a = activeCell.editor) === null || _a === void 0
      ? void 0
      : _a.model.sharedModel.setSource(content);
  }
}
//# sourceMappingURL=active-cell-manager.js.map
