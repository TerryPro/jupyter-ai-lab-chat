const fs = require('fs');
const path = require('path');

const packages = ['@mui/material', '@mui/styled-engine', '@mui/system'];

packages.forEach(pkg => {
  try {
    const pkgRoot = path.resolve(__dirname, '..', 'node_modules', pkg);
    const esmDir = path.join(pkgRoot, 'esm');

    if (fs.existsSync(esmDir)) {
      const rootPkgJsonPath = path.join(pkgRoot, 'package.json');
      if (fs.existsSync(rootPkgJsonPath)) {
        const rootPkgJson = require(rootPkgJsonPath);
        const esmPkgJsonPath = path.join(esmDir, 'package.json');

        // 即使文件存在也覆盖，以确保版本一致
        const esmPkgJson = {
          name: rootPkgJson.name,
          version: rootPkgJson.version,
          sideEffects: false,
          module: './index.js',
          type: 'module'
        };

        fs.writeFileSync(esmPkgJsonPath, JSON.stringify(esmPkgJson, null, 2));
        console.log(
          `Fixed ESM package.json for ${pkg} (version ${rootPkgJson.version})`
        );
      } else {
        console.warn(`Could not find package.json for ${pkg}`);
      }
    } else {
      console.warn(`Could not find esm directory for ${pkg}`);
    }
  } catch (err) {
    console.error(`Error fixing ${pkg}:`, err.message);
  }
});
