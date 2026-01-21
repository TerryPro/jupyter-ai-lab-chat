import { CodeMirrorEditor } from '@jupyterlab/codemirror';
import { Notebook } from '@jupyterlab/notebook';
import { Widget } from '@lumino/widgets';
import { IUser } from './types';
/**
 * Gets the editor instance used by a document widget. Returns `null` if unable.
 */
export declare function getEditor(
  widget: Widget | null
): CodeMirrorEditor | null | undefined;
/**
 * Gets the index of the cell associated with `cellId`.
 */
export declare function getCellIndex(
  notebook: Notebook,
  cellId: string
): number;
/**
 * Replace a mention to user (@someone) to a span, for markdown renderer.
 *
 * @param content - the content to update.
 * @param user - the user mentioned.
 */
export declare function replaceMentionToSpan(
  content: string,
  user: IUser
): string;
/**
 * Replace a span to a mentioned to user string (@someone).
 *
 * @param content - the content to update.
 * @param user - the user mentioned.
 */
export declare function replaceSpanToMention(
  content: string,
  user: IUser
): string;
