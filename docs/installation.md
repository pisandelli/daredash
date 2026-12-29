# Installation and Configuration

This guide is for application developers adopting DareDash in a Nuxt project. Use it to get the module running quickly, understand the available options, and confirm what DareDash adds to your app.

Next step after this guide: [Layout Primitives](./layout.md)

## 1. Install the module

DareDash requires Nuxt 4.7.1 or later within Nuxt 4. Existing projects on
Nuxt 4.3–4.6 must upgrade Nuxt before updating DareDash.

```bash
pnpm add @pisandelli/daredash
```

This installs DareDash and its runtime package dependencies. You do not need to separately add `@nuxt/fonts`, `@nuxt/icon`, or `@vee-validate/nuxt` in the usual case.

DareDash does not install Zod or `@vee-validate/zod`. If your application uses
them directly, declare them in your own dependencies and choose versions that
are compatible with each other. The bundled form wrappers use vee-validate 4.

Nuxt DevTools is optional and is no longer bundled with Nuxt 4.7. Install
`@nuxt/devtools@^4` as a development dependency to use the Studio dock. The
`/studio` route remains available without DevTools.

### Upgrading from an earlier DareDash version

1. Upgrade the application to Nuxt 4.7.1 or later in the Nuxt 4 series, and
   update Vue to a version accepted by Nuxt.
2. Install `@nuxt/devtools@^4` as a development dependency if you use the
   Studio dock; otherwise open `/studio` directly.
3. Declare any schema libraries and adapters used by your application directly.
   In particular, `@vee-validate/zod` 4 requires Zod 3, while the fix for
   [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)
   starts with Zod 4.6.6. Do not force an incompatible Zod 4 override under
   the v4 adapter; select a compatible validation approach for your application.

You can also use a local module path while developing inside a monorepo.

## 2. Register DareDash in `nuxt.config.ts`

Add `@pisandelli/daredash` to the Nuxt `modules` array.

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    [
      '@pisandelli/daredash',
      {
        prefix: 'dd',
        debug: false
      }
    ]
  ]
})
```

## 3. Available module options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `tokens` | `string` | `./runtime/assets/styles/tokens/default-theme` | Path to a token JSON file or a directory of token files. Consumer paths are resolved from the app `rootDir`. |
| `prefix` | `string` | `'dd'` | Prefix used for registered components and generated CSS variables. |
| `debug` | `boolean` | `false` | Enables internal build-time debug logs. |

### Example with custom tokens

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    [
      '@pisandelli/daredash',
      {
        tokens: './app/assets/tokens/custom-theme.tokens.json',
        prefix: 'dd'
      }
    ]
  ]
})
```

If you change `prefix`, restart the Nuxt dev server so component registration and CSS variable generation are rebuilt with the new names.

## 4. Token sources

DareDash accepts either:

- a single `.json` token file
- or a directory containing multiple `.json` token files

Example:

```json
{
  "color": {
    "primary": {
      "$value": {
        "syntax": "<color>",
        "inherits": true,
        "initial-value": "#0090ea"
      }
    },
    "text": {
      "$value": "{color.primary}"
    }
  }
}
```

If you point `tokens` to a directory, the module recursively reads `.json` files and merges them into the final token graph.

Custom token files are merged over DareDash's built-in `default-theme`, so you can safely provide only the overrides you want to change.

The built-in palette includes both semantic ramps such as `color.primary.*` and `color.secondary.*`, plus a dedicated neutral ramp at `color.gray.50` through `color.gray.950`. Neutral aliases like `color.light-gray`, `color.dark-gray`, `color.darker-gray`, `color.border.default`, and `color.border-hover` inherit from that gray scale.

Example:

```json
{
  "button": {
    "border-radius": {
      "$value": "999px"
    }
  }
}
```

In this case, DareDash keeps the rest of the default token graph and only overrides `button.border-radius`.

## 5. What DareDash adds to your app

When enabled, the module:

- auto-registers all public components
- injects the global reset stylesheet
- processes tokens into CSS custom properties and theme layers
- auto-imports runtime composables
- registers the internal `/studio` route
- adds a Studio dock when Nuxt DevTools 4 is installed

You do not need to manually import the reset in `app.vue`.

## 6. Runtime dependencies used by the module

The module configures and depends on:

- `@nuxt/fonts`
- `@nuxt/icon`
- `@vee-validate/nuxt`

These are shipped as DareDash runtime dependencies and registered through `moduleDependencies`, so icons, fonts, and validation wrappers are available out of the box.

In most apps, no extra installation step is required unless you intentionally want to pin or override those packages yourself.

## 7. Icon configuration

DareDash uses `@nuxt/icon` and reads icon names from `appConfig.daredash.icons`.

Common documented keys include:

- `success`
- `error`
- `warning`
- `info`
- `toastClose`
- `selectArrow`
- `modalClose`
- `menuCollapse`
- `menuExpand`

Additional runtime keys are also used by some components, so keep icon naming centralized in `app.config.ts` when you customize the library.

Example:

```ts
// app.config.ts
export default defineAppConfig({
  daredash: {
    icons: {
      modalClose: 'mdi:close',
      selectArrow: 'mdi:chevron-down',
      menuCollapse: 'mdi:chevron-left',
      menuExpand: 'mdi:chevron-right'
    }
  }
})
```

## 8. Studio

Studio is available at:

- `/studio`
- and as a dedicated dock when Nuxt DevTools 4 is installed

Studio is useful for:

- previewing components
- inspecting token-driven behavior
- iterating on theme values
- exporting token overrides

You do not need Studio to use DareDash, but it becomes very valuable once you start customizing the design system.

## 9. First render sanity check

Once the module is installed, this should work without extra component imports:

```vue
<template>
  <dd-stack compact>
    <dd-button primary>Save</dd-button>
    <dd-alert info title="Ready">DareDash is active.</dd-alert>
  </dd-stack>
</template>
```

If the prefix is still `dd`, the component tags and CSS variable names will be generated accordingly.
