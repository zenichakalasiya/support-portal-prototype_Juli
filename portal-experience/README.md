# Support Portal

`Admin ▸ Support Channels ▸ Support Portal` — `#/admin/support-portal`

One door to everything about the requester-facing portal: the portals list, and
each portal's Customization and Settings — including the access rules, which are
per portal in ServiceOps and stay that way here.

Grounded in three live walkthroughs in the sibling analysis folders
(`ServiceOps-`, `Freshservice-`, `ManageEngine-Portal-Customization-Analysis`).

---

## The two doors are now one

Before this, the admin overview offered:

- **Organization ▸ Support Portal Customization**
- **Support Channels ▸ Support Portal**

Two entries, overlapping scope. In the real product it is worse: portal identity
in one place, colours in another, login-page HTML in a third, requester
permissions in a fourth, and a per-portal drawer duplicating the first three.

Now `Organization ▸ Account & Branding` covers **the agent console only**, and
everything requester-facing lives under Support Channels. The word *Branding* is
never reused — the portal group is called **Appearance**, so no admin has to
remember which Branding screen they wanted.

---

## Screen 1 — the portals list

| Column | Notes |
|---|---|
| Portal name | with a **Default** badge |
| Company | hidden entirely when multi-company is off |
| URL | opens the live portal |
| **Status** | reads as an audit line: *Published · 2 days ago by Juli Gopani*, or *Draft · never published*, plus **Unpublished changes** when a draft exists |
| Enabled | off-limits on the default portal, with a tooltip saying why |

Row actions: Customize · Preview · Portal settings · Duplicate layout · Reset
layout to default. **No Delete** — ServiceOps does not delete portals today (the
button is commented out in `support-portal-list.vue`), and adding it would need
an answer for that company's existing requesters and tickets. The default portal
cannot be disabled and its URL is read-only: it is the fallback every requester
lands on.

**Status is the new column that matters.** Nothing in the product today tells
you when a portal last changed or who changed it.

### Single-company plan

**One portal, and you land straight on it.** The list still exists as a
breadcrumb target — so the route keeps one meaning on every instance and
multi-company stays discoverable — but nobody is shown a one-row table on the
way in.

The only differences: no Company column, no *Create portal*, and the Company
field disabled with a line explaining what multi-company does. Nothing is hidden
or re-arranged, so the two plans are not two products.

---

## Access & permissions live on the portal

The ~33 requester permissions are **per portal**, not global. That is how
ServiceOps already works: every portal row opens a settings drawer bound to its
own `supportPortalConfigId`
(`src/modules/it-infrastructure/components/support-portal-list.vue:92`), writing
`PATCH /supportPortalConfig/{id}`. Making them global would have removed a
capability MSP customers have today.

They are a **section of Settings**, not a third tab. A tab inside a portal that
edits shared state reads as portal-scoped no matter what the banner says.

**Inheritance is group-level.** Each of the nine sections either inherits the
default portal's rules or is overridden for this portal — one toggle per
section, not 33. Reverting copies the default's values back.

The flags are not flat switches, and the screen reproduces that:

- **Licence-gated groups** — Request, Service Catalog, Change, Asset and CMDB
  only render when the module is licensed.
- **Parent/child reveal** — *Allow Guest Requester to Report a Request* is
  disabled until *Allow Requester to create Incident* is on, and so on for the
  asset/CI link chains, grace periods and registration type.
- **Cascading resets** — turning a parent off forces its children off and says
  so, matching the shipping form's `handle…Change` behaviour.

Non-switch controls are rendered as what they are: Grace Period is a radio plus
a **Number of Days** field; **Requester Ticket Visibility** is a multi-select
(`my_requests` · `group_requests`); **Registration Type** is a radio that
reveals a domain list.

A **search box** sits above them, as it does in the product — 33 flags need it.

## Screen 2 — a portal

Header: portal name, publish status with who and when, Cancel, Publish.
Two tabs: **Customization** and **Settings**.

**Publish appears only on Customization.** Customization edits a draft and goes
live deliberately; Settings save as you change them and say so. A Publish button
that sometimes publishes nothing teaches people to distrust it.

Customization has a page switcher:

| Page | What it holds |
|---|---|
| Home layout | the canvas |
| Appearance | Brand Logo, Dark theme Logo, Favicon, Linkback URL and the Help block (enable, icon, URL or attachment) — each inheriting the organisation default |
| Theme | the 17 colour controls x Light and Dark, plus the four shipped presets |
| Static pages | the ten validated auth and error pages |

### Theme

Per portal, because `themeColorPalette` sits on the branding record and branding
is portal-scoped via `brandingId`. The **Technician Portal Theme stays** in
Organization > Branding — it is not a requester surface.

