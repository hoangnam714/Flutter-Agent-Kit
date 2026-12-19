---
name: figma-to-code
description: Build Flutter UI from a Figma design using the Figma MCP server. Use when the user shares a figma.com URL or asks to implement a design.
---

# Figma → Flutter

1. From the URL, take the `fileKey` and the `node-id` (`1-2` becomes `1:2`).
2. Using the Figma MCP, get the design context, a screenshot and the variables. (Claude: load the `figma:figma-design-to-code` skill first.)
3. Map Figma variables to tokens in `lib/core/theme` and components to existing widgets in `lib/core/widgets`. Add any missing token once; never inline hex values or pixel sizes.
4. Rebuild the design as Flutter widgets following `docs/ai/coding.md` (stateless widgets, state hoisted to the ViewModel). The MCP output is a reference only; never paste it in.
5. Download assets into `assets/` (SVG for icons) and declare them in `pubspec.yaml`.
6. Add loading, empty and error states. Ask the user if the design doesn't show them.
7. Compare the result with the screenshot, then run the `verify` skill.
