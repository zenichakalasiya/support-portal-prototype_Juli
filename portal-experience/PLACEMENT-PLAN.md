# Support Portal — settings placement plan

> **REVISED after review, 11 Aug 2026.** A senior-analyst review read the
> shipping Vue source and overturned this plan's central decision. I verified
> each correction against the repo before accepting it. See §0.

## 0. Corrections from review — verified against shipping source

| # | Plan said | Truth | Evidence |
|---|---|---|---|
| 1 | Permissions are global; per-portal is an open question | **Already per-portal today.** Every portal row opens a settings drawer bound to its own `supportPortalConfigId` | `src/modules/it-infrastructure/components/support-portal-list.vue:92` — verified |
| 2 | Add an `Access rules` tab editing global state | **Trap.** State is per-portal, so the tab would mislead in the other direction | follows from #1 |
| 3 | Skip the list at n=1 | **No** — route would change meaning per instance, and the list carries the default-permissions template | — |
| 4 | "Seven fields stay" in Branding | **Five** | count of §3.1 |
| 5 | 2 permission flags missing | **6 missing + 1 invented** | `px-data.js` vs form fields |
| 6 | — | Per-portal **SSO** absent from plan: `ssoConfigId`, `enforceSsoLoginOnly` | `src/data/support-portal.js:9-10,21-22` — verified |
| 7 | 33 flat switches | **Licence-gated + parent/child reveal + cascading resets** | `support-portal-settings-form-fields.vue:3,7,19` — verified |
| 8 | Portal Delete in row menu | **Disabled in product today** | `support-portal-list.vue:105-109`, commented out — verified |

Real option sets, read from source (`support-portal-settings-form-fields.vue:624-635`):
- Requester Ticket Visibility → `my_requests` · `group_requests`
- Registration Type → `allow_everyone` · `set_of_domain`

Two things I had **invented** and have removed: an `adSelfService` permission
label, and a portal `Language` picker. Neither exists in ServiceOps.

**Revised shape:** two tabs, not three. Permissions become a section of
**Settings**, per portal, with group-level inherit from the default portal.

---


Where every existing ServiceOps setting goes, and why. Written before the build
so it can be reviewed rather than reverse-engineered.

**Sources.** Live walkthrough of `demo.motadataserviceops.com` on 11 Aug 2026
(Support Portal Settings and Branding → Details read off the running DOM), plus
`ServiceOps-Portal-Customization-Analysis/docs/01–05`.

---

## 1. What the live demo changed in my thinking

Three things I got from the running instance that the docs alone did not settle.

**1. With MSP off there is no portals list.** The demo's
`/admin/support-channels/support-portal` has **no tabs at all** — it is the
settings page, full stop. There is no "Support Portals" tab to click.

That kills the one-row list. When there is a single portal we should land
**directly on that portal**, not on a list containing one thing.

**2. Two permission flags are missing from the prototype.**
- `Allow Requester to link Asset of other Requester`
- `Allow Requester to link CI of other Requester`

**3. Two controls are not switches** and my prototype renders them as if they
were, or not at all:
- **Requester Ticket Visibility** — a multi-select (demo shows `Group Requests +1`)
- **Grace Period** — a radio (`Unlimited` / `Days`) plus a **Number of Days**
  field, on both Reopen Resolved and Reopen Closed

---

## 2. The shape

```
Support Channels ▸ Support Portal
│
├── MSP OFF  →  straight into the single portal
└── MSP ON   →  portals list  →  a portal
                                 │
                                 ├── Customization   (draft → Publish)
                                 │     Home layout · Appearance · Theme · Static pages
                                 ├── Settings        (saves immediately)
                                 └── Access rules    (global, shared by every portal)
```

`Access rules` is a tab on the portal, but it edits **global** state and says so
loudly. That is deliberate: an admin looking for "can requesters see assets"
looks at the portal, so the door must be there — but the thing behind the door
is shared, and pretending otherwise would be the worse lie.

---

## 3. Every setting, and where it lands

### 3.1 Branding → Details — 17 fields, split three ways

| # | Field | Goes to | Why |
|---|---|---|---|
| 1 | Helpdesk Name | **Stays** in Organization → Branding | Product-wide identity, used by the technician console too |
| 2 | Technician Portal Title | **Stays** | Not the requester portal |
| 3 | Support Portal Title | Portal → **Settings** | Per portal by definition |
| 4 | Login Screen Preference | **Stays** | Instance-wide auth topology (single vs separate) |
| 5 | Support Email | Portal → **Settings**, inheritable | Shown on the portal; a company portal wants its own |
| 6 | Support Contact No. | Portal → **Settings**, inheritable | Same |
| 7 | Landing Page for Guest Users | Portal → **Settings** | Home vs Login is per portal |
| 8 | Linkback URL | Portal → **Appearance**, inheritable | Where the logo click goes |
| 9 | **Greeting Message** (rich text) | Portal → **Home layout**, on the banner | It *is* the banner heading. Editing it on a different screen from the banner image is the cause of the legibility bug |
| 10 | Brand Logo | Portal → **Appearance**, inheritable | Global default, per-portal override |
| 11 | Dark theme Logo | Portal → **Appearance**, inheritable | Same |
| 12 | Favicon | Portal → **Appearance**, inheritable | Same |
| 13 | **Support Portal Banner Image** | Portal → **Home layout**, banner background | Same reason as #9 — reunited with the heading |
| 14 | Product Setup Guide Image | **Stays** | Technician onboarding |
| 15 | Enable Help For Support Portal | Portal → **Appearance** | Portal chrome |
| 16 | ↳ Help Icon · URL/Attachment · URL | Portal → **Appearance** | Sub-fields of #15 |
| 17 | Enable Help For Technician Portal | **Stays** | Not the requester portal |

