'use strict';
// @ts-ignore
import { transpile, ScriptTarget } from 'https://esm.sh/typescript@6.0.3?bundle&target=esnext';
/** @param {string} filePath */
async function readTsFile(filePath) {
    return fetch(filePath).then(response => response.text()).then(parseFromTs).catch(error => console.error('load error:', error));
    /** @param {string} tsText */
    async function parseFromTs(tsText) {
        const code = transpile(tsText, { compilerOptions: { target: ScriptTarget.ESNext, removeComments: true } });
        const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
        try { return await import(url); } finally { URL.revokeObjectURL(url); }
    }
}
await readTsFile('./index.ts');