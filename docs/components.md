# UI Components

This is the human-facing component reference for DareDash. It is written for application developers using the library in Nuxt projects and focuses on real usage, supported props, meaningful attrs, and composition patterns without repeating the full internal reference style used for AI.

All examples assume the default `dd` prefix and use `kebab-case` tags.

## 1. Reading this reference

Use this file in three ways:

- scan the category sections when choosing the right component
- read the component tables when checking props, emits, and slots
- cross-reference [Layout Primitives](./layout.md) when the question is structural rather than interactive

For deeper theming and token behavior, continue to [Features, Tokens, and Theming](./features.md).

Attributes shown below are boolean visual or structural attributes, so write them without a value (for example, `<dd-progress success large />`). Only use attributes listed for that component; a boolean attribute is forwarded to the rendered element, but affects its appearance only when the component implements it.

### Visual attribute index

Use this index to find component-specific boolean attributes quickly. Props such as `disabled`, `loading`, and `vertical` remain documented in their component sections because they control behavior as well as presentation.

| Component | Supported visual attributes |
| :--- | :--- |
| `dd-button` | `primary`, `success`, `warning`, `danger`, `info`, `ghost`, `outline`, `full`, `icon-right`, `icon-only`, `tiny`, `small`, `large`, `xlarge` |
| `dd-card` | `canvas`, `subtle`, `elevated`, `flat`, `noborder`, `scroll`, `success`, `warning`, `danger`, `info` |
| `dd-badge` | `primary`, `success`, `warning`, `danger`, `info` |
| `dd-avatar` | `square`, `random`, `online`, `offline`, `busy`, `away`, `small`, `large`, `xlarge` |
| `dd-avatar-group` | `square`, `small`, `large`, `xlarge` |
| `dd-alert` | `primary`, `success`, `warning`, `danger`, `error`, `info` |
| `dd-progress` | `primary`, `success`, `warning`, `danger`, `info`, `tiny`, `small`, `large`, `xlarge` |
| `dd-input` | `error`, `warning`, `success`, `danger`, `small`, `large`, `no-message` |
| `dd-textarea`, `dd-select` | `error`, `warning`, `success`, `no-message` (`dd-select` also supports `small`, `large`) |
| `dd-checkbox`, `dd-radio` | `error`, `warning` |
| `dd-toggle` | `primary`, `success`, `warning`, `danger`, `info`, `small`, `large`, `xlarge` |
| `dd-accordion` | `primary`, `success`, `warning`, `danger`, `info` |
| `dd-input-search` | `success`, `danger`, `neutral`, `no-button`, `icon-right`, `small`, `large` |
| `dd-tabs` | `small`, `large` |
| `dd-tab` | `primary`, `success`, `warning`, `danger`, `info`, `small`, `large` |
| `dd-table` | `large`, `comfortable`, `compact`, `striped`, `striped-odd`, `loading-overlay` |
| `dd-pagination` | `small`, `compact`, `simple` |

## 2. Primitives

### Button (`<dd-button>`)

Use `dd-button` for actions, links, and compact call-to-action patterns.

```vue
<template>
  <dd-cluster>
    <dd-button primary icon="lucide:plus">New</dd-button>
    <dd-button outline href="/docs">Docs</dd-button>
  </dd-cluster>
</template>
```

#### Props

| Prop | Type | Description |
| :--- | :--- | :--- |
| `color` | `string` | Direct custom color override. |
| `textColor` | `string` | Direct custom foreground override for this instance. |
| `icon` | `string` | Left-side icon name. |
| `to` | `string \| object` | Renders the button as a Nuxt link. |
| `href` | `string` | Renders the button as an href-driven link. |

#### Common attrs

- semantic attrs such as `primary`, `success`, `warning`, `danger`, `info`
- visual attrs such as `ghost`, `outline`, `full`, `icon-right`, `icon-only`
- size attrs such as `tiny`, `small`, `large`, `xlarge`

Use semantic attrs for status and intent first. Reserve `color` for arbitrary one-off overrides.

When `color` is used on its own, the button still follows the themed foreground token, which can default to `contrast-color({button.base-color})`. Add `textColor` only when a specific instance needs an explicit foreground instead of the theme decision.

Disabled visuals are tokenized through `button.disabled.background-color` and `button.disabled.color`, so light and dark themes can restyle passive buttons without component-level overrides.

### Card (`<dd-card>`)

