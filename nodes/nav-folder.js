// nav-folder: a navigation-only node. Double-click drills into a target tab.
// The folder's position in the hierarchy is the breadcrumb trail stored on
// the node itself (path), maintained by the editor. No runtime behavior.

module.exports = function (RED) {
    function NavFolderNode(config) {
        RED.nodes.createNode(this, config);
    }
    RED.nodes.registerType("nav-folder", NavFolderNode);
};