export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.DxoLcZ9J.js",app:"_app/immutable/entry/app.WsmY7dJZ.js",imports:["_app/immutable/entry/start.DxoLcZ9J.js","_app/immutable/chunks/B73EtCn9.js","_app/immutable/chunks/DhFGOuAa.js","_app/immutable/chunks/BS7RXW1k.js","_app/immutable/chunks/B0XwC4Ot.js","_app/immutable/chunks/-UyI9lYi.js","_app/immutable/entry/app.WsmY7dJZ.js","_app/immutable/chunks/B73EtCn9.js","_app/immutable/chunks/CEU9JNwN.js","_app/immutable/chunks/BS7RXW1k.js","_app/immutable/chunks/C8qHnBYF.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('../output/server/nodes/0.js')),
			__memo(() => import('../output/server/nodes/1.js'))
		],
		remotes: {
			
		},
		routes: [
			
		],
		prerendered_routes: new Set(["/","/projects/iot-mushroom-farm-controller","/projects/voltas-battery-management-system"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
