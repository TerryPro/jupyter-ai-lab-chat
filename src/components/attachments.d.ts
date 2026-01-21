/// <reference types="react" />
import { IAttachment } from '../types';
export type AttachmentsProps = {
  attachments: IAttachment[];
  onRemove?: (attachment: IAttachment) => void;
};
/**
 * The Attachments component.
 */
export declare function AttachmentPreviewList(
  props: AttachmentsProps
): JSX.Element;
/**
 * The attachment props.
 */
export type AttachmentProps = AttachmentsProps & {
  attachment: IAttachment;
};
/**
 * The Attachment component.
 */
export declare function AttachmentPreview(props: AttachmentProps): JSX.Element;