Typography is the honest gap: ServiceOps has no font control anywhere, while
Freshservice ships 18 and ManageEngine 7. Not invented here.

### Static pages, and the gate that makes them safe

The ten page types with their required element ids, and the **validated element
contract preserved as-is** — `<script>` rejected, exactly one
`form#custom_form`, each required input present once, inside the form, with
`name` equal to `id` and the right `type`, and errors that name the element.
Neither competitor validates custom HTML at all.

The seven pre-auth pages are **gated**. A portal only gets its own login page
when it has a hostname of its own *and* Login Screen Preference is not
*Single Login Screen* — otherwise portal resolution has nothing to work with and
a per-portal login page is undefined by construction. When gated, the editor is
locked and says which condition failed and where the real page is edited.

---

## The inheritance rule

Every portal-level field either **inherits** a global default or **overrides**
it. The tag says which, live, as you type.

Overriding never severs the link: the inherited value is still there and
*Revert to inherited* restores it in one click. An admin can always undo a local
change without having to know what the global value used to be — which is the
whole safety property. A one-way override is a support-ticket generator.

---

## Why the canvas has one panel, not two

The first cut put a widget palette on the left and a properties panel on the
right. With the app rail and the admin settings nav already there, that was
**four vertical strips before the page you are editing** — and the page ended up
narrower than the chrome around it, which is the one thing a layout editor
cannot afford.

So:

- **One side panel.** It shows the widget palette at rest, and the selected
  thing's settings once you click something, with a `‹ Widgets` link back.
  Clicking anything on the canvas opens that same panel — never a second one.
- **The admin settings nav steps aside** while the Home layout is open, and
  comes straight back on every other screen. The header's `‹ Support Portal`
  link is the way out.

Canvas width went from ~750px to ~1250px on a 1600px screen.

Everything on the canvas answers to a click: a block selects itself, the hero
selects itself, and anywhere else in a section — its padding, the gap between
columns, its toolbar — selects the section.

## The portal chrome is the real one

The header and left rail are reproduced from the live requester portal, icon for
icon: the collapse control and logo on the left; Ask AI, `+`, text size, chat,
notifications, shortcuts, home, help and the avatar on the right; and the
eight-destination rail down the side.

It is drawn faithfully because the canvas should be a preview of the portal, not
an impression of one. Two things about it *are* the admin's to arrange, and both
are canvas gestures:

- **Order.** Drag any rail icon to reorder the rail; drag anything in the top bar
  — the logo included — to reorder the bar. Arrow buttons in the panel do the
  same thing for anyone who would rather not drag.
- **Visibility.** Hide an item from its row in the panel. The logo is the one
  exception: a portal with no logo slot has nothing to brand, so its hide button
  is disabled rather than absent, which says *deliberately not allowed* instead
  of leaving the admin hunting for it.

Reordering is **confined to the strip it started in**. A rail icon dragged over
the page body finds no drop target and springs back; so does a top-bar action
dragged onto the rail. There is nowhere else on the page these belong, and a
drop line that appears where a thing cannot land is a lie.

The bar keeps its logo-left / actions-right reading through a flexible gap that
rides immediately behind the logo. Move the logo and the gap moves with it, so
the split follows the admin's intent rather than fighting it. That gap is also
why there is no separate "logo position" control: dragging already says it, and
two controls for one outcome is the two-doors problem in miniature.

Chrome changes go through the **draft**, exactly as layout edits do. Reorder the
rail and the badge reads *Unpublished changes*; Cancel discards it, Publish ships
it, Ctrl+Z steps back through it. Anything that skipped the draft would survive
Cancel while claiming to be unpublished.

## The Home layout canvas

The governing rule, held strictly:

> **Where** a block sits and **how big** it is → a gesture on the canvas
> **What** it shows → the panel on the right

So there is no width, height, spacing or alignment field anywhere in the right
panel. If one seems necessary, the canvas is missing a handle.

| Gesture | Result | Live readout |
|---|---|---|
| Drag a block's side handle | width | `35%  ·  snapping` |
| Drag its bottom edge | height | `64px` |
| Drag a splitter between columns | re-splits the row | **the whole row** — `55% : 45%` |
| Drag a section's top/bottom edge | padding | `Top padding 48px` |
| Drag the grip | moves anywhere, any column or section | blue drop-line |
| Double-click text | edits in place | floating format bar |

Widths snap to 5% steps so things line up by default; **hold Alt** for fine
control. Showing the *whole row* while splitting — not one number — is what
makes the ratio readable.

