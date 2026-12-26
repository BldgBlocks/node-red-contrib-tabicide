// nav-up: a navigation-only node. Double-click returns to the parent tab.
// The parent is discovered at edit time from the breadcrumb trail of the
// folder nodes on the current tab; stored on the node as parent.

module.exports = function (RED) {
    function NavUpNode(config) {
        RED.nodes.createNode(this, config);
    }
    RED.nodes.registerType("nav-up", NavUpNode);
};