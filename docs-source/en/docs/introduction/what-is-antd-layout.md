---
title: What is AntdLayout?
author: zhouwenqi
description: antd-layout @adminui-dev/antd-layout is a frontend layout component built on top of ant-design and react-router. It is fully open-source, offering flexible and diverse layout styles, along with support for custom theme skins. It is especially suitable for admin panels and web dashboard projects with personalized UI requirements.
category: Introduction
---

# What is AntdLayout?

AntdLayout `@adminui-dev/antd-layout` is a frontend layout component built on top of [ant-design](https://ant.design/) and [react-router](https://reactrouter.com/). It is fully open-source and provides flexible, diverse layout styles, along with support for custom theme skins. It is particularly well-suited for admin panels and web dashboard projects that require a high degree of customization. Hereafter referred to as `antd-layout`:

🎉 [Live Demo](https://demo.adminui.dev)

## Layout Component

In frontend frameworks, layout pages (components) are typically located in the `src/layouts` directory. `antd-layout` is added to layout files as a component. Through configuration options, it enables all pages in the project to present rich and dynamic styles, offering a high level of flexibility.

### Features

- Supports multiple layout modes and detailed property controls  
- Supports dynamic monochrome theme switching  
- Supports custom theme skins  
- Supports i18n internationalization  
- Control over brand size and color depth  
- Fine-grained control over user avatar positioning  
- Detailed control over icons down to basic UI components  

### Powered by `CLI` Tools
- [`adminui-cli`](https://github.com/zhouwenqi/adminui-cli) – A non-interactive CLI designed for rapidly scaffolding web frontends, specifically tailored for AI large language model (LLM) integrations.
- [`create-antd-layout`](https://github.com/zhouwenqi/create-antd-layout) – A tool for quickly scaffolding and initializing web frontends using templates of various scales.
- [`create-antd-skin`](https://github.com/zhouwenqi/create-antd-skin) – Provides a diverse range of system themes (skins) for web projects built with `adminui-dev/antd-layout`.

## Tech Stack

- node.js (22+)  
- react (19.2+)  
- react-intl (8.0)  
- react-router (7.11)  
- ant-design (6.1.1)  
- vite (7.0+)  

## Use Cases

- Single-page admin dashboards  
- Dashboard projects with highly customized UI  
- SaaS management systems  
- Systems developed based on the [ant-design](https://ant.design/) ecosystem  

## Not Suitable For

- Projects requiring server-side rendering (SSR)  
- Projects requiring full static site generation  
- End-user-oriented free layout platforms