Each block's floating toolbar sits **fully above** the block (measured: a 5px
gap, never overlapping), because a bar that covers a short text block swallows
the clicks meant for it. It carries: grip · align left/centre/right · jump to
the section this sits in · content settings · duplicate · delete.

Sections carry their own toolbar: move up · move down · duplicate · delete ·
background swatch.

Between every section is an **Add section** pill. It inserts a section in place
and immediately asks for a shape: 1, 2, 3, 4 columns — plus **70/30** and
**30/70**, because asymmetric layouts are the common real case and every
competitor forces equal columns. The choice is only a starting point; the
splitters work from that moment on.

---

## The widgets

Only things ServiceOps actually renders today
(`support-portal/views/landing.vue`). Nothing invented.

The test for Live data is narrow and deliberate: **`landing.vue` renders it on
the home page today.** Not "the API could return it", not "the rail links to
it", not "a competitor has one".

**Live data** — My Open Requests · Pending Approvals · My Assets · My CIs ·
Announcements · Most Read Knowledge · Contact Us · Featured Services · Feedback

**Actions** — New Incident · Request Service · AD Self Service · Knowledge ·
Button · Count tile

**Content** — Text · Image · Card · FAQ · Table

An earlier review talked me into five more — My Changes, My Tasks, Most Helpful,
Top Searched Terms, Knowledge by Folder — and they have been removed. Each is a
real *page* in the portal, but none is a home-page card, so every one of them
would have been a palette entry with no renderer behind it. **Service
Categories** was worse: it was never anything at all, just the
`serviceCategoryName()` helper that prints the subtitle under a featured
service. **Feedback** went the other way — `FeedbackCard` has always been on the
landing page and the palette had simply missed it.

Other notes:

- **FAQ is authored, not fetched.** ServiceOps has no FAQ entity. What an admin
  wants here is to write the six questions the service desk answers every week,
  so that is what it is: an accordion of authored Q&A, filed under Content where
  nothing is claimed about a data source. Anything needing review or versioning
  belongs in a knowledge article instead.
- **Button absorbed Quick Link and Icon Action.** Those are styles of button,
  not separate widget types.
- **My Open Requests** is gated on the Request module, not on `createIncident` —
  a requester who cannot raise a ticket can still have tickets.

### When a static Table earns its place

Table is authored text in a grid. It binds to nothing, so it is right only when
the content is **stable, short, and not already an entity in ServiceOps**:

| Good use | Why a table and not something else |
|---|---|
| Escalation matrix — tier, contact, response time | Three columns of fixed text that changes twice a year. A knowledge article buries it a click away. |
| Support hours by region | Genuinely tabular; prose makes the reader do the work. |
| Severity definitions (P1–P4) | A shared reference the whole page is written against. |
| Who to contact for which system | Short, stable, and wanted at a glance on the home page. |

Do **not** reach for it when:

- **The data already exists as records** — requests, assets, approvals, services.
  Use the live widget; a hand-typed copy is stale the day after it is typed.
- **It is longer than about ten rows.** Past that it wants search, sorting and
  paging, which means it wants to be a knowledge article or a real list page.
- **It needs to differ per requester.** A static table is the same for everyone.
- **It changes more than a couple of times a year.** Every edit is a portal
  republish; that belongs in knowledge where it can be edited and approved.

The size cap is 10×10 for the same reason. It is not a technical limit — it is
the point past which a static table is the wrong tool, so the picker stops there
rather than letting an admin build something that will not survive contact with
real content.

