# @guardian/react-crossword

## 20.4.0

### Minor Changes

- d5740ac: Expose optional callbacks for restored crossword progress and reader interactions with clues, cells and controls.

## 20.3.0

### Minor Changes

- 09477c5: Support restoring a completed crossword from its published solution.

## 20.2.0

### Minor Changes

- 5a7d100: Add the Maxi crossword type and a 15x15 Storybook fixture.

## 20.1.0

### Minor Changes

- c7f30d6: Add an optional `onProgressChange` prop to `Crossword`. It is called each time the reader changes the grid with the new `progress`, the number of `filledCells`, the `totalCells` and whether the puzzle `isComplete` (every cell holds its solution, always `false` when solutions are not available). It is not called when saved progress is restored on load. The `ProgressChange` type is exported.

## 20.0.0

### Patch Changes

- Updated dependencies [2a689cf]
  - @guardian/source@14.0.0

## 19.0.1

### Patch Changes

- 882c40c: Added an aria-label to the cell component to remove the accessibilty violation

## 19.0.0

### Major Changes

- 5cf4d48: Update Typescript to v6 (6.0.3):
  - Use https://gist.github.com/privatenumber/3d2e80da28f84ee30b77d53e1693378f as a reference to update your own codebase to TS6.
  - If you use `ts-jest` to run jest tests, update to v29.4.11 minimum to ensure compatibility with TS6.

### Patch Changes

- Updated dependencies [5cf4d48]
  - @guardian/source@13.0.0
  - @guardian/libs@33.0.0

## 18.0.0

### Patch Changes

- Updated dependencies [a4c6f87]
  - @guardian/libs@32.0.0

## 17.1.0

### Minor Changes

- c300928: Readd clue styling

## 17.0.0

### Patch Changes

- Updated dependencies [61ec268]
- Updated dependencies [667b8bf]
  - @guardian/libs@31.0.0

## 16.0.0

### Patch Changes

- Updated dependencies [135f060]
  - @guardian/libs@30.0.0

## 15.0.0

### Patch Changes

- Updated dependencies [a208b66]
  - @guardian/libs@29.0.0

## 14.0.1

### Patch Changes

- 7fb0f8a: bump `@isaacs/brace-expansion` transitive dep

## 14.0.0

### Major Changes

- Updated peer dependencies [f93c41a]
  - @guardian/libs@28.0.0

## 13.0.0

### Major Changes

- 8fbf002: Relax grid size constraints to allow small grids to fill more space

## 12.0.0

### Major Changes

- 816eebd:
  - Peer Dependency: Update `typescript` to `5.9.3`
  - Peer Dependency: Update `tslib` to `2.8.1`
  - Peer Dependency: Update `@guardian/source` to `12.0.0`
  - Peer Dependency: Update `@guardian/libs` to `27.0.0`

## 11.1.1

### Patch Changes

- 56dab8a: no-op

  This is a no-op release to test migration to [NPM trusted publishing](https://docs.npmjs.com/trusted-publishers).

## 11.1.0

### Minor Changes

- b40eb19: Add a mini crossword type

## 11.0.0

### Patch Changes

- Updated dependencies [f3d443f]
  - @guardian/libs@26.0.0

## 10.0.0

### Patch Changes

- Updated dependencies [4384c52]
  - @guardian/libs@25.0.0

## 9.0.0

### Patch Changes

- Updated dependencies [559d04f]
  - @guardian/libs@24.0.0

## 8.0.0

### Patch Changes

- Updated dependencies [bef13f1]
- Updated dependencies [f1248c7]
  - @guardian/libs@23.0.0
  - @guardian/source@11.0.0

## 7.0.1

### Patch Changes

- 1bfe15f: fix for moving down with arrow keys

## 7.0.0

### Major Changes

- 3f1442d: Bump @emotion/react to 11.11.4

### Patch Changes

- Updated dependencies [3f1442d]
  - @guardian/source@10.0.0

## 6.3.0

### Minor Changes

- 37cfbcf: Add sunday-quick support to crossword player

## 6.2.0

### Minor Changes

- 728e454: Add the ability to move through the clues using the `[` and `]` keys

## 6.1.0

### Minor Changes

- 4f604da: Bundles `use-local-storage-state` package to enable consumers of the crossword package to transpile if required in order to support older browsers

## 6.0.1

### Patch Changes

- 86eeb73: fix for navigation in small crosswords, when moving down or across the working direction now changes to the direction you move in

## 6.0.0

### Major Changes

- 3125a18: improve accessibility of crossword

## 5.0.0

### Major Changes

- d9fe8b2: remove usage of Array.at() - it is not supported in older browser versions.
- Updated dependencies [29e58ba]
  - @guardian/source@9.0.0

## 4.1.0

### Minor Changes

- 37baa6e: restore "check word" feature to remove incorrect letters from grid

## 4.0.0

### Major Changes

- aeb7ed2: Extends theme to support additional elements and renames some existing keys for consistency and clarity:
  - Adds `gridTextColor` to theme to allow text in the grid to be themed independently of other text
  - Explicitly applies `textColor` to other elements rather than rely on inheritance or `currentColor`
  - Renames `selectedColor` and `connectedColor` to make it clear they apply to background colours
  - Renames `focusedClueBackgroundColour` to standardise spelling as `color`

## 3.0.0

### Major Changes

- 586ab4a: This is a complete rebuild of the React crossword player.

  It includes the following feature:
  - Renders crossword grid and clues
  - Supports hyphenated and multiple-word answers
  - Supports grouped clues that span multiple columns or rows
  - Layout is responsive (and customisable via the `Layout` prop)
  - Progress is automatically saved to local storage
  - Answers can be checked and revealed
  - Smart clearing when checking answers that strikes through incorrect letters
  - Includes an anagram helper
  - Crossword is accessible by default: elements in the crossword are clearly labelled to communicate context and state to assistive technology
  - Fully keyboard accessible: users can tab between the grid, clues and controls, and navigate around these with the arrow keys
  - Includes print styles
  - Supports theming and custom colour schemes

## 2.0.2

### Patch Changes

- dd9390a: Remove bean and update fastdom usages

## 2.0.1

### Patch Changes

- e272e51: Tackled all remaining dependabot issues
- 0a5d815: Swap sass-lint for stylelint to remove a critical vulnerability

## 2.0.0

### Major Changes

- cc1e576: Makes Fastdom work again and makes a styling change that may break non Edition styling

## 1.3.1

### Patch Changes

- 1573a38: add quick-cryptic grid size value
- 7544959: Display multiline instructions on multiple lines
- 3142d50: Support formatted instructions
- 1ecbf7f: Fix SVG import and ref usage

## 1.3.0

### Minor Changes

- 91dec91: Run build script before publishing

## 1.2.0

### Minor Changes

- c18ce10: Update to all dependencies

### Patch Changes

- c298d6a: Fixing the release process

## 1.1.0

### Minor Changes

- 6f71ddc: Update to all dependencies and moving across to Parcel from Webpack
