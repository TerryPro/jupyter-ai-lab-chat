/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { copyIcon } from '@jupyterlab/ui-components';
import React, { useState, useCallback, useRef } from 'react';
import { TooltippedIconButton } from '../mui-extras';
var CopyStatus;
(function (CopyStatus) {
  CopyStatus[(CopyStatus['None'] = 0)] = 'None';
  CopyStatus[(CopyStatus['Copying'] = 1)] = 'Copying';
  CopyStatus[(CopyStatus['Copied'] = 2)] = 'Copied';
  CopyStatus[(CopyStatus['Disabled'] = 3)] = 'Disabled';
})(CopyStatus || (CopyStatus = {}));
const COPYBTN_TEXT_BY_STATUS = {
  [CopyStatus.None]: 'Copy to clipboard',
  [CopyStatus.Copying]: 'Copying…',
  [CopyStatus.Copied]: 'Copied!',
  [CopyStatus.Disabled]: 'Copy to clipboard disabled in insecure context'
};
export function CopyButton(props) {
  const isCopyDisabled = navigator.clipboard === undefined;
  const [copyStatus, setCopyStatus] = useState(
    isCopyDisabled ? CopyStatus.Disabled : CopyStatus.None
  );
  const timeoutId = useRef(null);
  const copy = useCallback(async () => {
    // ignore if we are already copying
    if (copyStatus === CopyStatus.Copying) {
      return;
    }
    try {
      await navigator.clipboard.writeText(props.value);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      setCopyStatus(CopyStatus.None);
      return;
    }
    setCopyStatus(CopyStatus.Copied);
    if (timeoutId.current) {
      clearTimeout(timeoutId.current);
    }
    timeoutId.current = window.setTimeout(
      () => setCopyStatus(CopyStatus.None),
      1000
    );
  }, [copyStatus, props.value]);
  const tooltip = COPYBTN_TEXT_BY_STATUS[copyStatus];
  return React.createElement(
    TooltippedIconButton,
    {
      disabled: isCopyDisabled,
      className: props.className,
      tooltip: tooltip,
      placement: 'top',
      onClick: copy,
      'aria-label': 'Copy to clipboard',
      inputToolbar: false
    },
    React.createElement(copyIcon.react, { height: '16px', width: '16px' })
  );
}
//# sourceMappingURL=copy-button.js.map