Sample data is the live instance's: `INC-187`, `AST-13`, `KB-4 How to Reset Your
Password`, 15 open requests, 12 pending approvals, 2 assets, and **My CIs at 0
rendering “No Data Found”** — the real empty state, not invented rows.

### Permission gating — the part that beats both competitors

Most of these widgets depend on something being switched on, and there are three
different somethings — which is why the block says which one it is rather than a
generic "unavailable":

| Gate | Who can change it | Example |
|---|---|---|
| **Permission** | the admin, right here | *Allow Requester to Access My Assets* |
| **Module licence** | the instance's licence | Change, Project, CMDB |
| **Feature licence** | the account team | Project Requester licence |

Only the first is actionable in this screen, so only the first gets a *Open that
setting* link. The other two say plainly who to talk to instead of sending the
admin looking for a switch that is not theirs.

When a gate is closed:

- the palette item is **greyed with a lock** and names the setting it needs,
  with a link straight to it;
- any block already placed is **loudly flagged on the canvas** — *“Hidden from
  requesters — needs Allow Requester to Access My Assets”* — with the same link;
- turning a setting off warns you which portals it affects, with **Undo**.

It is never silently missing from the palette, and never placeable-then-
invisible. Freshservice lets you configure a block and then warns it *“may not
appear for you”*; we prevent the situation instead.

Singleton widgets show **Placed** and grey out once used. Text, Image, Card,
Table, Button and Count tile are freely reusable.

### The banner is four things, not one

The banner reads as one block but an admin edits its parts separately, so each
part is separately selectable: the **heading**, the **sub-heading**, the **search
bar**, and the **banner itself** (background, height, padding). Clicking the
search bar opens *Search preferences* — placeholder, type-ahead suggestions, and
whether the bar appears at all.

The search panel has a **Scope** of Knowledge or All. Knowledge is the default
and the honest one: `landing.vue` routes the banner search to `all-articles`, so
knowledge is all it reaches today. Choosing All shows a warning saying so — the
endpoint that spans knowledge and requests does not exist yet, and the setting is
there because that is where this is going, not because it works now. Saying that
in the panel is better than either hiding the option or shipping a box that
quietly searches less than it claims.

---

## Backgrounds, and the "whole page" scope

Every background — a section's or the banner's — is the same model: **None /
Colour / Image**, an overlay slider, and one decision that matters:

> **Apply to:  This section  |  Whole page**

*Whole page* is not a flag. It **moves the background onto the page**, behind
every section, and the section stops painting its own — so a client who wants
their company artwork across the entire portal sets it once instead of on every
band. The section's toolbar shows a `page background` tag so it is obvious where
that artwork is coming from.

Flipping back to *This section* brings it home and restores the page's own
colour. The choice is never one-way.

The contrast guard follows the same resolution: if the banner has pushed its
background to the page, the guard judges the heading against the **page's**
background, because that is what is really behind it.

## The banner is a section

It is selected, moved and given a background with the same controls as any
other section — its toolbar carries move up, move down, background and settings,
and its bottom edge drags to set its height (`Banner height 314px`).

It omits **duplicate** and **delete**: nothing in the palette can put a banner
back, so a one-way door there would be a trap.

Older drafts are migrated on load — the banner is folded into the sections list
and bare colour backgrounds are widened into the new model, so no saved layout
is lost to the schema change.

## The hero, and the two live bugs

The banner is a real section that owns everything about itself: background
image, **full-bleed toggle**, overlay strength, heading colour, height, inline
greeting, and the search bar.

A live **contrast readout** sits next to the heading colour. It computes the
real backdrop — the artwork's average luminance blended with the overlay — and
warns below 4.5:1. It is a warning, not a block: a stylised look can be worth
the trade-off, but it is impossible to walk past.

**The demo is seeded broken on purpose**: dark navy `#12344d` on the dark
network banner, no overlay — **1.3:1**, exactly the client ticket. The canvas
shows a warning flag; the panel offers **Fix it**; one click takes it to
**17.2:1**. That single interaction is the clearest statement of why this
project exists.

The full-bleed toggle is the second live ticket, fixed in the same place.

---

## What the default layout is

Banner → a row of four action cards (New Incident, Request Service, AD Self
Service, Knowledge) → a **70/30** split with My Open Requests, Pending
Approvals, My Assets and My CIs stacked on the left, and Announcements, Most
Read Knowledge and Contact Us stacked on the right.

That is what ServiceOps ships today. **Nothing changes until an admin chooses
to change it**, and *Reset layout to default* puts it back.

---

## Files

```
portal-experience/
  px-data.js              permissions, widget catalogue, sample records,
                          banner art + contrast maths, seed portals & layout
  px-canvas.js            widget renderers, canvas, gesture engine
  px-panels.js            right panel (content only), palette, form controls
  px-screens.js           list, portal shell, Settings, Appearance, Global
  portal-experience.js    state, routing, draft/publish, undo, keyboard
  portal-experience.css   styling, scoped under `.px`
```

Wired in with three additive edits: script tags in `index.html`, one route
branch in `js/app.js`, and the two admin tiles in `js/data.js` collapsed to one.
Reuses the admin's own classes (`.adm-h1`, `.adm-sub`, `.adm-card2`,
`.bsch-sw`, `.bsch-modal`) rather than re-cutting them.

Keyboard: `Ctrl/⌘+Z` undo · `Ctrl/⌘+Shift+Z` redo · `Delete` remove selection ·
`Esc` deselect. Inert while typing.

---

## Deliberately not built

- **Per-widget translations** and **authored ARIA attributes** — Freshservice has
  both; ruled out of scope on 10 Aug 2026.
- **Fonts**, **navigation editor**, **starting templates** — real gaps named in
  the four-way analysis, not part of this brief.
