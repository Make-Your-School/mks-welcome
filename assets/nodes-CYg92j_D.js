//#region node_modules/quasar/src/utils/private.config/instance-config.js
var globalConfig = {};
var globalConfigIsFrozen = false;
function freezeGlobalConfig() {
	globalConfigIsFrozen = true;
}
//#endregion
//#region node_modules/quasar/src/utils/private.config/nodes.js
var nodesList = [];
var portalTypeList = [];
var portalIndex = 1;
var target = document.body;
function createGlobalNode(id, portalType) {
	const el = document.createElement("div");
	el.id = portalType !== void 0 ? `q-portal--${portalType}--${portalIndex++}` : id;
	if (globalConfig.globalNodes !== void 0) {
		const cls = globalConfig.globalNodes.class;
		if (cls !== void 0) el.className = cls;
	}
	target.appendChild(el);
	nodesList.push(el);
	portalTypeList.push(portalType);
	return el;
}
function removeGlobalNode(el) {
	const nodeIndex = nodesList.indexOf(el);
	nodesList.splice(nodeIndex, 1);
	portalTypeList.splice(nodeIndex, 1);
	el.remove();
}
function changeGlobalNodesTarget(newTarget) {
	if (newTarget === target) return;
	target = newTarget;
	if (target === document.body || portalTypeList.reduce((acc, type) => type === "dialog" ? acc + 1 : acc, 0) < 2) {
		nodesList.forEach((node) => {
			if (node.contains(target) === false) target.appendChild(node);
		});
		return;
	}
	const lastDialogIndex = portalTypeList.lastIndexOf("dialog");
	for (let i = 0; i < nodesList.length; i++) {
		const el = nodesList[i];
		if ((i === lastDialogIndex || portalTypeList[i] !== "dialog") && el.contains(target) === false) target.appendChild(el);
	}
}
//#endregion
export { globalConfig as a, freezeGlobalConfig as i, createGlobalNode as n, globalConfigIsFrozen as o, removeGlobalNode as r, changeGlobalNodesTarget as t };
