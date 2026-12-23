---
name: custom-skin-theme
description: Define custom skin themes with background effects
---

# custom skin theme skill
Customize the skin theme for `@adminui-dev/antd-layout`, configuration parameters must conform to the `ThemeSkin` data type.
- theme: Styles provided with the component library (e.g., background color, line color, text color, content size, spacing, etc.)
- skin: Building upon the existing theme styles, design background elements have been added. These elements are positioned beneath the `left sidebar`, `top bar`, and `container`, with subtle overflows that serve to embellish the overall UI.

## Requirements for Assets and Resources
1. Whenever possible, use only lightweight assets such as WebP, PNG, SVG, or canvas-based elements.
2. The content elements should be concise so as not to interfere with the UI elements positioned in the foreground.
3. When creating assets, they may only be cropped where they extend beyond the display boundaries; cropping within the display area is not permitted. The content must blend seamlessly into the background color.
4. Avoid duplicating or using elements in the exact same form; minor adjustments are permitted.
5. For themes that utilize background elements, ensure that the `left sidebar`, `top bar`, and `container` have background blur effects enabled: `asideBlur: true`, `headerBlur: true`, `containerBlur: true`.
6. When the layout style is set to `sidebar` (with `noneHeader: true`), the top bar is moved inside the container. In this configuration, the `left sidebar` should be made transparent with its blur effect disabled; meanwhile, the background elements should be positioned as far to the right as possible.


## Note on configuring `antdToken`
1. The component has already automatically calculated the line colors, so there is no need to set `colorBorder` or `colorBorderSecondary`.
2. Refer to the official Ant Design token configuration:[https://ant.design/docs/react/customize-theme-cn#aliastoken](https://ant.design/docs/react/customize-theme-cn#aliastoken)


## Suggestions on Details
- Do not add margins to the logo you design, and do not set its size; the component will automatically adjust the size.
- All assets should use lazy loading; `LazyImage` is recommended.
- Before designing a skin, you can install an official skin (`npx create-antd-skin <skin-name>`) to use as a reference.