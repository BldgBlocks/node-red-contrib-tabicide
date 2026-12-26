# node-red-contrib-tabicide

For those who do not prefer tabs. Folder-navigation nodes for the Node-RED editor: Node-RED's workspace is a flat list of tabs; this package adds hierarchical *path*
navigation on top — a folder you double-click to enter, an up-node that walks
back out, breadcrumbs, and a folder-tree sidebar tab.

![Tabicide in the editor: folder-tree sidebar, breadcrumb bar, and nav-folder/nav-up nodes on the canvas](images/tabicide.png)

## Nodes

### nav-folder

A navigation-only node (no runtime behaviour, no wires required).

- Pick **one** target tab in the edit dialog.
- **Double-click** the node on the canvas to drill into that tab.
- Maintains a breadcrumb trail (`path`, e.g. `Home › Equipment › Tstat`)
  describing where the folder sits. A folder that lands on a tab with no
  trail yet adopts the trail of the folder nodes already there; the deepest
  trail on a tab wins.

### nav-up

The exit. Drop it on a tab; **double-click** to return to the parent.
Its destination is derived automatically from the trail of the tab it lives
on (trail minus the last segment). No configuration.

## Model

- A folder points at exactly one path. Children of a folder are discovered
  by which folder nodes live on the tab it targets — the wire-free analogue
  of "directory listing".
- Nesting is free: a child folder is just a nav-folder on a tab that another
  nav-folder targets.
- The trail is stored on the nodes themselves, so the hierarchy travels with
  the flow JSON. Export/import/replicate works with no extra state.

## Installation

```
cd ~/.node-red
npm install /path/to/node-red-contrib-tabicide
```

Restart Node-RED and hard-refresh the editor.

## Caveats

- Double-click is intercepted for navigation, so edit a folder node via its
  pencil chip or right-click → Edit.
- Trails are advisory UI state; deleting/renaming tabs can orphan a trail.
  The nodes fail soft (notification instead of a broken jump).