**Seven fields stay** in Organization → Branding. That screen keeps a clear job:
product-wide identity and the technician console. It is no longer a place where
requester-portal settings hide.

### 3.2 Theme — per portal

17 colour controls × Light + Dark = **34 fields**, plus the four presets
(Blue Magenta · Green · Red · Orange) and the default palette.

→ Portal → **Customization → Theme**.

Per portal because the product already stores it that way: each portal carries
its own `brandingId` scoped by `companyId`.

**Typography is the honest gap** — ServiceOps has no font control anywhere,
while Freshservice ships 18 and ManageEngine 7. Not inventing one here; naming
it as a known gap.

### 3.3 Static pages — per portal

The ten auth/error pages (`page_login`, `page_forgot_password`,
`page_reset_password`, `page_otp`, `page_mfa`,
`page_requester_reset_password`, `page_requester_self_register`, `page_200`,
`page_404`, `page_500`).

→ Portal → **Customization → Static pages**, because they live under Branding,
which is already per-portal in the data model.

**The validated element contract is preserved as-is** — `script` rejected,
exactly one `form#custom_form`, each required `input#<id>` present once, inside
the form, `name === id`, correct `type`, with named errors. It is the one thing
we do that neither competitor does; it should not be replaced by a free-form
HTML box.

### 3.4 Support Portal Settings — 32 flags, **per portal**

Eight groups (Request · Service Catalog · Change · Asset · CMDB · Knowledge ·
Approval · User) → **Access & permissions**, on the portal.

Two corrections to what this section originally said, both from grepping the
shipping source rather than from the UI:

- **Not global.** `support-portal-list.vue:92` passes
  `:support-portal-settings-id="item.supportPortalConfigId"` to the settings
  drawer — these are already per-portal in the product. Making them global would
  have been a regression dressed up as a simplification. They are per-portal with
  group-level inherit instead.
- **No Digital Signature group.** `showSignatureTab` has zero hits in
  `support-portal-settings-form-fields.vue`. It was in the plan because it is in
  a competitor, which is not a reason.

Field names match the shipping source exactly, typos included —
`allowRequesterToAccestTicketApprovalTab` is spelled that way in the product, and
silently correcting it here would break the mapping for whoever wires this up.

Including the three non-switch controls the prototype currently mishandles:
- Grace Period radio + **Number of Days** on both reopen settings
- **Requester Ticket Visibility** multi-select
- Registration Type radio (`Allow everyone` / `Set of Domains`)

And the two missing flags (`link Asset of other Requester`,
`link CI of other Requester`).

**Open question for review — should these be per-portal-overridable?**
The data model allows it: each portal carries its own `supportPortalConfigId`.
Against: 33 flags × N portals is a lot of surface, and the original brief said
not to put global permissions inside a portal. My position is **global only**
for now, with the door on the portal. Flagging it rather than deciding it
silently.

---

## 4. Consequences for the build

1. **Single-portal is the default path.** MSP off → land on the portal. No list.
2. **A third tab, `Access rules`**, on the portal — global state, labelled as such.
3. **Settings tab gains** Support Portal Title, Landing Page for Guest Users.
4. **Appearance gains** Dark theme logo, Enable Help + icon + URL/attachment.
5. **Access rules gains** 2 missing flags, grace-period Days input, ticket
   visibility multi-select.
6. **Theme becomes real** — 17 × light/dark + 4 presets, no longer a stub.
7. **Static pages becomes real** — 10 pages, the element contract, named errors.

---

## 5. What I am deliberately not doing

- **No fonts.** ServiceOps has none; inventing a font picker would imply a
  capability that does not exist.
- **No per-widget translations, no authored ARIA.** Ruled out on 10 Aug 2026.
- **Not moving Helpdesk Name, Login Screen Preference, or anything
  technician-facing.** Out of scope for a requester-portal screen.
- **No search scope picker.** Portal search is knowledge-only in ServiceOps.
- **No FAQ widget.** FAQ is not an entity; the real thing is a knowledge folder.
- **No "My Team" widget.** It needs requester user-attribute gating that has no
  equivalent in the portal settings, so it would be a switch with nothing behind
  it.
- **No portal Delete.** It is commented out in `support-portal-list.vue:105-109`.
  The row menu offers Duplicate and Disable, which is what the product supports.
