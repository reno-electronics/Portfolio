import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.0izL7-nE.js","_app/immutable/chunks/CEU9JNwN.js","_app/immutable/chunks/B73EtCn9.js","_app/immutable/chunks/C8qHnBYF.js","_app/immutable/chunks/_D45FUI7.js"];
export const stylesheets = ["_app/immutable/assets/0.B8ENjzcz.css"];
export const fonts = [];
