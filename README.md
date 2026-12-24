# ProseID JavaScript SDK

Embed a live ProseID journey on your website. A journey runs one Policy or several: a few routing
questions can point people to the right Policies, earlier answers are carried forward, and every
completed Policy step becomes one Record. The SDK draws the journey directly in your page, inside an
isolated Shadow DOM. ProseID's server checks every answer and decides every next step; the
validation engine never ships to the browser.

Each Policy step is shown the way its publisher chose: a **form**, a one-question-at-a-time
**guided assessment**, a **determination**, or an auditable **checklist**, with an optional basic
typed signature. Calculated outcomes come from the completed Record, never from a browser preview.

## Embed a journey

1. In the ProseID workspace, open the journey and add your website under **Embed**. Websites are exact
   origins such as `https://www.example.com`; HTTPS is required except for localhost. Go live to
   publish the change.
2. Create a **Publishable** key in **Workspace → API keys**. Publishable keys begin with `proseid_pk_`
   and are safe in browser code: they only identify your organization. Never put a secret
   `proseid_sk_` key in a website; the embed API rejects it.

```html
<div id="onboarding"></div>
<script src="https://cdn.jsdelivr.net/npm/@proseid/js-sdk@0.16.0/dist/proseid.min.js"></script>
<script>
  ProseID.mountJourney('#onboarding', {
    apiKey: 'proseid_pk_YOUR_PUBLISHABLE_KEY',
    journey: 'YOUR_JOURNEY_ID',
    onRecord({ nodeId, recordId }) {
      console.log('Policy step completed', nodeId, recordId);
    },
    onComplete({ records }) {
      console.log('Journey finished with', records.length, 'Records');
    }
  });
</script>
```

As an ES module:

```bash
npm install @proseid/js-sdk
```

```js
import { mountJourney } from '@proseid/js-sdk';

const journey = mountJourney('#onboarding', {
  apiKey: 'proseid_pk_YOUR_PUBLISHABLE_KEY',
  journey: 'YOUR_JOURNEY_ID',
  appearance: { shape: 'capsule', fields: 'outlined', shell: 'card' }
});

await journey.ready;
```

The journey shows a start card first. Every start creates a run, so pass `autoStart: true` only
when the page exists to run the journey. The run is kept in the website's `localStorage`, and a
returning respondent is offered **Continue where you left off**; pass `resume: false` to turn that
off. Answers given earlier in the run are filled into later Policy steps and their questions hidden,
unless ProseID flags them.

A journey with several Policies reads as one submission. A Policy step that leads on says
**Continue** and ends on a short saved screen: the Record id, the result when the Policy has one,
what comes next and why. The finish screen lists every completed Policy with its result and Record
id. When the journey offers it, the respondent can have one email with every Record attached, from
the finish screen and, if allowed, from any step before it. A **Contact details** step asks for
name, email, phone, company and website, as the journey chooses; they are kept with the run, never in a
Record, and the email address fills in the email form.

`mountAll()` mounts every element with `data-proseid-journey="…"` and `data-proseid-key="…"`.

### What the server enforces

The renderer runs locally, but ProseID's server enforces the journey's allowed websites, the key's
organization, every routing decision, validation, the Record, its proof and delivery, and the
plan's limits. Changing the page or the request headers cannot create a Record without passing the
Policy, or move a run to a step the journey does not lead to. Each completed Policy step is billed as
one Record; starting, routing questions and messages are free.

## Events

The target element dispatches bubbling `proseid:*` custom events; the same events can be passed as
callbacks.

| Event | Callback | Detail |
| --- | --- | --- |
| `proseid:ready` | `onReady` | `{ journey }`: title, description, publisher, number of Policies |
| `proseid:start` | `onStart` | `{ runId, resumed }` |
| `proseid:step` | `onStep` | `{ type, nodeId, title }` for `question`, `contact`, `policy`, `message`, `link` and `finish` |
| `proseid:change` | `onChange` | `{ nodeId, name, value, values }` |
| `proseid:validation` | `onValidation` | `{ nodeId, valid, status, issues }` |
| `proseid:record` | `onRecord` | `{ nodeId, recordId, result }`: one Policy step completed |
| `proseid:complete` | `onComplete` | `{ runId, records }`: the journey reached its end |
| `proseid:email` | `onEmail` | `{ email, sent, finished }`: one email with the run's Records was sent |
| `proseid:language` | `onLanguage` | `{ language }` |
| `proseid:error` | `onError` | the `ProseIDError` (callback) or `{ error }` (event) |

## Appearance and branding

A live journey's theme, appearance and colors come from the journey in ProseID, so the hosted page
and your embed start from the same look. You can still adjust your mount within bounds:

