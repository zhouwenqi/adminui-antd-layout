# adminui-antd-layout Project Development Guide
> This document provides project context and development guidelines for AI programming assistants.

## Project Information
- A React layout component library based on `ant-design`, published as the npm package `@adminui-dev/antd-layout`.
- Designed exclusively for Single-Page Application (SPA) architectures.
- Developed using TypeScript and React.
- Supports configuration for various layout styles, theme colors, menu presentation modes, and internationalization. - Supports the use of multiple layout configurations within a single project.
- Supports a Design Token-based theming system (via custom skins).
- Supports custom theme skins.
- Provides a wide range of pre-built, customizable system skins.

### Project Structure
```
adminui-antd-layout/
├── .agents/                           # Examples, LLM context files, and skills
│   ├── examples/                      # Examples
│   │   ├── 01-minimal-shell/          # Minimal implementation example
│   │   ├── 02-multipage-icon/         # Multi-page and icon usage demo
│   │   ├── 03-i18n/                   # Internationalization (i18n) example
│   │   ├── 04-page-container/         # Example of using consistent container components
│   │   └── components/                # Shared components used in the examples
│   ├── skills/                        # Skills
│   │   └── antd-layout-config/        # Basic configuration skill
│   ├── llms-full-en.txt               # English llms-full.txt
│   ├── llms-full-cn.txt               # Chinese llms-full.txt
│   ├── llms-full.txt                     # English and Chinese llms-full.txt
│   └── llms.txt                            # llms.txt
├── src/                               # Source code
│   ├── components/                    # Core components
│   │   ├── AntdLayout/                # All core components
│   │   ├── typings.ts                 # Type definitions
│   │   └── index.ts                   # Exports for components and methods
│   └── index.ts                       # Main entry point for exporting components, types, and methods
├── tests/                             # Testing tools and shared tests
├── docs-source/                       # Detailed documentation
├── README-zh_CN.md                    # Changelog (Chinese)
└── README-en_US.md                    # Changelog (English)
```

## Layout Configuration Specification
Use `LayoutConfig` as the primary method for configuring layout appearance. For more granular control, you can define custom skins (`ThemeSkin.antdToken`) using Design Tokens that are fully compatible with the official `ant-design` specification. ### Internationalization Standards
- `antd-layout` follows the internationalization (i18n) standards established by [`ant-design`](https://github.com/ant-design/).
- Whenever a new language is added, its data must be merged with the i18n data provided by the `ant-design` components and then re-imported. For specific implementation details, please refer to the `03-i18n` example.

## Guidelines for Using Container Components
Most pages should be wrapped in a `<Container />` component. For special cases—such as pages that do not require a unified block layout or those that are entirely custom—the container component may be omitted. If you use a custom title within a container component, please hide the component's default title by setting the layout configuration `hideTitle: true`. Or, use `<Container hideTitle={true} />` to hide the title only on the current page.
- In container components, the title, breadcrumb menu, and footer are displayed by default.
- The `stretch` property of a container is only effective when `mode="pane"` is set.
> For further details, please refer to:[https://adminui.dev/en/docs/guide/container/](https://adminui.dev/en/docs/guide/container/)