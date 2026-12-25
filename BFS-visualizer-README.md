# BFS Visualizer

Mario finds the princess with **breadth-first search**.

You draw a grid, drop Mario, drop the princess, optionally plant bombs as walls, then hit **Run BFS**. The page paints every cell the search visits, then highlights the shortest path in yellow (if one exists).

**Live:** [bfs-visualizer-alif-op.vercel.app](https://bfs-visualizer-alif-op.vercel.app)

No frameworks, no build. HTML, CSS, and vanilla JS.

## How to use

1. Set **rows** and **columns**, then click **Create**.
2. First click on the grid = **Mario** (start).
3. Second click = **Princess** (target).
4. Later clicks toggle **bombs** (walls). You can’t put a wall on Mario or the princess.
5. Click **Run BFS**.
6. **Reset Path** clears the visited cells and the yellow path, but keeps Mario, the princess, and the bombs. Run again after that.
7. **Reset Everything** wipes the grid so you can pick a new size.

Don’t click **Reset Path** while BFS is still animating.

## What you’re looking at

| Cell | Meaning |
| --- | --- |
| Mario | Start |
| Princess | Target |
| Bomb | Wall — BFS will not walk here |
| Grey | Visited (the search looked here) |
| Yellow | A cell on the shortest path |

After a successful run it prints something like: how many cells Mario walked through vs how many were walkable, and the **shortest path length**.

Moves are **up / right / down / left** only. No diagonals. On an unweighted grid, that’s why BFS’s first time it reaches the princess is a shortest path.

## How the code works

`script.js` keeps a 2D `grid` plus a `parent` matrix.

Cell values:

- `-1` wall  
- `0` walkable  
- `1` start  
- `2` target  
- `3` visited  
- `4` shortest-path cell  

BFS is a normal queue + 4-direction walk. Each newly visited cell waits ~10ms (`simulation_delay`) so you can see the wave expand. When a neighbor is the target, it stores the parent and returns. `color_path()` walks `parent` from the princess back toward Mario and paints yellow.

If the queue empties first: **Mario & Princess never met.**

## Run it locally

Clone, then open `index.html` in a browser. That’s it.

```bash
git clone https://github.com/DortCeL/BFS-visualizer.git
cd BFS-visualizer
```

Or from this folder:

```bash
npx serve .
```

## Files

```text
index.html    # UI
script.js     # grid + BFS + animation
styles.css
help.js       # leftover / unused rewrite — the page loads script.js
img/          # Mario, princess, bomb sprites
```

## Known quirks

The red **STOP** button is basically a joke. The HTML even says it doesn’t work. `bfs_running` never gets set to `true` when a run starts, so Stop / Reset during a run don’t actually abort the animation.

Start and target are the first two clicks only — you can’t pick them up and move them later (there’s a TODO in the code for that).
