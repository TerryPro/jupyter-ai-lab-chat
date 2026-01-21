/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { DocumentWidget } from '@jupyterlab/docregistry';
import { EditorLanguageRegistry } from '@jupyterlab/codemirror';
import { Notebook } from '@jupyterlab/notebook';
import { find } from '@lumino/algorithm';
import { Signal } from '@lumino/signaling';
import { getCellIndex, getEditor } from './utils';
/**
 * The selection watcher, read/write selected text in a DocumentWidget.
 */
export class SelectionWatcher {
  constructor(options) {
    var _a;
    this._mainAreaDocumentWidget = null;
    this._selection = null;
    this._selectionChanged = new Signal(this);
    this._shell = options.shell;
    this._languages = options.languages || new EditorLanguageRegistry();
    (_a = this._shell.currentChanged) === null || _a === void 0
      ? void 0
      : _a.connect((sender, args) => {
          var _a;
          // Do not change the main area widget if the new one has no editor, for example
          // a chat panel. However, the selected text is only available if the main area
          // widget is visible. (to avoid confusion in inclusion/replacement).
          const widget = args.newValue;
          // if there is no main area widget, set it to null.
          if (widget === null) {
            this._mainAreaDocumentWidget = null;
            return;
          }
          const editor = getEditor(widget);
          if (
            widget instanceof DocumentWidget &&
            (editor || widget.content instanceof Notebook)
          ) {
            // if the new widget is a DocumentWidget and has an editor, set it.
            // NOTE: special case for notebook which do not has an active cell at that stage,
            // and so the editor can't be retrieved too.
            this._mainAreaDocumentWidget = widget;
          } else if (
            (_a = this._mainAreaDocumentWidget) === null || _a === void 0
              ? void 0
              : _a.isDisposed
          ) {
            // if the previous document widget has been closed, set it to null.
            this._mainAreaDocumentWidget = null;
          }
        });
    setInterval(this._poll.bind(this), 200);
  }
  get selection() {
    return this._selection;
  }
  get selectionChanged() {
    return this._selectionChanged;
  }
  replaceSelection(selection) {
    // unfortunately shell.currentWidget doesn't update synchronously after
    // shell.activateById(), which is why we have to get a reference to the
    // widget manually.
    const widget = find(
      this._shell.widgets(),
      widget => widget.id === selection.widgetId
    );
    // Do not allow replacement on non visible widget (to avoid confusion).
    if (
      !(widget === null || widget === void 0 ? void 0 : widget.isVisible) ||
      !(widget instanceof DocumentWidget)
    ) {
      return;
    }
    // activate the widget if not already active
    this._shell.activateById(selection.widgetId);
    // activate notebook cell if specified
    if (widget.content instanceof Notebook && selection.cellId) {
      const cellIndex = getCellIndex(widget.content, selection.cellId);
      if (cellIndex !== -1) {
        widget.content.activeCellIndex = cellIndex;
      }
    }
    // get editor instance
    const editor = getEditor(widget);
    if (!editor) {
      return;
    }
    editor.model.sharedModel.updateSource(
      editor.getOffsetAt(selection.start),
      editor.getOffsetAt(selection.end),
      selection.text
    );
    const newPosition = editor.getPositionAt(
      editor.getOffsetAt(selection.start) + selection.text.length
    );
    editor.setSelection({ start: newPosition, end: newPosition });
  }
  async _poll() {
    var _a;
    let currSelection = null;
    const prevSelection = this._selection;
    // Do not return selected text if the main area widget is hidden.
    if (
      (_a = this._mainAreaDocumentWidget) === null || _a === void 0
        ? void 0
        : _a.isVisible
    ) {
      currSelection = await getTextSelection(
        this._mainAreaDocumentWidget,
        this._languages
      );
    }
    if (
      (prevSelection === null || prevSelection === void 0
        ? void 0
        : prevSelection.text) !==
      (currSelection === null || currSelection === void 0
        ? void 0
        : currSelection.text)
    ) {
      this._selection = currSelection;
      this._selectionChanged.emit(currSelection);
    }
  }
}
/**
 * Gets a Selection object from a document widget. Returns `null` if unable.
 */
async function getTextSelection(widget, languages) {
  var _a, _b;
  const editor = getEditor(widget);
  // widget type check is redundant but hints the type to TypeScript
  if (!editor || !(widget instanceof DocumentWidget)) {
    return null;
  }
  let cellId = undefined;
  if (widget.content instanceof Notebook) {
    cellId =
      (_a = widget.content.activeCell) === null || _a === void 0
        ? void 0
        : _a.model.id;
  }
  const selectionObj = editor.getSelection();
  let { start, end } = selectionObj;
  const startOffset = editor.getOffsetAt(start);
  const endOffset = editor.getOffsetAt(end);
  const text = editor.model.sharedModel
    .getSource()
    .substring(startOffset, endOffset);
  // Do not return a Selection object if no text is selected
  if (!text) {
    return null;
  }
  // ensure start <= end
  // required for editor.model.sharedModel.updateSource()
  if (startOffset > endOffset) {
    [start, end] = [end, start];
  }
  const language =
    (_b = await languages.getLanguage(
      editor === null || editor === void 0 ? void 0 : editor.model.mimeType
    )) === null || _b === void 0
      ? void 0
      : _b.name;
  return {
    ...selectionObj,
    start,
    end,
    text,
    numLines: text.split('\n').length,
    widgetId: widget.id,
    ...(language && {
      language
    }),
    ...(cellId && {
      cellId
    })
  };
}
//# sourceMappingURL=selection-watcher.js.map
