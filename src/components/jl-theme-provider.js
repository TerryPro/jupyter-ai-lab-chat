/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { getJupyterLabTheme } from '../theme-provider';
export function JlThemeProvider(props) {
  const [theme, setTheme] = useState(createTheme());
  useEffect(() => {
    var _a;
    async function setJlTheme() {
      setTheme(await getJupyterLabTheme());
    }
    setJlTheme();
    (_a = props.themeManager) === null || _a === void 0
      ? void 0
      : _a.themeChanged.connect(setJlTheme);
  }, []);
  return React.createElement(ThemeProvider, { theme: theme }, props.children);
}
//# sourceMappingURL=jl-theme-provider.js.map