```js
mountJourney('#onboarding', {
  apiKey: 'proseid_pk_YOUR_PUBLISHABLE_KEY',
  journey: 'YOUR_JOURNEY_ID',
  appearance: {
    shape: 'rigid',       // soft | capsule | rigid
    fields: 'underline',  // outlined | underline
    shell: 'flat',        // card | flat
    density: 'compact'    // comfortable | compact
  },
  colors: { accent: '#e23d19', canvas: '#f7f5f1' },
  branding: { logoUrl: 'https://example.com/brand.svg', logoAlt: 'Example' }
});
```

Themes are `light`, `charcoal`, `midnight` and `forest`. Color tokens are `accent`, `accentInk`,
`canvas`, `surface`, `ink`, `copy`, `muted`, `rule`, `success`, `successTint`, `submitInk` and
`skeletonGlow`; every value must be exactly `#RRGGBB`, and anything else is ignored. `logoUrl`
accepts HTTPS images (HTTP on localhost) and falls back to the organization's logo. Raw HTML, SVG
markup and arbitrary CSS are not accepted. `THEME_NAMES` and `COLOR_TOKEN_NAMES` list the accepted
names. Buttons and other filled accent surfaces that carry text use a deeper shade of `accent`, so
`submitInk` keeps AA contrast whatever accent you pick.

The renderer uses ProseID's typefaces (Onest, Funnel Display and JetBrains Mono) when the page
loads them, as ProseID's own pages do, and system faces otherwise.

ProseID attribution is set on the journey: `full`, `compact` or `hidden`. Hiding it needs the Team
plan or above; on other plans ProseID shows `compact` instead. The `branding.proseid` mount option is
only a loading-time preference.

## Language

English and Swedish are bundled. A Policy step is shown in the respondent's chosen language, or in
its Policy's own language until they pick one. The choice is saved in the browser as
`proseid_language` and recorded with each Record. Pass `locale` to force one. Policy-authored
labels and choices are not translated by the SDK. The element you mount into gets a matching `lang`
attribute while the step or journey is shown. `messages` rewords the SDK's own copy; to reword an
error, pass `messages: { errors: { rate_limited: '…' } }` and the other errors keep their copy.

A request to ProseID that takes longer than 15 seconds is given up with the error code `timeout`,
and the respondent is asked to try again.

## Test your integration

`mountTest` shows ProseID's built-in test Policy with every field type, real remote validation and
one conditional field. It needs only a publishable key; nothing is saved, delivered or billed.

```js
import { mountTest } from '@proseid/js-sdk';

const test = mountTest('#sdk-test', {
  apiKey: 'proseid_pk_YOUR_PUBLISHABLE_KEY',
  appearance: 'underline'
});

await test.ready;
```

## Advanced: a host transport

`mountStep(target, { transport })` shows one Policy step through your own transport. ProseID's own
hosted journey page uses it. A transport provides `manifest()`, `validate()`, `complete()` and,
optionally, `emailReceipt()`; see `StepTransport` and `StepManifest` in `index.d.ts`.

Inside a journey, set `manifest.step.continues` when the step leads on (its button then says
**Continue**) and return `handoff: { next: { title } | null, because: { label, value } | null }` from
`complete()`. The step then ends on the short saved screen instead of the completion view and never
offers the per-Record email; its Continue button calls `onContinue({ nodeId, recordId })` and
dispatches `proseid:continue`. `next: null` means the run finished on this step: show your finish
screen from `onComplete`.

When the respondent reached the step by pressing something on your page, call `step.focus()` once
`step.ready` resolves: keyboard and screen reader users then start at the step's heading. Leave it out
when the page itself opens on the step.

## Content Security Policy

Allow the ProseID API in `connect-src`. If you load the bundle from jsDelivr, allow it in
`script-src`. Styles live inside the Shadow DOM; hosts with a strict `style-src` can pass their CSP
nonce as the `nonce` option.

```text
connect-src 'self' https://proseid.com;
script-src 'self' https://cdn.jsdelivr.net;
```

## Local development

```bash
npm install
npm test
npm run build
```

Serve `examples/basic` over HTTP, add its exact localhost origin to the journey's websites and go
live, then set your publishable key and journey ID in the example. `examples/test` needs only a
publishable key. `examples/preview` renders every experience from local manifests without a server.

## License

Apache-2.0. You may use, modify, and redistribute the SDK, including in commercial products, subject to the license's notice requirements. The license does not grant rights to ProseID names or trademarks. Using the SDK does not grant access to the ProseID service without a valid publishable key and an allowed website origin.