Use `dd-card` to group related content with optional header and footer regions.

```vue
<template>
  <dd-card>
    <template #header>Account</template>
    <p>Detailed content goes here.</p>
    <template #footer>
      <dd-button primary>Save</dd-button>
    </template>
  </dd-card>
</template>
```

#### Slots

- `header`
- `default`
- `footer`

#### Attributes

| Attribute | Effect |
| --- | --- |
| `elevated` | Uses the `surface-elevated` background and the stronger `card.elevated.box-shadow` shadow. Use for highlighted or floating content. |
| `subtle` | Uses the recessed `surface-subtle` background. |
| `canvas` | Uses the base `canvas` background. |
| `flat` | Removes the border radius and shadow. |
| `noborder` | Removes the border and shadow. |
| `scroll` | Makes only the default-slot body scroll when the card has a constrained height; header and footer remain visible. |
| `success`, `warning`, `danger`, `info` | Applies the corresponding semantic state surface, foreground, and borders. |

Cards have a light default shadow (`card.box-shadow`). There is no `shadow="…"` attribute: use `elevated` for the built-in stronger elevation, or customize the `card.box-shadow` and `card.elevated.box-shadow` theme tokens. See [Surface Hierarchy](./features.md#surface-hierarchy-depth--visual-layering) for guidance on choosing `canvas`, `subtle`, default, and `elevated` surfaces.

Consumer classes passed to `dd-card` are preserved on the card root and can be used as local visual hooks.

Use `scroll` when a card must fit in a constrained vertical area. The card (or a flex ancestor) must have a bounded height and `min-block-size: 0`; the card keeps its clipping behavior while only the default-slot body receives vertical scrolling.

```vue
<template>
  <dd-card scroll class="activity-card">
    <template #header>Activity</template>
    <activity-list :items="items" />
    <template #footer>
      <dd-button primary>View all</dd-button>
    </template>
  </dd-card>
</template>

<style scoped>
.activity-card {
  block-size: 24rem;
}
</style>
```

### Badge (`<dd-badge>`)

Use `dd-badge` for short status labels, counts, or metadata.

```vue
<template>
  <dd-cluster>
    <dd-badge>New</dd-badge>
    <dd-badge success>Done</dd-badge>
    <dd-badge danger icon="lucide:x">Failed</dd-badge>
  </dd-cluster>
</template>
```

#### Props

| Prop | Type | Description |
| :--- | :--- | :--- |
| `icon` | `string` | Optional icon. |
| `color` | `string` | Direct custom background/base color override. |
| `textColor` | `string` | Optional direct foreground color override. |

#### Common attrs

- semantic attrs such as `primary`, `success`, `warning`, `danger`, `info`

Badges stay soft by default, but the dark theme boosts contrast automatically so neutral badges remain readable on darker surfaces. When `color` is used for an arbitrary custom badge color, the badge uses that color as its instance background/base and derives the foreground automatically for readability, similar to filled buttons. Use `textColor` only when you intentionally want to override that automatic contrast.

### Notification Trigger (`<dd-notification-trigger>`)

Use `dd-notification-trigger` for an icon-only notification button with a detached count badge.

```vue
<template>
  <dd-notification-trigger ghost :count="unreadCount" label="Open notifications" />
</template>
```

#### Props

| Prop | Type | Description |
| :--- | :--- | :--- |
| `count` | `number` | Numeric badge count. |
| `max` | `number` | Maximum value before rendering `max+`. |
| `icon` | `string` | Optional icon override. Defaults to the global `notification` icon. |
| `label` | `string` | Accessible button label. |
| `show-zero` | `boolean` | Shows a zero badge when `count` is 0. |
| `to` | `string or object` | Route target for the underlying button. |
| `href` | `string` | Href target for the underlying button. |

Button visual attrs such as `ghost`, `outline`, `primary`, `small`, and `large` are forwarded to the inner `dd-button`, keeping the count outside the button content so the button shape does not change. The numeric count is rendered with local CSS, not `dd-badge`, so it stays solid and round for single digits while wider values such as `99+` expand only as needed. Customize it with `notification-trigger.badge.base-color`, `notification-trigger.badge.color`, `notification-trigger.badge.border-radius`, and related placement tokens.

### Avatar (`<dd-avatar>` and `<dd-avatar-group>`)

Displays profile images or initials.

```vue
<template>
  <dd-avatar-group :limit="3">
    <dd-avatar src="https://example.com/photo1.jpg" alt="Maria Souza" />
    <dd-avatar alt="Joao Dias" />
    <dd-avatar alt="Ana Lima" random />
    <dd-avatar alt="Extra User" />
  </dd-avatar-group>
</template>
```

#### `dd-avatar` props

| Prop | Type | Description |
| :--- | :--- | :--- |
| `src` | `string` | Avatar image URL. |
| `alt` | `string` | Accessible label and initials source. |

#### Common attrs

- `square`
- `online`
- `offline`
- `busy`
- `away`
- `random`
- size attrs: `small`, `large`, `xlarge`

#### `dd-avatar-group` props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `limit` | `number` | `5` | Maximum number of rendered avatar children. |

### Alert (`<dd-alert>`)

Use `dd-alert` for inline contextual messages.

```vue
<template>
  <dd-alert title="Attention" warning closable>
    Your session will expire in 5 minutes.
  </dd-alert>
</template>
```

#### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `modelValue` | `boolean` | `true` | Controls visibility. |
| `color` | `string` | `undefined` | Direct custom alert color. |
| `title` | `string` | `undefined` | Alert title. |
| `closable` | `boolean` | `true` | Enables close button. |
| `icon` | `boolean \| string` | `false` | Shows a default or custom icon. |

#### Emits

- `update:modelValue`
- `close`

#### Common attrs

- semantic intent: `primary`, `success`, `warning`, `danger`, `error`, `info`

The semantic attribute selects the alert's base color. `color` takes precedence when a one-off custom color is needed.

#### Slots

- `title`
- `default`

### Progress (`<dd-progress>`)

Linear progress bar with optional label and tooltip slot.

```vue
<template>
  <dd-progress :value="50" :max="100" label="Upload" />
</template>
```

#### Props

| Prop | Type | Default |
| :--- | :--- | :--- |
| `value` | `number` | `undefined` |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `color` | `string` | `undefined` |
| `ranges` | `ProgressRange[]` | `undefined` |
| `label` | `string` | `undefined` |
| `indeterminate` | `boolean` | `false` |

#### Slots

- `label`
- `tooltip` with `{ percentage }`

#### Common attrs

- semantic indicator color: `primary`, `success`, `warning`, `danger`, `info`
- size: `tiny`, `small`, `large`, `xlarge`

`color` overrides a semantic indicator color for the instance; a matching entry in `ranges` takes precedence over both.

### Loading (`<dd-loading>`)

Loading indicator for explicit waiting states.

```vue
<template>
  <dd-loading label="Loading data" />
</template>
```

#### Props

| Prop | Type | Default |
| :--- | :--- | :--- |
| `label` | `string` | `'Loading...'` |
| `icon` | `string` | `'svg-spinners:gooey-balls-2'` |

#### Slots

- `default`

### Skeleton (`<dd-skeleton>`)

Decorative placeholder for loading layouts before the real content is ready.

```vue
<template>
  <dd-stack compact>
    <dd-skeleton width="12rem" />
    <dd-skeleton width="100%" height="6rem" />
    <dd-cluster>
      <dd-skeleton circle width="3rem" />
      <dd-stack compact style="flex: 1;">
        <dd-skeleton width="10rem" />
        <dd-skeleton width="70%" />
      </dd-stack>
    </dd-cluster>
  </dd-stack>
</template>
```

#### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `width` | `string` | `undefined` | Optional inline size override. |
| `height` | `string` | `undefined` | Optional block size override. |
| `radius` | `string` | `undefined` | Optional border radius override. |
| `circle` | `boolean` | `false` | Forces a circular placeholder. |
| `animated` | `boolean` | `true` | Enables or disables the shimmer effect. |

#### Common attrs

- `aria-hidden`

`dd-skeleton` is decorative by default and renders with `aria-hidden="true"` unless you explicitly override it.

### Breadcrumb (`<dd-breadcrumb>`)

Breadcrumb navigation trail for contextual hierarchy.

```vue
<template>
  <dd-breadcrumb
    :config="{
      routes: [
        { label: 'Home', to: '/' },
        { label: 'Docs', to: '/docs' },
        { label: 'Components' }
      ]
    }"
  />
</template>
```

#### Props

| Prop | Type | Description |
| :--- | :--- | :--- |
| `config` | `BreadcrumbConfig` | Contains `routes` and optional `separator`. |

`separator` is an optional icon name override for the separator glyph. If omitted, DareDash uses `appConfig.daredash.icons.breadcrumbSeparator`, which falls back to the same icon used by `menuExpand`.

## 3. Form primitives

These components are best when you want direct control over state without `vee-validate` wrappers.

`dd-input`, `dd-textarea`, and `dd-select` share the same field shell structure, so labels, controls, counters, and helper or error messages align consistently across simple fields and validated wrappers.

### Input (`<dd-input>`)

Styled text input for short values.

```vue
<template>
  <dd-input
    v-model="email"
    name="email"
    type="email"
    label="Email"
    icon="lucide:mail"
  />
</template>
```

#### Main props

- `name`
- `label`
- `type`
- `id`
- `placeholder`
- `icon`
- `icon-right`
- `model-value`
- `is-invalid`
- `error-message`

#### Common attrs

- `error`
- `warning`
- `success`
- `danger`
- `small`
- `large`
- `no-message`

Disabled inputs follow the same shared field tokens as textareas and selects, which keeps light and dark themes aligned across the full form primitive set.
- standard native attrs such as `required` and `disabled`

Use `no-message` for compact filter/search rows where the reserved helper/error area would disrupt alignment.

Required fields render a dedicated required marker inside the shared field shell. Its color is controlled by `input.required-marker.color` and is shared by `dd-input`, `dd-textarea`, `dd-select`, and their VeeValidate wrappers.

### Textarea (`<dd-textarea>`)

Multiline field for longer text.

```vue
<template>
  <dd-textarea
    v-model="bio"
    name="bio"
    label="Bio"
    :rows="4"
    :max-length="280"
  />
</template>
```

#### Main props

- `name`
- `label`
- `id`
- `placeholder`
- `model-value`
- `max-length`
- `rows`
- `is-invalid`
- `error-message`
- `use-validation`

#### Common attrs

- `error`
- `warning`
- `success`
- `no-message`

### Select (`<dd-select>`)

Styled native select for a single choice from a closed list.

```vue
<template>
  <dd-select
    v-model="status"
    label="Status"
    :options="statusOptions"
  />
</template>
```

#### Main props

- `name`
- `label`
- `id`
- `options`
- `placeholder`
- `model-value`
- `is-invalid`
- `error-message`

#### Common attrs

- `error`
- `warning`
- `success`
- `small`
- `large`
- `no-message`

### Checkbox (`<dd-checkbox>`), Radio (`<dd-radio>`), and Toggle (`<dd-toggle>`)

Use these for boolean or mutually exclusive choices.

```vue
<template>
  <dd-stack compact>
    <dd-checkbox v-model="accepted">I accept the terms</dd-checkbox>
    <dd-radio v-model="plan" name="plan" value="pro">Pro</dd-radio>
    <dd-toggle v-model="enabled" label="Enable notifications" />
  </dd-stack>
</template>
```

Common supported behavior across these controls includes:

- labels or default slot content
- `disabled` handling
- `error` and `warning`-style messaging where relevant
- standard `v-model`-driven usage

#### `dd-checkbox` highlights

- props: `name`, `value`, `id`, `label`, `warning`, `disabled`, `model-value`, `is-invalid`, `error-message`
- emits: `update:modelValue`
- supports default slot content instead of `label`

#### `dd-radio` highlights

- props: `name`, `value`, `id`, `label`, `warning`, `disabled`, `model-value`, `is-invalid`, `error-message`
- emits: `update:modelValue`
- `value` is required
- checked and disabled dots are driven by tokens and CSS, not hardcoded SVG fills

#### `dd-toggle` highlights

- props: `name`, `value`, `id`, `label`, `disabled`, `loading`, `model-value`
- emits: `update:modelValue`
- slots: `default`, `checked`, `unchecked`
- semantic attrs: `primary`, `success`, `warning`, `danger`, `info`
- size attrs: `small`, `large`, `xlarge`

### InputSearch (`<dd-input-search>`)

Search input with an embedded action button, or with a non-interactive search icon inside the field.

```vue
<template>
  <dd-input-search v-model="query" @search="runSearch" />
  <dd-input-search v-model="query" no-button placeholder="Search clients" />
  <dd-input-search v-model="query" no-button icon-right large />
</template>
```

#### Props

- `name`
- `id`
- `placeholder`
- `model-value`
- `button-label`
- `button-icon`
- `loading`

#### Emits

- `update:modelValue`
- `search`

Semantic button intent is driven by attrs on the component, not by a generic variant prop.

`primary` is the default search-button intent. Use `success`, `danger`, or `neutral` to change it; `disabled` disables both the input and search button.

Use `no-button` for the compact search-field variation. It removes the action button and renders the configured search icon inside the input; the icon is leading by default and `icon-right` places it after the text. This variation supports the same `small` and `large` input sizes as the default field. Pressing Enter continues to emit `search`.

### InputGroup (`<dd-input-group>`)

Use `dd-input-group` when multiple fields or controls should read as a single grouped input surface.

```vue
<template>
  <dd-input-group label="Website" pre="https://" post=".com">
    <dd-input />
  </dd-input-group>
</template>
```

#### Props

- `label`
- `id`
- `pre`
- `post`
- `error-message`
- `warning-message`

#### Slots

- `default`
- `pre`
- `post`

#### Common attrs

- `error`
- `warning`
- `success`

### FormLabel (`<dd-form-label>`)

Use `dd-form-label` when you need a standalone label primitive outside the integrated field components.

It renders a native `<label>` and is most useful in custom form compositions where `dd-input` or `dd-select` labels are not enough on their own.

## 4. Form wrappers (`vee-validate`)

Use the `Form*` surface when the page already relies on `vee-validate` and you want DareDash to stay aligned with that validation flow.

These wrappers use vee-validate 4. DareDash does not provide a schema library or
the Zod adapter: install and manage those separately if your application uses
them, and check their compatibility with vee-validate 4.

Main wrappers:

- `dd-form-input`
- `dd-form-textarea`
- `dd-form-select`
- `dd-form-checkbox`
- `dd-form-radio`
- `dd-form-toggle`

These wrappers are intentionally thin. Their role is to connect the corresponding primitive to `vee-validate`, not to invent a second visual system.

## 5. Widgets

### Accordion (`<dd-accordion>` and `<dd-accordion-group>`)

Use accordions for reveal/hide patterns that stay in the same scroll flow.

```vue
<template>
  <dd-accordion-group>
    <dd-accordion title="Details">
      Content
    </dd-accordion>
  </dd-accordion-group>
</template>
```

`dd-accordion` props:

- `title`
- `icon`
- `accent-color`
- `default-open`

`dd-accordion-group` props:

- `multiple`
- `accent-color`

When `default-open` is used inside `dd-accordion-group`, the group honors that initial open state. With the default `multiple=false`, only the first `default-open` item stays open on first render.

`accent-color` accepts a CSS color or one of `primary`, `success`, `warning`, `danger`, or `info`. Those semantic names can also be passed as boolean attributes directly to an individual `dd-accordion`.

### Modal (`<dd-modal>`)

Use `dd-modal` for focused, blocking tasks.

```vue
<template>
  <dd-modal :open="open" title="Confirm" @update:open="open = $event">
    <p>Are you sure?</p>
    <template #footer>
      <dd-cluster end>
        <dd-button ghost @click="open = false">Cancel</dd-button>
        <dd-button danger>Delete</dd-button>
      </dd-cluster>
    </template>
  </dd-modal>
</template>
```

#### Props

- `open`
- `title`
- `close-on-backdrop`

#### Emits

- `close`
- `update:open`

#### Slots

- `default`
- `footer`

There is no `header` slot on `dd-modal`.

### Drawer (`<dd-drawer>`)

Use `dd-drawer` for side details, filters, and secondary flows.

```vue
<template>
  <dd-drawer :open="open" position="left">
    <template #header>Filters</template>
    <p>Drawer content.</p>
  </dd-drawer>
</template>
```

#### Props

- `open`
- `title`
- `close-on-backdrop`
- `position`

#### Emits

- `close`
- `update:open`

#### Slots

- `header`
- `default`
- `footer`

### Tabs (`<dd-tabs>` family)

Use tabs when the page needs peer views in the same context.

```vue
<template>
  <dd-tabs v-model="tab">
    <dd-tab-list>
      <dd-tab value="account">Account</dd-tab>
      <dd-tab value="security">Security</dd-tab>
    </dd-tab-list>

    <dd-tab-panels>
      <dd-tab-panel value="account">Account content</dd-tab-panel>
      <dd-tab-panel value="security">Security content</dd-tab-panel>
    </dd-tab-panels>
  </dd-tabs>
</template>
```

Important pieces:

- `dd-tabs`
  - props: `model-value`, `vertical`, `manual-activation`, `indicator`
  - emits: `update:modelValue`, `close`
- `dd-tab-list`
  - slots: `default`, `prefix`, `suffix`
- `dd-tab`
  - props: `value`, `disabled`, `loading`, `closable`, `icon`, `to`, `href`
  - semantic attrs: `primary`, `success`, `warning`, `danger`, `info`
- `dd-tabs` and `dd-tab`
  - size attrs: `small`, `large`
- `dd-tab-panel`
  - prop: `value`

### Table (`<dd-table>`)

Use `dd-table` for straightforward tabular data with built-in loading, empty, and error states.

```vue
<template>
  <dd-table :columns="columns" :data="rows">
    <template #cell-status="{ row }">
      <dd-badge :success="row.status === 'active'" :warning="row.status !== 'active'">
        {{ row.status }}
      </dd-badge>
    </template>
  </dd-table>
</template>
```

Set `sortable: true` on a column to enable built-in click sorting for that column.

#### Main props

- `columns`
- `data`
- `row-key`
- `row-class`
- `row-attrs`
- `loading`
- `is-invalid`
- `error-message`
- `messages`
- `icons`

#### Slots

- `empty`
- `loading`
- `error`
- `header-${column.key}`
- `cell-${column.key}`

#### Common attrs

- `large`
- `comfortable` (same preset used by default)
- `compact`
- `striped`
- `striped-odd`

#### Row Styling

The base `<tr>` background is controlled by `table.row.background-color`. Striped and hover states still use `table.row-striped.background-color` and `table.row-hover.background-color`.

Use `row-class` or `row-attrs` for semantic row styling without relying on structural selectors:

```vue
<template>
  <dd-table
    :columns="columns"
    :data="rows"
    :row-class="rowClass"
    :row-attrs="rowAttrs"
  />
</template>

<script setup>
const rowClass = row => ({
  readRow: row.isRead,
  openRow: row.status === 'OPEN'
})

const rowAttrs = row => ({
  class: row.isRead ? 'mutedRow' : undefined,
  'data-state': row.status
})
</script>
```

`row-class` and `row-attrs.class` support the same formats as Vue `:class` (`string`, array, or object) and are applied directly to the data row `<tr>`.

The row `<tr>` can also receive semantic attrs through `row-attrs`, such as `data-success`, `data-warning`, `data-danger`, or `data-info`, which now map to the reusable `state.*` surface tokens for real row highlighting without local color composition.

#### State Customization

Use `messages` to override the built-in copy for `empty`, `loading`, `updating`, and `error` states without replacing the full layout. Use `icons` to override the built-in `empty`, `loading`, and `error` icons.

When `loading` is `true` and the table already has rows, the component keeps the current body visible and renders a centered loading overlay on top of it. That overlay uses the existing `dd-loading` API internally, so only one loading message is rendered.

For semantic highlights across tables, cards, list items, or timelines, prefer the global state surface tokens instead of app-level `color-mix(...)` hacks:

- `state.success.surface`
- `state.success.surface-hover`
- `state.success.border`
- `state.success.on-surface`
- `state.warning.surface`
- `state.warning.surface-hover`
- `state.warning.border`
- `state.warning.on-surface`
- `state.danger.surface`
- `state.danger.surface-hover`
- `state.danger.border`
- `state.danger.on-surface`
- `state.info.surface`
- `state.info.surface-hover`
- `state.info.border`
- `state.info.on-surface`

These tokens are already used by `dd-card` and can also be used by `dd-table` rows via `row-attrs` semantic data attrs, which makes them a safe baseline for real container-state UI.

#### Density presets

`dd-table` supports three density presets inspired by mailbox-style data views:

- `large`
- `comfortable`
- `compact`

When no density attr is provided, the table uses the `comfortable` token set by default.

### Pagination (`<dd-pagination>`)

Use `dd-pagination` for paginated lists and tables.

```vue
<template>
  <dd-pagination v-model="page" :total="120" :page-size="10" />
</template>
```

#### Props

- `disabled`
- `total`
- `model-value`
- `page-size`
- `sibling-count`

#### Emits

- `update:modelValue`

#### Common attrs

- `small`
- `compact`
- `simple`

### Popover (`<dd-popover>`)

Use `dd-popover` for compact contextual content.

```vue
<template>
  <dd-popover trigger="click">
    <dd-button>More</dd-button>
    <template #content>
      Actions
    </template>
  </dd-popover>
</template>
```

#### Props

- `title`
- `trigger`
- `placement`
- `offset`
- `on-close`

#### Slots

- `default`
- `header`
- `content`

### Date Range (`<dd-date-range>`)

Use `dd-date-range` to select a custom date interval from any trigger. Its default slot is the trigger, so it can wrap a button, a page heading control, or a fully custom element. `initial-date` keeps the displayed calendar aligned with external period navigation whenever the popover opens.

```vue
<script setup lang="ts">
const range = ref({ start: '2026-08-01', end: '2026-08-31' })
</script>

<template>
  <dd-date-range
    v-model="range"
    initial-date="2026-08-01"
    locale="pt-BR"
    :year-range="30"
  >
    <dd-button outline>Agosto 2026</dd-button>
  </dd-date-range>
</template>
```

#### Props

- `model-value` — `{ start: string, end: string }` using ISO `YYYY-MM-DD` dates
- `initial-date` — ISO date used to open the calendar at the currently visible period
- `locale` — BCP 47 locale used for labels and date formatting; defaults to the browser/user locale
- `week-starts-on` — first weekday, from `0` (Sunday) to `6` (Saturday); defaults to the locale convention
- `year-range` — number of years before and after the displayed year in the native scrollable menu (defaults to `30`)
- `presets` — optional preset list; pass `false` to hide the preset column
- `disabled`

#### Selection behavior

- The trigger is the default slot and may contain any interactive element.
- The picker shows two consecutive months. The selected start and end dates use the accent color; intermediate days use `date-range.range-background` and `date-range.range-color`.
- The light theme defaults the trail to `color.primary.50`; Dark and Darker use `color.primary.200` for stronger separation. Hover background and text are independently tokenized.
- When an endpoint appears again as an outside day in the adjacent month, it remains part of the trail instead of rendering a duplicate endpoint highlight.
- `model-value` remains ISO for reliable application state; labels, weekday order and built-in preset copy follow `locale` (or the browser locale by default).
- Calendar month headings use a plain `Month Year` format (for example, `agosto 2026`) without locale connector words.
- Once a date is selected, the helper displays the localized selected date; completed intervals display `start – end` instead of the initial instruction.
- The range between years is symmetric: `year-range="10"` yields 21 options, from 10 years before through 10 years after the displayed year.

#### Emits

- `update:modelValue`
- `confirm`
- `reset`

#### Slots

- `default` — arbitrary trigger content

The built-in presets include the last 7, 30 and 90 days; this month, last month and this year; plus the next 7, 30 and 90 days.

### Menu (`<dd-menu>`)

Use `dd-menu` for hierarchical, persistent navigation.

```vue
<template>
  <dd-menu :items="menuItems" collapsible />
</template>
```

#### Main props

- `items`
- `orientation`
- `collapsible`
- `collapsed`
- `toggle-button`
- `active-key`
- `max-height`
- `max-width`

#### Emits

- `update:collapsed`
- `select`

Nested indentation is controlled through theming, not through a prop-level API.

When `active-key` or route detection resolves to a nested item, `dd-menu` automatically expands the active parent group and keeps only the relevant active branch expanded.

### Anchor (`<dd-anchor>`)

Use `dd-anchor` for long-document section navigation.

```vue
<template>
  <dd-anchor
    :items="[
      { key: 'intro', href: '#intro', title: 'Introduction' },
      { key: 'api', href: '#api', title: 'API' }
    ]"
  />
</template>
```

#### Props

- `items`
- `horizontal`
- `offset`
- `affix`
- `container`

#### Emits

- `click`
- `change`

## 6. Feedback and notifications

### Toaster (`<dd-toaster>` and `useToaster`)

Use one global `dd-toaster` in the application tree and call `useToaster()` where transient feedback is needed.

```vue
<template>
  <dd-toaster />
</template>

<script setup lang="ts">
const { showToast } = useToaster()

function save() {
  showToast('Record saved.', { type: 'success', title: 'Success' })
}
</script>
```

#### Toast defaults

- `type: 'info'`
- `position: 'top-right'`
- `duration: 5000`

`dd-toaster` renders through `Teleport`, but it mirrors the nearest `data-theme` host so scoped light and dark themes continue to apply to toast surfaces correctly.
