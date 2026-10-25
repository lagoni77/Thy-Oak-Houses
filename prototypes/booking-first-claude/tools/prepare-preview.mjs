import {fileURLToPath} from 'node:url';
import {preparePreview} from './preview-package.mjs';
console.log(JSON.stringify(preparePreview(fileURLToPath(new URL('../', import.meta.url))), null, 2));
