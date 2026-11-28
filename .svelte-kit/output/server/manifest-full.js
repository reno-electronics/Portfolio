export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["mithun.s_resume.pdf"]),
	mimeTypes: {".pdf":"application/pdf"},
	_: {
		client: {start:"_app/immutable/entry/start.B8xZmrZ1.js",app:"_app/immutable/entry/app.D7SyvTvQ.js",imports:["_app/immutable/entry/start.B8xZmrZ1.js","_app/immutable/chunks/B73EtCn9.js","_app/immutable/chunks/DhnGa61O.js","_app/immutable/chunks/BS7RXW1k.js","_app/immutable/chunks/B0XwC4Ot.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.D7SyvTvQ.js","_app/immutable/chunks/B73EtCn9.js","_app/immutable/chunks/CEU9JNwN.js","_app/immutable/chunks/BS7RXW1k.js","_app/immutable/chunks/C8qHnBYF.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/projects/[slug]",
				pattern: /^\/projects\/([^/]+?)\/?$/,
				params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
