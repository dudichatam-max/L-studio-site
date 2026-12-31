# Editing L Studio from your phone

## The editor

Open <https://l-studio.studio/admin/> (Sveltia CMS). The interface follows the phone's language.

Sign in once per device with **Sign In with Token**: create a [fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new) with access to `dudichatam-max/L-studio-site` only and the repository permission **Contents: Read and write**, then paste it. It stays in that browser. Do not send it to anyone or commit it.

Saving commits to `main`, and the GitHub Action publishes the site. A language picker at the top of each form switches between Hebrew, English, Russian and Arabic. Cards in a list (an update, a question, a guide step) are added, removed and reordered in Hebrew, and the change applies to all four languages. An image changed in Hebrew follows in every language that used the same file.

## Where the content lives

`content/` is the only source for site copy and image choices. `content.json`, `client/public/content.json` and `client/src/generated/images.json` are built from it by `pnpm content` and are not committed. Older sections below that mention `content.json`, `languages.*`, `updatesFallback.json`, `shared/pro-copy.json`, `shared/sound-guide.json`, `shared/seo.ts` copy, or image paths and video ids written inside `.tsx` files describe the previous layout: edit the matching file in `content/` instead.

When you add or rename a key in `content/`, declare it in `scripts/cms-schema.ts`, run `pnpm cms:config`, and run `pnpm check:cms`. A key the editor does not declare can be lost on save.

### User guide (`/guide`)

Long guide copy lives under `languages.*.guide`. The page has nine top-level topics in `groups[]`: Getting started, Sound, Pad, Drum, Loop, Mic, Analog Mixer, Mastering, and Settings and sessions (since 1.12, see "Site 1.12" at the end). Every group and section is written as `steps[]` (short steps with a crop under each); `body`/`media`/`images` are the older form. Each group has a `body`, a `media` image, `sections[]` for its subtopics, `tipsBeginner` (exactly 3 strings), and `tipAdvanced` (1 string). The side menu (a collapsible bar on phones) lists the topics only. The active topic opens its subtopics. See the 2026-10-16 note below. Write Hebrew first, then the same facts in English, Russian, and Arabic. Keep all four languages in sync. Say what a tap, a drag, or a long-press does. Do not write that a control is or is not a button. The only source for behavior is the code of `dudichatam-max/L-studio` branch `google-play-pro`: the control map at commit `468c5bce` (1.07) plus the 1.08 changes at merge commit `6fc86da`. If the map does not say what a control does, leave that sentence out. Optional `media` paths are relative to the site root. Every published group and section needs a real cropped app photo. Do not invent images. Crop off the clock, battery, signal, and Android navigation bar. Do not cut off labels. Do not use an em dash. Do not call L Studio a DAW. Do not add a download link or a ZIP link. There is no Redo control. Do not add one. Back is on Mic and Loop only. A tap restores the most recently cleared take on that screen. It does not change screens. It is enabled only when a restore slot exists. LIVE still allows Back when that slot exists. Optional `images` adds more real screenshots after `media`. Each still sits in the same 1px gold border (radius 10px). The image uses `object-fit: contain` so the whole photo stays visible. On a narrow screen the photo moves under the text at full column width. Do not add an empty border. The guide page has no illustration video. Homepage Shorts, Exclusive, and Updates keep their own videos.

Home feature tabs (David 2026-10-08): the Play with Sound menu uses the Google Play store screenshots under `assets/play/` (and the same files in `client/public/assets/play/`): Sound `01-sound-fx`, Loop `12-looper-8-colours`, Drum `04-drum-machine`, Pad `05-live-pad`, Mic `07-mic-fx`. These are the recommended Play set. Keep the full store frame with its headline. Alts live in `playShotAlt` in `client/src/pages/Home.tsx`. Bump `PLAY_SHOT_VER` when you replace a file.

Leave `assets/mic-window.jpg` in git when another page still uses it. Do not replace the Updates stills in `assets/updates/` unless the app screen they show has changed. `looper-back.jpg` now shows the 1.08 Loop screen. Guide images are the approved posters (`assets/posters/`) and David's real phone shots under `assets/guide/` (and the same files in `client/public/assets/guide/`), each in 4 files: `NAME.jpg` and `NAME.webp` at 720 px and `NAME-w360.jpg` and `NAME-w360.webp` at 360 px. The guide uses `lyrics-phone`, `settings-phone`, `drum-samples-phone`, `voice-phone`, `custom-frequency-phone` (source: `l-studio-team-docs/assets/guide-1.10-shots/`, 720 wide, bars already cropped) and, from David's 2026-10-16 batch (`full-1..11.png`, 720x1640, cropped here to y 78..1550 for full screens or to the dialog plus a margin for short dialogs), `page-name-phone`, `pattern-repeats-phone`, `scales-phone`, `presets-phone`, `load-console-phone`, `drum-fx-phone`, `looper-fx-phone`, and `mic-fx-phone`. Crop the status bar (top 78 px) and the Android navigation bar (below y 1550). Never draw or edit the UI. Do not redraw them. Do not mix styles on one page. The 1080x1920 test-environment captures (`ui-1.10-final`) are not real screenshots and must not be used. The older device shots in `ui-1.10-20261013/14` show an older layout and are not used. Sections without a real image keep their text and show no placeholder; the open list is `guide-audit/missing-real-shots.md` in the team workspace. There is no mic page 1/2 section. There is no Redo image. Whoever buys Pro also gets the Exclusive pack at no extra cost, and there is no download button. Do not add a ZIP link.

Nav labels for the guide live under `languages.*.nav.guide`.

### Factory 64 presets (`/factory-64`)

Detail copy for the synth preset pages lives under `languages.*.factory64`.

- Synth preset pages: `pages[]` (BLACK WELL … SPIKES). Preset **names** stay in English; translate descriptions only.
- Listening note: `listenNote` (headphones / suitable speakers for low frequencies).
- Cover: `assets/factory-64-cover.png` (+ `.webp`). Show full portrait art (`object-fit: contain`), do not square-crop.
- Pack posters: `assets/factory/01-black-well.jpg` through `08-spikes.jpg`, each with a `.webp` companion. Each poster sits above its preset page. Show the full landscape art (`object-fit: contain`). Do not crop the title or logo.

### Factory drums (`/factory-64/drums`)

Drum kit copy lives under `languages.*.factoryDrums` (section title, intro, eight kit bodies, tech lines, closing, styles heading, demo label). Kit **titles** stay branded English (`RAP 90'`, `HIP-HOP 2000s`, `SOFT INDIE`, `PSY PROGRESSIVE ROCK`, `BERLIN 90s TECHNO`, `TRIBAL AMBIENT TRANCE`, `GOA TRANCE`, `EXPERIMENTAL`). Tech lines stay English. Each kit lists exactly 8 English style names in `kits[].styles`. Keep those names identical in Hebrew, English, Russian, and Arabic. Do not invent style names. `stylesHeading` and `demoLabel` use the same translations as Exclusive (Styles / סגנונות / Стили / الأساليب and Demo video / סרטון הדגמה / Демо-видео / فيديو العرض). YouTube Short demos are not wired yet. To attach one later, add a YouTube Short id in `STYLE_DEMOS` in `client/src/pages/FactoryDrums.tsx`, keyed as `kitId::Style Name`, the same click-to-expand pattern as Exclusive. Style names stay English.

Posters: `assets/drums/01-rap-90.jpg` through `08-experimental.jpg`, each with a `.webp` companion. Show the full poster (`object-fit: contain`). Do not use `factory-64-drum-kits`.

### Exclusive (`/exclusive`)

Drum packs live under `languages.*.exclusive`. This page is not Factory Drums: it shows the eleven Exclusive packs. Pack **names**, English taglines, style names, and the BPM / channels / styles line stay in English. Translate the nav label (`languages.*.nav.exclusive` and `exclusive.navLabel`, keep them the same), the page title, intro, styles heading, the pack badge, the demo label (`demoLabel`), and the homepage CTA (`homeTitle`, `homeBody`, `homeCta`). Bone March (Victory Peak), Deep Roots (Healing Journey), and Twisted Spores (Kreepy Bastard) each have a collapsed YouTube Short on the page. Deep Ocean and Organic Steps have no Short. Style names stay English. Do not commit video files, and do not add prices, a buy button, a download button, or a download label. The Deep Ocean Pro ZIP is reference only (`https://github.com/dudichatam-max/L-studio-drum-kits/releases/download/drum-kit-deep-ocean-v2/Deep-Ocean-v2.zip`). The Kreepy Bastard Pro ZIP is reference only (`https://github.com/dudichatam-max/L-studio-drum-kits/releases/download/drum-kit-kreepy-bastard-v2/Kreepy-Bastard-v2.zip`). Do not put those links, or any other ZIP link, on the Exclusive page. Whoever buys Pro also gets the Exclusive pack at no extra cost, and there is no download button. Do not say Exclusive is a separate purchase. Every pack card uses the included badge (`comingSoon`: Included with Pro / כלול ב Pro / Входит в Pro / مع Pro). There is no download link on `/exclusive`.

Posters: `assets/exclusive/09-afro-techno.jpg`, `10-victory-peak.jpg`, `11-healing-journey.jpg`, `12-deep-ocean.jpg`, `13-kreepy-bastard.jpg`, `14-brazilian-trap.jpg`, `15-lofi-desert.jpg`, `16-middle-tech.jpg`, `17-organic-steps.jpg`, `18-ithaca-road.jpg`, and `19-ithaca-remains.jpg`, each with a `.webp` companion. Show the full landscape art (`object-fit: contain`). Do not crop the title or logo. The homepage teaser uses one fan, `assets/exclusive/exclusive-hero-homepage-fan.jpg` (and `.webp`), not a grid of thumbs.

Tester signup is closed (David 2026-10-08): all 44 spots are taken. The homepage has no signup form and does not call the Railway signup API. `languages.*.tester` holds the closed copy: `kicker`, `title`, `body`, `status` ("Tester signup is closed. All 44 spots are taken."), `spotsLabel` (taken), `spotsStatus` (the ribbon's right-hand text), `imageAlt`, and `freeAccess` (the chip under the copy). `languages.*.launch` holds the launch note: `headline` ("Coming soon to Google Play."), `price` ("L Studio Pro, $8.", written 8$ in Hebrew and Arabic), and `note` (both together). David set the $8 price, one-time payment. Do not add a Google Play link until the public listing exists. Do not write a launch month or an exact launch day (David 2026-10-16): the site says "coming soon" only (HE בקרוב, RU скоро, AR قريباً).

The spot meters, the slim Early Access ribbon under the header, the closed Early Access section (`#early-access`) and the tester line in the hero offer box were removed from the homepage (David, 2026-10-21). `languages.*.tester` stays only because `tester.localAudio` is still used in the architecture block; `earlyAccess` in `content.json` is no longer read by the homepage.

Keep all four languages in sync. Home Factory Pack uses `languages.*.factoryPack.detailCta` (link to `/factory-64`), `languages.*.factoryPack.drumsCta` (link to `/factory-64/drums`). Factory Pack has no early-access button. The homepage Exclusive banner uses `languages.*.exclusive.homeTitle`, `homeBody`, `homeCta` (link to `/exclusive`), and `homeImageAlt`. The copy counts eleven Exclusive packs and says whoever buys Pro also gets the Exclusive pack free, at no extra cost, and there is no download button. The fan image stays the current nine-poster fan until a new fan exists. The `/exclusive` page lists the eleven live packs. The homepage Factory Pack cover is `assets/factory-pack-box.jpg` and `assets/factory-pack-box.webp` (1120×740, cache-bust query `?v=108-packs`). It shows the three official pack covers from the app's Pro welcome screens, in the app's order: Factory 64 (`factory64_promo`), Drum Kits (`drum_kits_promo`), Exclusive (`exclusive_unlock_promo`), from `app/src/main/res/drawable/` in the app repo. Its alt text is `languages.*.factoryPack.coverAlt`. The Early Access poster is `assets/factory-pack-hero-v4.png`. When you replace either image, change the filename or the query so phones do not keep the previous file. Hidden for now (2026-10-09, until a new video with the new interface exists): the hero app screenshot (`assets/hero/app-looper-420.webp`, `app-looper-720.webp`, `app-looper-720.jpg`), the "Meet L-studio" section with the intro Short (YouTube `a2CGFDQkZ80`, poster `assets/meet-short-poster.*`), the hero primary button (`languages.*.hero.ctaPrimary`) and the header button (`languages.*.nav.cta`), which both linked to `/#meet`. The files and the copy (`languages.*.meet`: kicker, title, body, videoTitle) stay in place. To bring them back, set `SHOW_HERO_SHOT` and/or `SHOW_MEET_VIDEO` to `true` at the top of `client/src/pages/Home.tsx`. For a new video, change `INTRO_SHORT_ID` and the poster files in the same file. The hero box is a plain launch note (`launch.headline`, then `launch.price` and `tester.status`), not a link. The closing home section shows `launch.headline` and `launch.price` as a plain note instead of a button. The homepage does not link to `/buy`. Factory 64 and the drum page show `languages.*.factory64.launchNote` as a plain note instead of the old early-access button. Drum headlines count 8 kits with 8 styles in each kit, not 64 kits.

### L Studio Pro (`/buy`)

Purchase copy lives under `languages.*.pro` (same keys in Hebrew, English, Russian, and Arabic). David 2026-10-08: 1.08 is live on Google Play. There is a single app version, Pro, paid through Google Play once it is released. A free demo is coming soon and will be downloadable from this website (David 2026-10-16): say "soon" only, no date, and add no demo download link until it exists. The old "no demo" note is retired. `lede`, `body`, and `includes` say L Studio Pro for Android is coming soon to Google Play for $8 (version 1.10, 77.5 MB), with no month and no date and do not call it a direct APK install. Keep `shared/pro-copy.json` the same as `languages.*.pro`. Do not add a Play link or a download link. The only price on the site is David's $8 launch price. Do not write that Pro "unlocks" things, because Pro is the only app version (a free demo is coming soon, not yet available): Pro "comes with" the Factory Pack, the drum kits, and the Exclusive pack. The success-page lines (`successBody`, `downloadCta`, `installNote`) belong to the paused website checkout and are left as they are. The short label is `languages.*.nav.pro`. The homepage does not link to `/buy`. Online checkout is paused: `checkoutNote` tells visitors, in all four languages, that purchases are not available on this website right now. Do not name a payment provider in this file, and do not put a download URL or a payment secret here. Optional `commerce.apiBaseUrl` is the Railway origin (no trailing slash) so the GitHub Pages buy page can call checkout when payments return. Leave it empty when the page is served by Railway itself.

### Updates (`/updates`)

Update copy lives under `languages.*.updates`. The same items are the fallback in `client/src/lib/updatesFallback.json`. Keep Hebrew, English, Russian, and Arabic in sync, including alts. Keep root `content.json`, `client/public/content.json`, and `client/src/lib/updatesFallback.json` aligned. The page title and intro describe what is already out (David 2026-10-08): EN "What's new in L Studio." / "Version 1.10 is coming soon to the store. L Studio Pro is coming soon to Google Play, for $8." (no month, David 2026-10-16), with the same idea in HE, RU, and AR and in the `updates` meta description in `shared/seo.ts`. Update the version number in the intro when a new version reaches Google Play.

A card can show stills beside the text. Prefer `images`, an array of site-root paths such as `/assets/updates/drum-fx.jpg`. You can also set one `image`, then add more paths in `images`. The card shows `image` first, then any extra `images` that are not already listed. Alts are per language: `imageAlts` is one string per screenshot, in that same order, or use a single `imageAlt`.

Optional `href` and `cta` add a text link under the summary. Set both, in that language, or the card shows neither. `href` is a site path such as `/exclusive` or `/guide`. A home-page hash such as `/#early-access` is a normal link. `cta` is the short label.

Put each still in `assets/updates/` as a `.jpg` and a matching `.webp`, and copy both into `client/public/assets/updates/` so local preview matches the site. The Pages build copies root `assets/` into the site. Show the full still (`object-fit: contain`). Do not crop app titles or control labels. Crop the Android status bar (clock, battery, icons) off phone screenshots, and crop the system navigation bar at the bottom when that does not cut app UI. Leave promotional art intact. Leave `images` off a card that has no still. A card can instead embed one YouTube video: set `videoId` (for example `f6bLB0IP1ks`) and a per-language `videoTitle`. It renders a lazy `youtube-nocookie.com/embed` iframe in a 9:16 frame beside the text (full width up to 300 px on phones). The item `app-1-12-mixer-demo` (status `upcoming`, first in the list, no ticker line) uses it for the 1.12 mixer window demo Short; 1.12 is not released, so never call it live or on Google Play. Since 2026-10-22 the site version is 1.12 with "next week" wording (see "Site 1.12"). Do not invent stills.

The site never offers Exclusive kit downloads or ZIP links. Whoever buys Pro also gets the Exclusive pack at no extra cost, and there is no download button. This website only describes the packs.

Current pairings:

Status rule (David 2026-10-08, 06:16): 1.08 is in the Google Play test, and the public launch is "coming soon" at $8 (no month, David 2026-10-16). Shipped items that describe the app use "In the Google Play test now, version 1.08:" (HE "עכשיו בבדיקה ב-Google Play, גרסה 1.08:"). The shipped status label reads Ready (מוכן, Готово, جاهز). When the public listing is live, change the prefix to "Now on Google Play" and the label back. The app size on the site is 60.6 MB (from the 1.08 Play APK, 63,506,221 bytes ≈ 60.6 MiB; the Play listing page was not reachable from this box). Keep the ticker short and interesting. Do not invent features.

- `sound-fx-looper-pages`: status `shipped`. `sound-fx.jpg` and `looper-pages.jpg`. `href` is `/guide`.
- `exclusive-packs-gallery`: status `shipped`. Still is `exclusive-packs-poster.jpg`. `href` is `/exclusive`. Whoever buys Pro also gets the Exclusive pack at no extra cost, and there is no download button.
- `mic-fx-and-back`: status `shipped`. Title Mic FX, Drum FX + Back. Images `mic-fx.jpg` and `drum-fx.jpg`. Back brings back the last cleared take only.
- `studio-workflow-refresh`: status `shipped`. Title Live mode, lyrics, Looper FX. `lyrics.jpg` and `looper-fx.jpg`. Do not call L Studio a DAW. Do not mention Comp or Gate. Do not call Redo undo.

## Images

The root folder `assets/` holds shared stills such as the logo, Factory Pack banner, Factory 64 cover (`factory-64-cover.png`), preset pack posters (`assets/factory/`), drum kit posters (`assets/drums/`), Exclusive posters (`assets/exclusive/`), developer photo, and Preset still. Replace a file using the same filename and commit it. The GitHub Action copies root `assets/` into the website automatically.

## Play with sound

The homepage block `02 / PLAY WITH SOUND` ("Just open it and play.") shows one full app screen under each category, in this order: Sound, Mic, Loop, Pad, Drum. The stills are `assets/guide/sound-screen.jpg`, `mic-screen.jpg`, `loop-screen.jpg`, `pad-screen.jpg`, and `drum-screen.jpg`. Show the whole screen (`object-fit: contain`). Do not put the old feature videos (`Sound.mp4`, `Loop.mp4`, `Pad.mp4`, `Drum.mp4`) or `mic-window.jpg` back in this block. Leave Shorts, Exclusive, and Factory Drums videos as they are. Keep the eyebrow, the headline, and the paragraph. Keep Hebrew, English, Russian, and Arabic on the same screens.

## Publishing

In the repository settings, set GitHub Pages > Build and deployment > Source to `GitHub Actions`. Every push to `main` then runs `.github/workflows/deploy-pages.yml` and publishes the latest version.

### App 1.09 (on Google Play test, 2026-10-10)

App 1.09 (tag `v1.09`, `83045ad` on `google-play-pro`) is in the Google Play test (David, 2026-10-10 22:35). The updates item `app-1-09-waves-drums` is `shipped` and starts "In the Google Play test now, version 1.09:". Older items start "Since version 1.08:". The ticker keeps four items: 1.09, Sound FX + looper colors, Exclusive in Pro, and Live mode + lyrics + Mic FX + Drum FX (the old Mic FX/Back item was merged into it). The version reads 1.09 in the hero kicker, `updates.pageIntro`, the `updates` and home meta descriptions in `shared/seo.ts`, the Pro copy (`content.json` and `shared/pro-copy.json`), JSON-LD `softwareVersion`, and the Privacy and Terms labels. The size stays 60.6 MB: the v1.09 Play APK in the GitHub release is 63,509,827 bytes = 60.6 MiB. The $8 public launch said October 2026 then; since 2026-10-16 the site says "coming soon" with no date. The guide line "The tour was updated for 1.08" is history and stays.

What 1.09 does, checked in the app code: a tap on a wave plays only that wave, and a long-press turns a wave on or off so several waves play at once on both keyboards. Each wave button shows an icon. Presets save which waves are on (`_waves`), and an older preset lights only its one wave. A long-press on Presets saves into the loaded preset ("Preset saved" or "No preset loaded"), and the window opens on the page of the loaded preset. On Drum, BPM, Swing and row volumes changed while playing carry into the next patterns, and Save writes them into all 8 patterns. Do not write that each wave stores its own sound values, and do not write that the top keyboard keeps a separate preset. Neither is in 1.09.

The guide Sound screen is `assets/guide/sound-screen-109.jpg`, and the wave row is `assets/guide/sound-waves-109.jpg`. The homepage windows menu uses the approved 1.09 Play assets for Sound (`assets/play/01-layer-waveforms`) and Loop (`assets/play/03-looper-pages`), 720×1280 webp + jpg, cache version `109-play`. Pad, Drum and Mic keep the 1.08 Play assets.

### Feature graphic (1.12, 2026-10-22)

The homepage shows the 1024x500 feature graphic directly under the updates ticker (`<figure className="feature-graphic">` in `Home.tsx`), used as is. Since Oct 22 it is the designer's 1.12 graphic (David approved "כן תעלה את תמונת הפתיחה החדשה"): source `/workspace/store-112/out/final/feature-he.png` (HE) and `feature-en.png` (EN, RU, AR). Files: `assets/feature-graphic-{he,en}-{640,1024}.{webp,jpg}` and `-800.webp`, cache key `FEATURE_GRAPHIC_VER` ("fg-112"), alt text `featureGraphicAlt` (4 languages). The picture shows the logo, slogan, Analog Mixer, Sound and Loop Editor screens, "No ads / Fully offline / Size 82 MB / Android 7.0+" and www.l-studio.studio. Note: the graphic says 82 MB (decimal) while the site text says 78.3 MB (binary MiB of the 1.12 release APK, the site rule). To replace: export new PNGs, re-run the resize (Pillow, same names), bump `FEATURE_GRAPHIC_VER`.

### Demo video toggle (2026-10-11)

Under the feature graphic, a "Demo video" tab (`demoCopy` in `client/src/pages/Home.tsx`, HE "סרטון הדגמה") opens the YouTube Short `d6O47DD9LoQ` ("L STUDIO// Microtonal Studio", since 2026-12-20; before: `H-IkJ1yFadA`) (`DEMO_SHORT_ID`), with the player title "L Studio for Android" in 4 languages in a 9:16 frame. It starts closed. The player loads only after a tap on the poster (`assets/demo-short-poster.webp/.jpg`, taken from the YouTube thumbnail). To change the video, change `DEMO_SHORT_ID` and the poster files.

## App 1.10 draft (not on Google Play yet)

- Guide Loop, Mic, Drum, and Sound (Frequencies, Drive) text, the new Loop Editor section, and the 1.10 guide shots (`assets/guide/*-110.jpg`) describe app 1.10 (final commit ea63c40). Settings also covers New session, the fuller session save, the load confirm and backup, and rename on import (ea63c40). The new Factory vocals (Voice 7 to 40) are left out until David approves their sound.
- Homepage windows menu: the Loop and Drum tabs use the approved 1.10 Play assets `assets/play/110-03-looper` and `110-01-live-sample-swap` (`PLAY_SHOT_VER = "110-play"` in `Home.tsx`). The Loop Editor Play asset (02) is not used on the homepage yet.
- Updates: item `app-1-10-loop-editor-drums` is `in_progress` and says "coming in the next Google Play update". When 1.10 is live on Google Play, set it to `shipped`, change the wording, and update the version and size shown on the site (still 1.09 / 60.6 MB).
- The Mic guide image is `assets/guide/mic-screen-110.jpg` (David's `ui-new-3.png`, Mic screen with Redo). `ui-mic.png` in team docs shows the Loop tab, not Mic, and is not used. `drum-screen-110.jpg` is now from `ui-new-4.png`.
- Settings and Tune frequencies use David's 1.10 shots `assets/guide/settings-window-110.jpg` (ui-new-1, New session first) and `freq-window-110.jpg` (ui-new-2, My Presets 1-8 with Save). The older `settings-window.jpg` and `freq-window.jpg` stay in git but are no longer used by the guide.
- Updates items can carry optional `sections: [{ "title", "bullets": [] }]`, shown as grouped lists under `summary` (`UpdateItemSection` in `client/src/lib/updatesCopy.ts`). Items without it show only `summary`. The 1.10 item uses it for the team-lead-approved text (Looper, Loop editor, Drums, Frequencies, Session), checked against app commit e6b6e3c. Left out on purpose: per-channel sample counts (not checkable in code), "Load Kit and Save Kit are gone" (1.09 never had them), and the Voice vocals (on hold). Redo is written as the code does it: it brings back a take that was recorded over or cleared, and in the looper also one from before a trim.
- Ticker: each item shows its `ticker` line (falls back to `title`), plus any `tickerMore` lines, each linking to the item. Before this, the ticker showed `title` only.
- Voice (David approved the sound, 2026-10-13): row 8 is Voice, vocals only, 40 Factory, 18 Exclusive, 33 Authentic, 91 in all. App commit e6b6e3c: `assets/drum_vocals` has 33 vocals (Factory) and `assets/drum_vocals_authentic` has 33 (Authentic). `DrumVocalAllowlist` adds 7 kit vocals from Experimental (Factory) and 18 from Afro-Techno, Ithaca-Remains and Kreepy-Bastard-v2 (Exclusive).
- Drum guide: `assets/guide/voice-110.jpg` is the 1.10 Voice picker (Authentic tab, 33), from David's `ui-voice.png`. Guide groups can carry `imageAlts: { "<path>": "alt" }`; images without an entry use the group title as alt.

## App 1.10 follow-up (f091717 / 7d9932c, 2026-10-14)

- Loop/Mic editors: drum-rhythm boxes are 1-8 (tap on/off, long-press for Pattern repeats 1-10 or infinity). No boxes on = free loop. Old 1-10 / typed 1-88 repeats are gone (migrated to free loop).
- Mic Editor: same component as Loop Editor, opens by tapping a Mic channel visualizer.
- Pad `+` opens the upper keyboard shared with Sound (`dualKeyboardVisibleOn`).
- Drums: each rhythm keeps samples, volumes and L/R; Save and switching rhythms write into the current kit (`commitDrumRhythmAndKit`).
- Settings label is `Benchmark` (capital B).
- New guide shots from `ui-1.10-20261014/`: mic, settings, loop-editor, looper, pad, pad-dual-keyboard. Sound / Drums / Tune frequencies / Sound FX shots still pending.

## Shots 2026-10-14 (0b5eaf5)

- Guide: `sound-screen-110`, `sound-fx-window-110`, `freq-window-110` (2-decimal Hz), `drum-screen-110` from `ui-1.10-20261014/`.
- Homepage windows menu: Sound `play/110-04-sound`, Pad `play/110-05-pad-dual` (dual keyboard with +).
- Hint above Looper/Mic channels: `Tap the visualizer to edit` (`hint_tap_visualizer_edit`). Tutorial is 68 steps (was 63).

## 1.10 extension (app tip 12cdde6)
- Drum screen: PLAY/STOP, REDO (undo stack), +4 (Pro), SAMPLES panel with arrows next to DRUM KIT, CLEAR replaces the drum Save, auto-save, empty rhythm copies the one you came from.
- New guide section drum/drum-sound: 6 knobs GAIN 0..+18 dB, SQUEEZE 0..100, ATTACK 0..200 ms, SUSTAIN 0..100%, RELEASE 5..2000 ms, REVERB 0..100%, per row per rhythm, live waveform. No image yet (see /workspace/site-1.10/missing-images.md).
- Pattern repeats: COPY/PASTE (paste keeps the target repeat count, BPM and swing). Drum styles: page banners. Scales: SCALES title. Waves: tap toggles, one always on (no long-press).
- Updates item: Drums bullets rewritten, new Look section, a tickerMore line and a summary sentence. Tablet support: not in code, not mentioned.

## 1.10 extension 2 (app branch tip ad2ceeb)
- New guide section sound/live-mode, written from StudioUiMode.kt and its call sites. Locked in LIVE: Clear (Looper, Mic), file Load on drum rows and Looper channels only (Mic channels have no Load key in 1.10, fixed 2026-10-16), Import (Loop, Mic, Drum styles), kit Load, DRUM KIT arrows, numeric typing on knobs, channel names, Looper page name (long-press). Open in LIVE: Rec, Play, Stop, M, S, Redo, Save, Export, sample list and arrows, drum CLEAR. Re-check this list when the app changes.
- Settings: Load Console rows (LOAD, SAVE, EDIT, X), Export selected, Import session, real progress window. Settings has only a Close key (no X). Language list closes with Close (was Dismiss).
- Drum Kits key (was Style) with the gold HOLD caption. Scales key reads Scale off. Mic: top row without MIC title and without monitor slots, no per-channel Gate knob.
- Looper and Mic: M (mute) and S (solo), STOP holds until PLAY, visualizer keeps moving. A gold MM:SS clock shows while MIDI or WAV records.
- Not mentioned on purpose: tablet layout (content capped at 440 dp, phones locked to portrait), Android 7/8 items, circular recording buffer, safe session names, sample rate in session.
- All of this is 1.10 in smoke test, not on Google Play. Keep PR #74 a draft until 1.10 is released.

## 1.10 posters (approved store/site posters, 8 EN + 8 HE; new set of Oct 16)
- Files: `assets/posters/{en,he}/pNN-slug-w360|w630.{webp,jpg}` (also in `client/public/assets/posters/`). Sources are the 1080x1920 PNGs `L-Studio-1.10-store-<EN|HE>-NN-<name>.png` in `/workspace/store-posters/upload/` (black background, 3 screens, L STUDIO logo; older set replaced). 9:16, webp 80 and jpg 82, widths 360 and 630. Helper: `client/src/lib/posters.ts` (URLs, sizes, alt texts for the homepage).
- Order and names: 01 sound, 02 sound-live, 03 pad, 04 mic, 05 loop-editor, 06 looper, 07 drums, 08 drum-styles.
- Language: HE uses `posters/he`. EN, RU and AR use `posters/en` (no RU or AR posters exist). In `content.json` the paths are per language, so a new RU or AR poster set only needs new files and new paths.
- Homepage windows menu: Sound = 1 + 2, Loop = 5 + 6, Drum = 7 + 8 (two columns on desktop, a swipe row on phones), Pad = 3, Mic = 4. Gold frame like the guide. Change the mapping in `playPosters` in `Home.tsx`.
- Guide: poster as the group image (sound 1, pad 3, drum 7, loop 6, mic 4) and in sections (sound/live-mode 2, drum/drum-styles 8, loop/loop-editor 5, mic/mic-editor 5). Paths that start with `assets/posters/` render as `<picture>` with a webp twin and fixed 630x1120. Alt texts live in `imageAlts`.
- Updates: the 1.10 item uses poster 5. `imageAlts` is a list there, parallel to `images`.
- Pre-1.10 Sound strips (octave, drive-slider, volume-knobs, keys, sound-waves-109, sound-tones) and drum-styles-window are not used any more, because posters cover those screens. The files stay in `assets/guide/`.
- Poster captions are baked into the images. Round 2 (Oct 15, 20:05) fixed poster 3 (pad wording), poster 4 (per-channel HPF, presence, FX, mute, solo), the dashes, "color" and the page name "Page 1". Cache: bump `POSTER_VER` in `client/src/lib/posters.ts` whenever poster files are replaced (used by Home, Guide and Updates). Alt texts: `posterAlt` in `posters.ts` (homepage), `imageAlts` in `content.json` (guide, updates). Keep alts in sync with the baked captions.
- Oct 16 set: captions checked against ad2ceeb. 5 waveforms, 16 keys (2 x 8), LIVE locks some buttons, Mic page 1 Vocal 1-3 and page 2 Guitar, Bass, Inst, Loop Editor trim/loop/EQ/drum-rhythm follow, 32 channels (8 pages x 4), drums 4 channels (8 with Pro) x 16 steps, 8 style packs + 11 Exclusive pages, 288 factory + 66 Voice + 704 Exclusive = 1,058 built-in samples (Exclusive ships in the Play AAB). HE posters write the brand as "אל סטודיו" (a transliteration, not the Latin L Studio).
- Feature graphic (homepage, under the ticker): `assets/feature-graphic-{en,he}-{640,800,1024}.webp` and `-{640,1024}.jpg`, 1024x500. HE uses the HE one, EN/RU/AR the EN one. Version query `FEATURE_GRAPHIC_VER` in `Home.tsx`. Alt text `featureGraphicAlt`.
- JSON-LD `screenshot` (shared/seo.ts APP_SCREENSHOTS and the static copy in client/index.html) now points at the EN posters 1, 6, 7, 3, 4. The old `assets/play/` Play shots and the 1.09 feature graphic were removed because nothing uses them any more.

## Version 1.10 prepared (Oct 16, draft only, own commit so it can be reverted)
- App 1.10 (versionCode 10) is merged in the app repo: tag `v1.10`, head `ad2ceeb6`. It is NOT on Google Play yet. David uploads it himself, closed test first. The site must not say it is live in the store. Wording: "in the next Google Play update" or "in testing".
- Places that carry the version: `hero.kicker` (4 languages) and the `pro` body text in `content.json` (and `client/public/content.json`); `shared/pro-copy.json` (Pro body); `updates.pageIntro` and the same text in `shared/seo.ts` (updates page description); the home descriptions in `shared/seo.ts` and `client/index.html` ("Version 1.10."); JSON-LD `softwareVersion` (`APP_FACTS` in `shared/seo.ts`, the static copy in `client/index.html`, and the asserts in `shared/seo.selfcheck.ts`); `heroDefault` in `Home.tsx`; the "L Studio 1.10" line in `Privacy.tsx` and `Terms.tsx`.
- Left at 1.09 on purpose: the history item `app-1-09-waves-drums` (it describes 1.09).
- No APK, AAB, download or GitHub release link was added. The release repo `dudichatam-max/L-studio` is private and its release carries an APK and an AAB, so linking it is not allowed.
- To go back to 1.09 before David approves: revert the commit titled "1.10 draft: version 1.10 ..." (the size is a separate commit).

## Size 77.5 MB (Oct 16, separate commit from the version, easy to revert)
- Source: GitHub release `v1.10` (private repo), asset `L-Studio-1.10-play-fix1.apk` = 81,252,020 bytes = 77.49 MiB. Same method as 1.09 (60.6 = 63,509,827 bytes in MiB, written as MB). The AAB `L-Studio-1.10-play-fix1.aab` is 77,863,522 bytes = 74.26 MiB.
- This is the release APK size, NOT the number Google Play will show for the download (Play serves split APKs from the AAB). Check the Play listing size after the closed test and correct if it differs. To go back to 60.6 MB, revert the commit titled "1.10 draft: app size ...".
- Places: `hero.stat1`, the Pro body and the Pro list item in `content.json` (and the `client/public` copy), `shared/pro-copy.json`, `fileSize` in `shared/seo.ts` and the static JSON-LD in `client/index.html`, the `heroDefault` stat in `Home.tsx`.

## 1.10 under Google review (Oct 16)
- David uploaded 1.10 to Google Play and it is under review. It is NOT live. All 1.10 lines now say "coming soon to the store" (HE: בקרוב בחנות, RU: скоро в магазине, AR: قريباً في المتجر), never "available" or "in the next update".
- Strings: `updates.pageIntro` and the updates description in `shared/seo.ts`; the 1.10 item title, summary, ticker and tickerMore (prefix "Coming soon to the store: "); item status `upcoming` (chip "Coming soon" in EN, בקרוב, Скоро, قريباً); hero kicker ("Version 1.10, coming soon to the store"); the Pro body "Version 1.10 (coming soon to the store), 77.5 MB" in `content.json` and `shared/pro-copy.json`; `heroDefault` in `Home.tsx`.
- When 1.10 is live in the store (David says so), change these to "Available now" wording and set the item status to `shipped`.

## Loop Editor repeats wording (Oct 16)
- Code (ad2ceeb, LoopEditorDialog.kt, PatternRepeatDialogB): the old repeat buttons (1-10) and the typed 1-88 count are gone. The editor has 8 rhythm boxes. A short press toggles a box (off to 1 pass, on to off), so the loop plays with that drum rhythm. A long press opens Pattern repeats for that box: 1 to 10, infinity, or Default (Default stores 0, which turns the box off). With no boxes on the channel is a free loop; with boxes on it follows drum Play.
- Site wording (guide loop-editor section, 1.10 updates bullet, ticker line 1, HE/EN/RU/AR): the boxes "choose which rhythm plays with the loop and how many times it repeats". The poster 5 caption "Trim, repeat, EQ, and lock it to the drum rhythm" is baked in and stays (it is accurate: Loop sets the repeating region).
- The live site (main, 1.09) has no Loop Editor and no such wording. Its only repeat text is the Drum "Pattern repeats" window (1-10, infinity, Default), which is correct for drums.

## Guide restructure (2026-10-16, draft, merge:no)

- Topics follow the app windows. Subtopics sit in `sections[]` of their topic. The menu shows topics only. Phones get a sticky bar that opens the topic list.
- Every topic ends with 3 beginner tips and 1 tip for advanced users (labels `guide.tipBeginner` and `guide.tipAdvanced`; HE "למתקדמים"). Do not use "pro" or "professional" wording. Verify each tip in the app code (L-studio at `ad2ceeb`) before adding it.
- Do not explain the obvious. Write what a control does, the workflow, the limits, and tips that are not obvious. The LIVE section lists everything LIVE locks, so sections do not repeat it.
- Real phone shots only (David's `guide-1.10-shots` and the 2026-10-16 batch). Never use the harness captures or the generated mockup folders.
- Sections that still have no real image (text stays, no placeholder): Sound FX, Getting started and Recording MIDI and WAV (top bar), Mic Editor, Loop recording and files, and the Settings extras. Several topics show a poster only. See `guide-audit/missing-real-shots.md`.
- Checked against the app code (ad2ceeb) for the new shots: Presets (Import and Save are under the page name, not on a bottom row), Pattern repeats (COPY/PASTE act on the rhythm whose number was long-pressed, only from the Drum window; PASTE keeps repeat count, BPM, swing; any pick closes the window), Scales (a pick closes the window), Page name (Cancel restores name and color), Load Console (a tap on a row highlights it; Save asks for Overwrite).
- Fixed: the guide said a tap on WAH, OCT, or Vibrato turns it on or off. In the app they are knobs (0 to 100%) and only change the keyboard sound.

### FAQ and launch wording (David 2026-10-16)

- `languages.*.faq` has 20 questions, each checked against the app code (ad2ceeb, 1.10) or the site. Pro is a one-time $8 payment bought through Google Play once released. There is a single app version (Pro). A free demo is coming soon from this website: write "soon" only, no date, no link. No iOS for now. Tablets were not tested, so claim no tablet support. No external MIDI keyboard or live MIDI for now, planned for later, no date.
- No launch month or day anywhere on the site. Use "coming soon" (HE בקרוב, RU скоро, AR قريباً) in the hero, launch note, pro copy, tester text, updates intro, SEO descriptions, `shared/pro-copy.json`, and the Home, Factory64 and FactoryDrums defaults. The Privacy page "last updated" date is a document date and stays.
- Mic channels have no Load key in 1.10 (only Clear and Save). Never write that Mic channels can load a file. Imported audio limits (drum rows, Looper channels) are in the FAQ answer to "Can I use my own sounds and audio files?".

## Home top carousel (under the hero title): Google Play 1.12 store images (Oct 22)

- Directly under the hero heading ("יוצרים מוזיקה בפלאפון." / "Make music on your phone."): David's 8 Google Play images for 1.12, from his Drive folder "נכסים 1.12" (subfolders "עברית" and "English", files "1-8 Sound" to "8-8 Mastering Measure", 1080x1920, counter n/8 baked in, so the site draws no counter). `<PlayCarousel tab="home112" className="hero-store-carousel" />` in `Home.tsx`, slide list `home112` in `carousel.ts`, files `assets/carousel/{lang}/home-*-w360|w630.{webp,jpg}`.
- Order (file order): Sound, Sound FX, Looper, Live Pad, Drums, Mixer, Mastering Style, Mastering Measure. HE uses the Hebrew set; EN, RU and AR use the English set (there is no RU or AR set).
- The images are used as delivered (only resized by `scripts/import-carousel-posters.py`). Local copies: `/workspace/drive-112/{he,en}/1..8.png`; import with `python3 scripts/import-carousel-posters.py /workspace/drive-112/import-src` (that folder links every other slide too), then bump `CAROUSEL_VER`.
- Copy: `languages.*.carousel.slides["home-*"]` (title, text, alt). The alt is the text printed on the image ("n/8: title. text"), translated for RU and AR.
- The /updates 1.12 carousel (`update112`) is separate and unchanged.

## Home windows menu carousel (Sound, Mic, Loop, Pad, Drum)

- Each tab is a carousel (swipe, arrows, dots, arrow keys, RTL-correct). Code: `client/src/components/PlayCarousel.tsx`, slide list per tab in `client/src/lib/carousel.ts` (Sound 4, Mic 4, Loop 4, Pad 3, Drum 6).
- Every slide is a designed store poster, one set per language: `assets/carousel/{he,en,ar,ru}/<slide-id>-w360|w630.{webp,jpg}` (also under `client/public/assets/carousel/`). The counter n/N is baked into the poster (N = slides in that tab), so the site draws none. Each language uses only its own folder. Old numbered posters (01-08) are never used in a carousel.
- To import: `python3 scripts/import-carousel-posters.py` (reads `/workspace/store-posters/carousel/{lang}/<tab>-<n>.png`, writes the 4 files per slide, removes stale files).
- Adding or removing a slide: the designer rebakes that tab's counters, then edit `carousel.ts` (`{ id, designed }`), add the texts to `languages.*.carousel.slides[id]` in all 4 languages, and run the import.
- Drum (1.11, 6 slides; the sample shaping slide was removed at David's request): all 8 rows open after +4 with no keyboard (`drum-rows`, David's Oct 20 shot cropped y 68..1540), main Drum screen (`drum-tab`), sample banks, LOADED (`drum-loaded-trim` + `drum-loaded-rename`), Drum FX, Pattern repeats (`drum-repeats-phone`, the real 1.11 Drum window with the 1-88 box and COPY/PASTE). Cache key `CAROUSEL_VER` in `carousel.ts` (bump it whenever posters change).
- Slide titles and texts (and the optional `alt`) are in `languages.*.carousel.slides`. Short, what the screen does, verified against the app code, no em-dashes, no DAW, pro or studio wording.

## Drums layout and RTL bidi (2026-11-12)

Follow-up to the Drums 1.14 copy. The verified numbers and style names stay the same; only the layout and bidi rendering change. Do not mention Humanize, Ratchet, the New button, or the 1.15 sample cleanup. The 1.15 card and ticker stay unchanged.

The Drums block is no longer one dense paragraph. In `languages.*.underHood.features` id `drums`, keep the original official `body` and also store the split fields: `lead` (8 channels, 16 steps, 8 kits per pack), `stylesLead` plus `styleGroups` (the four groups Rock, Trance, Rap, Techno, each with its four English style names), `channels` (8 channels, 33 per cell, FX 1 and FX 2 sharing a cell, 3,696 unique Genre samples), and `packs` (8 Factory + 11 Exclusive, 152 kits, stored on the phone and available offline). The architecture Drums card and the DRUM tab both render this structured copy. Channel names are a chip row (`channelsLead`, `channelNames`, `channelsNote`) so the English list does not wrap inside the Hebrew or Arabic sentence. On a narrow drums block, the four genre labels sit consistently above their chips; the chips of each genre and the eight channel names are a uniform 4-column grid with equal gaps, so nothing is left on a short last row and nothing touches the edge. When the drums block is wide enough, each genre label sits in a fixed-width column beside its chips, aligned across all four rows. Chip text stays `direction: ltr`. The grid follows the page direction, so in Hebrew and Arabic the label is at the inline start and Classic sits next to it. The prerendered snapshot uses `h2`/`h3`/`p`/`ul` from the same fields, so curl of the initial HTML stays crawlable. Long English lists get `class="bdi-list"` and `display: inline-block`, so the list moves to the next line as a unit. Short names stay inline. Trailing punctuation after a Latin run (the comma after Exclusive, the period after DRUM) is kept in a nowrap `span.bdi-attach` with the `<bdi>`, but left outside the LTR bdi so it still follows RTL placement. That stops a comma wrapping alone to the far end of the next line.

Latin product names and English lists inside Hebrew and Arabic copy are marked at render time, not in the content strings. Helper: `shared/bidi.ts` (`splitLatinRuns`, `bidiHtml`). The designed UI wraps those runs in `<bdi dir="ltr">` via `BidiText`. The same helper runs on the official #104 feature copy (titles and bodies of the nine architecture blocks, including Performance Pad, mixer strips, mastering WAV/FLAC/MP3, LUFS/LRA, FM, Sound FX, Free Tuning scales), on the SOUND/MIC/LOOP/PAD/DRUM tab text, and in the prerendered snapshot for Hebrew and Arabic.

## Drums: Random styles, Genre bank and packs (2026-11-12)

Expand only the Drums copy (`languages.*.underHood.features` id `drums`, and the DRUM tab in `Home.tsx`). The prerendered snapshot reads the same `underHood` fields. Verified against app tag `v1.14-smoke-passed` (`68b45e9`): 16 Random styles (English names in every language), Genre bank 3,696 unique Ogg files (16 styles x 7 cells x 33; FX 1 and FX 2 share a cell), 8 Factory packs and 11 Exclusive packs (8 kits each, 152 kits). Do not treat 3,696 as the total of every drum file in the app (the pack ZIPs and vocal folders are separate). Do not mention Humanize, Ratchet, the New button, or the 1.15 sample cleanup. The 1.15 card and ticker stay unchanged.

## Updates: 1.15 available on Google Play + homepage store assets (2026-11-16)

- David confirmed 1.15 is available on Google Play and pointed at Drive folder `1LG_xYfYzuIjzMyKoSsNZeYWqNadu0HBZ` (HE+EN feature graphic and phone stills 01-08).
- Item `app-1-15-in-development` is now `shipped`. Title/ticker use "On Google Play now" / "On Google Play:" (HE "עכשיו ב-Google Play:", RU "Теперь в Google Play:", AR "الآن على Google Play:"). Summary says updated Nov 16, 2026. Banner alt says on Google Play.
- Hero kicker, FAQ, Pro (`content.json` and `shared/pro-copy.json`), `/updates` intro, SEO (`shared/seo.ts` APP_FACTS + updates descriptions), and JSON-LD say **1.15**. Size stays **160.1 MB** until a signed 1.15 Play APK byte count is recorded.
- The 1.14 item stays `shipped` but no longer uses the "now" prefix. Older 1.10/1.11 summaries that pointed at "with version 1.14" now say 1.15.
- Homepage header: replaced `assets/feature-graphic-{en,he}-{640,800,1024}` from Drive `*-00-feature-graphic-1024x500.png`. Cache key `FEATURE_GRAPHIC_VER` = `fg-115`. Alts match the new two-phone overview art.
- Homepage top carousel (`home112`): eight Play stills 01-08 (sound, sound-fx, pad, looper-live, drum, mic, mixer, mastering). HE uses Hebrew files; EN/RU/AR use English. Cache `CAROUSEL_VER` = `carousel-115`. `/updates` 1.15 stills under `assets/updates/115/` were refreshed from the same Drive set.

## SEO, crawlable sections, and official 1.14 feature set (2026-11-12)

Head titles, meta descriptions, og/twitter and JSON-LD descriptions now follow David's homepage wording, in all four languages. The English title is his exact text, including the typographic dash and "A Full Studio in Your Phone". Body copy has no em-dashes and does not call L Studio a DAW.

The Play version on badges is `APP_FACTS.softwareVersion` in `shared/seo.ts` (currently 1.17). Privacy, Terms, the hero fallback kicker, and JSON-LD `softwareVersion` read that one constant. When the Google Play version changes, update that value and the matching sentences in `content.json` / `shared/pro-copy.json`.

Homepage, `/guide` and `/updates` (and the other language roots) get a hidden semantic HTML snapshot in `#root` at prepare-pages time, so `curl` and crawlers see `h2`/`h3`/`p` before JavaScript. React replaces `#root` on boot, so the designed UI is unchanged. Official feature copy lives in `languages.*.underHood.identity` and `languages.*.underHood.features` (nine blocks: Free Tuning, Sound Design, Sound FX / 8 Bass Worlds, Looper, Drums, Mic Studio, Performance Pad, Analog Mixer, Mastering). It is also rendered visibly in the existing architecture section. The 1.15 in-development card and ticker were not changed.

Verified against app tag `v1.14-smoke-passed` (`68b45e9`). One wording change from the brief: not all 8 Bass Worlds follow drum tempo (four clockless worlds follow Rate only); the published line says clocked worlds can follow the drum tempo when SYNC is on.

## Updates: 1.15 title drops LIVE mode (2026-11-11)

LIVE mode has been in the app since 1.09. Do not present it as new in 1.15. On `app-1-15-in-development`, the title and ticker (and the matching lines in `updatesFallback.json`) name Custom drum kits instead: EN "Custom drum kits", HE "ערכות תופים אישיות", RU "пользовательские наборы ударных", AR "أطقم طبول مخصصة". The looper still-alt describes the poster without calling LIVE a 1.15 feature. Intro, bullets, banner and carousel stay as they are. Status stays `in_progress`.

## Updates: 1.15 short "what's new" list (2026-11-11)

Follow-up to the 1.15 in-development card (`app-1-15-in-development`). Replaces only the per-window sections on that card. Title, one-line intro, ticker, banner, and the 8-poster carousel stay as they are. Status stays `in_progress`. Do not call 1.15 available or on Google Play.

- One short section, about 5 to 8 user-facing bullets, based on the 1.15 change list in team `CHANGE-INDEX`, `/workspace/plan-1.15/`, and the `feature/1.15` app code, not on the store posters.
- Do not describe SOUND / PAD / MIC / MIXER / MASTERING windows that already exist on the site. LIVE mode is already in 1.14; do not list it as new.
- The first-launch session name is the fixed English `Last Auto save 1.14` in every language (David, 2026-11-09).

## Updates: 1.15 banner and shorter intro (2026-11-11)

Follow-up to the 1.15 in-development item (`app-1-15-in-development`). Touches only that card's code and copy. Ticker lines stay as they are. Hero, FAQ, Pro, guide, SEO, and other update items stay on 1.14.

- The 1024x500 header (`00-feature`) is no longer a carousel slide. It is a full-width banner at the top of the card (`banner` / `bannerAlt` on the item). Hebrew uses `assets/updates/115/he/00-feature`; English, Russian, and Arabic use the English file. `object-fit: contain`, nothing cropped. On a narrow screen the order is banner, then the text, then the carousel.
- The carousel is slides 01 to 08 only (1080x1920), still `imagesCarousel: true`, with dots and the slide counter for those eight posters.
- Say once, in `summary`, that 1.15 is in development and is not on Google Play yet, and that the current version there is 1.14. Do not repeat that in the title or in a "Coming soon" section. Do not add a "The posters show..." line. The per-window sections stay.

## Updates: 1.15 in development (2026-11-11)

Version 1.15 is in development, with no date. Do not call it available or on Google Play. The version on Google Play today is 1.14. This change touches only `/updates` and the running ticker. Leave the hero, FAQ, Pro, guide, home carousels, SEO, and the 160.1 MB feature graphic on 1.14.

- New first item `app-1-15-in-development`, status `in_progress`, `imagesCarousel: true`. Copy is based only on the 1.15 store posters (`store-assets-1.15/fig-set`, files 00 to 08). Skip the contact sheets.
- Stills live in `assets/updates/115/he/` and `assets/updates/115/en/` (and the same files in `client/public/assets/updates/115/`), each as `.jpg` plus `.webp`. Hebrew uses the Hebrew set. English, Russian, and Arabic use the English set.
- Slide 00 is the 1024x500 feature graphic header. Slides 01 to 08 are 1080x1920 (sound, sound-fx, pad, looper-live, drum, mic, mixer, mastering), shown in filename order. `UpdateStillsCarousel` reserves the tallest (9:16) frame and uses `object-fit: contain`, so the header is not cropped and the stage height does not jump.
- Keep `content.json` identical to `client/public/content.json`. `updatesFallback.json` mirrors `languages.*.updates`. Do not use an em dash. L Studio is paid Pro only. Do not mention a demo, a free version, or a difference between Play and the website. LIVE in this item is a performance mode inside the app (the PRO/LIVE badge), not a separate product.

## Feature graphic size 160.1 MB (2026-11-06)
- David (site chat): upload only the new opening feature graphic for now, with the exact weight; next week update all other images.
- Replaced `assets/feature-graphic-{en,he}-{640,800,1024}` (and the `client/public` twins) only. Edited the existing 1.12 designer card so the size line reads **160.1 MB** (EN "Size 160.1 MB", HE "160.1 MB גודל"). Logo, slogan, phone stills and layout unchanged. Cache key `FEATURE_GRAPHIC_VER` = `fg-114`.
- No other screenshots, carousel, guide or copy changes in this flip.

## Updates: 1.14 available on Google Play (2026-11-06)
- Play public listing for `com.microtonal.synth` shows version **1.14**, updated **Nov 5, 2026** (verified from the store page). David confirmed in the site chat (2026-11-06 ~18:55 IDT) that 1.14 is available; flip the site from "coming soon" to available.
- Item `app-1-14-in-development` is now `shipped`. Title/ticker prefix "On Google Play now" / "On Google Play:" (HE "עכשיו ב-Google Play:", RU "Теперь в Google Play:", AR "الآن على Google Play:"). No "coming soon", "in progress", "in development", or "in review".
- Hero kicker, FAQ, Pro (`content.json` and `shared/pro-copy.json`), `/updates` intro, SEO (`shared/seo.ts` APP_FACTS + page descriptions), Terms and Privacy labels, and Home fallbacks say **1.14**. Size **160.1 MB** from the signed Play APK `L-Studio-1.14-play-68b45e9.apk` (167,881,621 B = 160.1 MiB, sha256 matches team STATUS).
- The 1.13 item stays `shipped` but no longer says "now"; older 1.10/1.11 summaries that pointed at "with version 1.13" now say 1.14.
- **Images unchanged** this flip: home carousel / guide stills stay as they were (David: replace them only after 1.14 is on Play, as a separate change). The 13-shot carousel inside the 1.14 updates item stays.

## Updates: 1.12 screenshots carousel (Oct 21)

- The 1.12 item `app-1-12-mixer-demo` on `/updates` shows a 10-slide poster carousel next to the YouTube video, with the same `PlayCarousel` component (swipe, arrows, dots, RTL-correct, lazy webp + jpg). Slide list: `update112` in `client/src/lib/carousel.ts`; files `assets/carousel/{lang}/upd-*-w360|w630.{webp,jpg}`.
- Order: mixer first, then Mastering: Analog Mixer, wave EQ, 4 pages per wave, octave per page, Mastering for beginners, 8 styles, Advanced mode, Tone EQ, Stereo check, Master saved. Counter n/10 baked in once per poster.
- Copy lives in the item itself: `languages.*.updates.items[app-1-12-mixer-demo].carousel` (`id`, `label`, `slides[id].title/text/alt`), so `client/src/lib/updatesFallback.json` carries it too. Keep the alts equal to the baked captions.
- Posters: real 1.12 smoke captures from David (Oct 21), rendered with the designer generator (`/workspace/store-posters/carousel/build_carousel.py` functions) by `/workspace/carousel-112/build_posters.py`, captions in `/workspace/carousel-112/captions112.py` (checked against feature/1.12-analog-mixer, feature/1.12-mastering and feature/1.12-smoke). Import: `python3 scripts/import-carousel-posters.py /workspace/carousel-112/import-src`, then bump `CAROUSEL_VER`.
- TODO: RU and AR show the English posters and English alts for now (`ru/` and `ar/` hold copies of the EN posters). When RU and AR captions are written, render them, re-import and replace the `slides` texts in the ru and ar items.

## App 1.11 draft (Oct 20, draft only, merge:no)

- Source: app tag v1.11, main and google-play-pro at fa391cf. 1.11 is on its way to Google Play and is NOT live; 1.10 is not confirmed live either. Write only "coming soon to the store" (HE בקרוב בחנות, RU скоро в магазине, AR قريباً في المتجر). Never "available now", and do not flip any item to `shipped`.
- Updates: new first item `app-1-11-loaded-keep-playing` (status `upcoming`, ticker + 3 `tickerMore` lines, images `drum-loaded-trim-phone` and `keep-playing-phone`, sizes in `STILL_SIZE` in `client/src/pages/Updates.tsx`). The 1.10 item is unchanged. `pageIntro` and the `/updates` SEO descriptions say 1.10 and 1.11 are both coming soon. Keep `client/src/lib/updatesFallback.json` equal to `languages.*.updates`.
- Guide, checked against the 1.11 code: new Sound section `wave-octave` (long-press a wave key, absolute octave -2..+2, DEFAULT follows the main octave, SAVE / CLOSE, badge on the key, saved in presets, sessions and the preset page file); new Drum section `drum-loaded` (LOADED tab, 88 per row, multi-file LOAD, 30 s cap, trim, SAVE / RESET / RENAME / DELETE, 24-character names, sessions and kit files carry the used LOADED samples); Pattern repeats 1-88 field; Keep playing in Loop Editor and Mic Editor only (the Drum window has no Keep playing, it has RHYTHM COPY/PASTE); Drum CLEAR also resets the repeat count to Default; Looper and Mic Clear also clear the editor settings and Redo brings both back; LIVE now allows the DRUM KIT arrows and Load in Drum styles, and locks sample LOAD, RENAME and DELETE.
- 1.11 shots: only the cropped finals in `l-studio-team-docs/assets/guide-1.11-shots/final/` (720x1472), never the `david-1.11-*` originals. Files: `wave-octave-phone`, `octave-badges-phone`, `octave-badges-dual-phone`, `drum-loaded-trim-phone`, `drum-loaded-rename-phone`, `keep-playing-phone` (4 files each, JPEG q84 / WebP q82). `keep-playing-phone` was taken in the Looper editor; it is also used in Mic Editor (same window). Drum Pattern repeats uses `drum-repeats-phone`, David's real 1.11 Drum window (1-88 field, RHYTHM COPY/PASTE, no KEEP PLAYING), cropped from 720x1640 to y 68..1540.
- No longer used by the guide (files stay in git): `drum-samples-phone`, `voice-phone` (1.10 picker without LOADED or trim) and `pattern-repeats-phone` (1.10 window, 1-10 only).
- FAQ: Q7 (own sounds: LOADED banks, multi-file LOAD, 30 s cap for drum files, trim), Q8, Q11 (wave long-press, repeats up to 88), Q12, Q13 (LIVE), and Q18 (limits) updated.
- Drum topic: `drum-tab-phone` (final/`drum-tab.png`, real 1.10 Drum screen with Vinyl Dust, still valid for 1.11) is the topic's main image; the approved poster p07 stays as the second image. `drum-tab-alt.png` is not used.

## Version 1.11 and size (Oct 20, own commit so it can be reverted)

- Version 1.11 with "coming soon to the store" in the hero kicker (content and the `Home.tsx` default), the Pro body (`languages.*.pro` and `shared/pro-copy.json`), FAQ 1, the home SEO descriptions and JSON-LD `softwareVersion` (`shared/seo.ts`, asserts in `shared/seo.selfcheck.ts`).
- Size: the site shows the release APK size in MiB, written MB (1.10: 81,252,020 B = 77.5 MB). 1.11 release APK `L-Studio-1.11.apk` is 81,194,413 B = 77.4 MB, so hero stat1, FAQ 3, the Pro text and `fileSize` say 77.4 MB. In decimal megabytes the same file is 81.2 MB; switch every spot together if David prefers that.
- Privacy and Terms footers say "L Studio 1.11" (David, Oct 20). One string in `Privacy.tsx` and `Terms.tsx` serves all 4 languages.

### Store status (David, 2026-10-21 14:49 IDT)

- 1.09 is live on Google Play. Pro buyers get 1.09 now and receive new versions as automatic Google Play updates once approved. Item `app-1-09-waves-drums` is `shipped`, summary starts "On Google Play, version 1.09:".
- 1.10 is in closed testing, not public. Item `app-1-10-loop-editor-drums` is `upcoming`, prefix "In closed testing on Google Play" (HE "בבדיקה סגורה ב-Google Play").
- 1.11 is in Google production review. Item `app-1-11-loaded-keep-playing` is `upcoming`, title and summary start "In Google review, coming soon to the store", ticker lines start "Coming soon to the store". Hero kicker: "Version 1.11, coming soon to the store". No dates.
- 1.12 (analog mixer and mastering window) reaches Google Play next week, after bug testing. Item `app-1-12-mixer-demo` keeps the video and has no summary.
- Pro is available now on Google Play, for $8, with version 1.09 (intro, FAQ, Pro lede/body, launch strip, tester body, Factory launch notes, seo meta). The Pro "includes" line has no size. The Pro body keeps 77.4 MB only next to version 1.11. The site version and hero stat stay 1.11 / 77.4 MB.
- FAQ purchase lines no longer say "after it is released". The tester section, ribbon and hero tester line are removed. The free demo FAQ line still says "coming soon".
- When 1.11 goes live: flip its item to `shipped`, update the kicker, FAQ, Pro body, intro and meta.

- Google Play badge (David, 2026-10-21 15:25): the homepage hero offer box shows the official localized "Get it on Google Play" badge (`assets/badges/google-play-{he,en,ru,ar}.png`, from play.google.com badges, trimmed to 120 px high, also in `client/public/assets/badges/`). It links to `https://play.google.com/store/apps/details?id=com.microtonal.synth&hl=` (iw, en, ru, ar), new tab, `rel="noopener"`. This is the only store link allowed on the site. No APK or site purchase links.

- Hebrew price (David, 2026-10-21): Hebrew shows the Google Play IL price exactly as Play writes it, "‏24.90 ‏₪" (with RLM marks), source https://play.google.com/store/apps/details?id=com.microtonal.synth&hl=iw&gl=IL (ILS 24.90). EN/RU/AR keep $8. JSON-LD offer stays 8 USD.

## Site 1.12 (2026-10-22)

- Source: app branch `feature/1.12-smoke` @ `7d22926` (versionCode 12, versionName 1.12) plus the Analog Mixer and Mastering branches. Store status: 1.12 is NOT on Google Play yet ("next week"), 1.11 is in Google review ("coming soon"), Pro on Google Play has 1.09. Never write that 1.12 is on Google Play until David uploads it. (Superseded on 2026-10-25: see "Store status 1.12 live, 1.13 in review" below.)
- Size: 78.3 MB = release APK `L-Studio-1.12.apk`, 82,118,945 B / 1,048,576 (same rule as before). It is in `hero.stat1` (4 languages), `heroDefault` in `Home.tsx`, `APP_FACTS.fileSize` in `shared/seo.ts` and the JSON-LD in `client/index.html`. `softwareVersion` is 1.12.
- Guide: groups and sections use `steps: [{ text, img, size: [w, h] }]`. Each step is 1 to 3 short sentences, then one crop. `img` is a path without extension under `assets/guide/c/` (a `.jpg` and a `.webp` at native size; the page shows it at width / 1.6 CSS px, max 100%). The alt is the first sentence of the step (or an optional `alt`). A step with no `img` is text only (no screenshot exists yet: Recording finished window, Mastering Take chooser, Reference track card, Continue mastering? dialog, session progress window). Crops come only from real phone screenshots with the status bar and navigation bar cut off; no drawn UI and no highlights. Images are shared by all four languages, only `text` is localized. Two new groups: `mixer` (Analog Mixer, sections `mixer-view`, `mixer-presets`) and `mastering` (sections `master-beginner`, `master-advanced`, `master-export`). The section `wave-octave` is now `wave-panel` (octave + EQ per page, 4 pages, ON/OFF).
- Homepage windows carousels (Sound, Mic, Loop, Pad, Drum): 1.12 posters in 4 languages with the new logo (the logo mark replaces the L of STUDIO, taken from the app launcher icon, as in the 1.12 feature graphic). Generator `build_carousel.py` driven by `build112.py`; import with `scripts/import-carousel-posters.py`; cache key `CAROUSEL_VER` = `carousel-10`.

## Store status 1.12 live, 1.13 in review (2026-10-25)

- Evidence: the public Google Play listing (en and iw) shows version 1.12, "Updated on Oct 22, 2026", What's new "New in 1.12: ...". 1.13 (versionCode 13, app `main` = `google-play-pro` = `63be89f`, no tag yet) is in Google review (team lead, 2026-10-25). Never write that 1.13 is available until the Play listing shows it.
- Wording: hero kicker "Version 1.12, on Google Play now" (HE "גרסה 1.12, עכשיו ב-Google Play", RU "версия 1.12, уже в Google Play", AR "الإصدار 1.12، متاح الآن على Google Play"); Pro buyers get 1.12 through Google Play. 1.13 is "in Google review and is not available yet" (HE "בבדיקה של Google ועדיין לא זמינה", RU "на проверке в Google и пока недоступна", AR "قيد مراجعة Google وغير متاح بعد"). No 1.10 or 1.11 status lines any more: both are contained in 1.12.
- Where: `hero.kicker` and `heroDefault` in `Home.tsx`, `faq.items[0].answer[0]`, `faq.items[6].answer[2]`, `updates.pageIntro`, `pro.body` (and `shared/pro-copy.json`), the `/updates` descriptions in `shared/seo.ts`. Size stays 78.3 MB and `softwareVersion` 1.12 (the version on Play).
- Updates: new first item `app-1-13-fm-sound-fx` (status `upcoming`, chip "Coming soon"), title and ticker start "In Google review, not available yet: version 1.13 ...". Sections FM, Sound FX window, Knobs and EQ, Rate and SYNC, Drums and recording, Under the hood. Each bullet checked against `63be89f` (FmAlgo.NAMES, fm_knob_* strings, SoundFxPanelLayout PER_PAGE 4 / PER_PAGE_WIDE 8 / S_MAX 2, FxTone eqDb plus or minus 12 dB in 0.5 dB steps, TempoMath 1..240, ExportNames L_Studio_, R8). Not claimed: "retuned" Step Ladder, Velvet Rotor and Mirror Tape (they are new to Play users, 1.12 has 8 effects), the plus button no longer covered (not found in code), bigger knobs outside Sound FX.
- Stills: `assets/updates/sound-fx-113-fm.{jpg,webp}` and `sound-fx-113-algos.{jpg,webp}`, 720x1478, from David's real 1.13 screenshots (720x1640, status bar rows 0..67 and navigation bar rows 1546.. cut). Sizes in `STILL_SIZE` in `Updates.tsx`.
- The 1.10 and 1.11 items are now `shipped`, titled "Since version 1.10/1.11, now on Google Play: ..." and their ticker lines start "On Google Play: " (no "coming soon" or "closed testing" in the ticker for anything that is on Play).
- The 1.12 item `app-1-12-mixer-demo` is `shipped` (David approved, 2026-10-25): title "On Google Play now: version 1.12 with an analog mixer and a mastering window", ticker "On Google Play: version 1.12 ..." (HE "עכשיו ב-Google Play: גרסה 1.12 ...", RU "Теперь в Google Play: версия 1.12 ...", AR "الآن على Google Play: الإصدار 1.12 ...").
- Guide `sound-fx`: the 1.12 steps stay (they describe the version on Play). Seven 1.13 steps follow, opened by a text-only step saying they are for 1.13, in Google review and not available yet. Crops from the same screenshots: `assets/guide/c/sfx13-pages` (page 3/3 with arrows and counter), `sfx13-fm-knobs` (RATE, ALGO, RATIO, INDEX, FEEDBK, DECAY, MIX), `sfx13-algos` (A1..A8 tiles), `sfx13-sync-eq` (SYNC, Transpose, FM | EQ). The EQ step and the per-page step are text only (no screenshot). When 1.13 is on Play, fold these into the main steps and drop the 1.12 lines they replace (8 effects, sliders).
- RTL text: write "plus or minus 12 dB" in words (HE "פלוס מינוס 12 dB", AR "زائد أو ناقص 12 dB"), never a minus or plus-minus sign.

## Site 1.13 live (2026-10-28)

- Version 1.13 is live on Google Play since 2026-10-25 (David, 2026-10-28). Hero, FAQ, Pro (`content.json` and `shared/pro-copy.json`), `/updates` intro and SEO descriptions say 1.13 is on Google Play now. The 1.13 update item is `shipped`; the ticker prefix is "On Google Play:" (HE "עכשיו ב-Google Play:", RU "Теперь в Google Play:", AR "الآن على Google Play:"). The 1.12 item title and ticker no longer say "now".
- Size: 75.7 MB (binary MiB) from the uploaded release APK `L-Studio-1.13-r4.apk` (63be89f, 79,394,176 B). `APP_FACTS.softwareVersion` is "1.13", `fileSize` "75.7MB". Terms and Privacy show L Studio 1.13.
- Rule (David, 2026-10-28): every version update replaces all images of the old interface. A screen that changed and has no real screenshot of the new version is removed (text stays) and reported as missing. Never draw UI.
- Tab carousels (`client/src/lib/carousel.ts`, `CAROUSEL_VER` "carousel-11", source `/workspace/site-v113-src`, generator `/workspace/site-v113-work/gen/build113.py`; superseded by "1.13 FX shots" below):
  - Sound 5: `sound-fx` (Sound FX page 3/3 with FM knobs), `sound-fm` (ALGO picker with the FM knob explanation), `sound-scales` (Key window), `sound-frequencies` (Tune frequencies window), `sound-wave-panel`.
  - Mic 4: `mic-channels`, `mic-editor`, `mic-lyrics`, `mic-mastering`. Loop 4: `loop-looper`, `loop-editor`, `loop-page-name`, `loop-mixer`. Pad 1: `pad-live`. Drum 3: `drum-rows`, `drum-banks`, `drum-loaded`.
  - Removed (old interface, no 1.13 shot yet): `sound-keyboards`, `sound-presets`, `mic-fx`, `loop-fx`, `pad-keyboard`, `pad-targets`, `drum-main`, `drum-fx`, `drum-repeats`, and the home slide `home-sound-fx` (play112-2). The home carousel is now 7 slides with n/7 baked in and alts "n/7: ...".
  - Slide `title`/`text` in `content.json` equal the baked captions. HE and AR captions write plus and minus in words.
- Guide: Sound FX rewritten for 1.13 (12 effects on pages, knobs, FM with the RATIO/INDEX/FEEDBK/DECAY/MIX explanation, EQ in dB); new crops `sfx13-title` and `sfx13-on` from the real 1.13 screenshot; the `sfx13-*` paths now end in `.jpg`. Drum FX, Looper FX and Mic FX keep their text (knobs, dB, Transpose in words) without images until real 1.13 shots arrive. Drum BPM is 1 to 240. Mastering has the Delete step of the Recording finished card. Old crops `sfx-title/grid/on/tone`, `dfx-*`, `lfx-*`, `mfx-*` and old update stills `sound-109`, `sound-fx`, `looper-pages`, `lyrics`, `mic-fx` were deleted; the 1.10 item no longer shows the old Loop Editor poster.
- JSON-LD screenshots now point to the 1.13 carousel images (`/assets/carousel/en/*-w630.jpg`) instead of the old posters.
- 1.14-only features (COPY/PASTE, FADE, TRIM in the editors) are not published until 1.14 is on Google Play.

## Updates: 1.14 stills carousel (2026-11-05)
- The 1.14 item sets `imagesCarousel: true`. Its stills render through `UpdateStillsCarousel` (same play-carousel swipe, arrows, dots, keyboard and RTL as the homepage), not as a static grid. Other update items keep their grids until David replaces them after 1.14 ships on Google Play.

## Updates: 1.14 coming soon rewrite (2026-11-05) (superseded by 2026-11-06 available flip)
- Item `app-1-14-in-development` stays `in_progress`. Wording: coming soon to Google Play, no date. Available on Play remains 1.13 (hero kicker, pageIntro, 1.13 ticker). Do not claim 1.14 is available. Do not put 1.14 screens into the 1.13 home carousels or the guide.
- New content: genre beats (4 genres, 16 styles, 33 samples per drum channel per style), Random by style (saves samples + BPM), Load tab replaces Loaded, Mastering Start/End trim, FADE IN / FADE OUT, piano sustain pedal (long-press) with Attack / Release shaping the note, RIP/FUZZ/PHAZ intensity, Resonance / WARM / Sound FX clearer, drum Voice samples per genre style. Kept from the Oct 28 item when still true in `feature/1.14`: COPY / PASTE, tablet layouts, PAD intensity pedals.
- Stills (720x1478, crop y 68..1546 from David's 720x1640 shots in `/workspace/site-114-shots/`): `genre-random-114`, `genre-style-114`, `drum-main-114`, `genre-hihat-114`, `genre-snare-114`, `genre-bass-114`, `genre-voice-114`, `sound-piano-114`, plus the five earlier 1.14 stills. Files in `assets/updates/` and `client/public/assets/updates/` as `.jpg` + `.webp`. Sizes in `STILL_SIZE` in `Updates.tsx`.
- `content.json` == `client/public/content.json`; `updatesFallback.json` mirrors `languages.*.updates`.

## Updates: 1.14 in development (2026-10-28) (superseded by 2026-11-05 rewrite above)

- New first item `app-1-14-in-development`, status `in_progress` ("In progress" / "בעבודה" / "В работе" / "قيد العمل"). Title and ticker start "Coming up: version 1.14, in development" (HE "בקרוב: גרסה 1.14, בפיתוח", RU "Скоро: версия 1.14, в разработке", AR "قريباً: الإصدار 1.14، قيد التطوير"). Never say it is on Google Play or in review. The hero, FAQ, Pro and SEO stay on 1.13 until 1.14 is live.
- Listed only what is in the app branch `feature/1.14` (head 8110a7a): PIANO option with (HOLD) and the sustain pedal fader (0701c89, 1adf92d), RIP/FUZZ/PHAZ intensity pedal (0701c89, 13b80e0), PAD SUB/WARM/VIBE INTENSITY with one keyboard (8110a7a), FADE IN / FADE OUT 0 to 8 s in the Looper/Mic editor (740dac3), COPY / PASTE Looper and Mic (b178a01), Mastering TRIM (6d556be), tablet layouts (397ac0d, b55b118, fba8b1c).
- Images (real 1.14 screenshots, status and nav bars cropped, 720x1470, sizes in `STILL_SIZE`): `piano-pedal-114`, `pad-intensity-114-sub`, `pad-intensity-114-warm`, `loop-editor-114`, `mic-editor-114`.
- When 1.14 reaches Google Play: set the item to `shipped`, change the title/ticker prefix to "On Google Play now", update hero/FAQ/Pro/SEO version and size, and replace the 1.13 images that changed.

## 1.13 FX shots (2026-10-28)

- Source: David's 4 real screenshots of 2026-10-28 (720x1640), `/workspace/new-imgs-fx/f1..f4.png`: f1 Drum FX (Tribal Bloom), f2 Looper FX (Indie Wash), f3 Sound with two keyboards, f4 Sound FX page 2/3 with the Iron Growl knobs over two keyboards. Carousel posters crop rows 68..1545 (status and navigation bar cut), same pipeline as the 1.13 set.
- f3 was captured on a 1.14 build: its RIP, FUZZ, PHAZ and PIANO keys carry "(HOLD)" captions, which are new in 1.14 (app commit `0701c89`, testTag `sound-fx-$label-hold`, absent in `63be89f`). So f3 is used only as a crop below that row (rows 770..1545: VOICES, +, P, G, A and the two keyboards), which matches 1.13. Do not use the full f3 until 1.14 is on Google Play. f1, f2 and f4 show windows that did not change in 1.14.
- Tab carousels: `CAROUSEL_VER` "carousel-12", source `/workspace/site-v113fx-src`, generator `/workspace/site-v113fx-work/gen/buildfx.py` (runs the build113 setup, then its own slide list and captions; captions exported to `captions.json` there).
  - Sound 7: `sound-fx`, `sound-fx-knobs` (new, f4), `sound-fm`, `sound-scales`, `sound-frequencies`, `sound-wave-panel`, `sound-two-keyboards` (new, f3 crop).
  - Loop 5: `loop-looper`, `loop-fx` (new, f2), `loop-editor`, `loop-page-name`, `loop-mixer`.
  - Drum 4: `drum-rows`, `drum-fx` (new, f1), `drum-banks`, `drum-loaded`. Mic 4 and Pad 1 unchanged.
- Guide crops (`assets/guide/c/`, `.jpg` and `.webp` in both asset roots, each step has its own `alt` in 4 languages):
  - Sound main step "A tap on + opens a second keyboard": `kbd13-dual` (720x776, f3 crop) replaces the 1.12 `dual-kbd` there (`dual-kbd` is still used by the Pad group).
  - Sound FX step "With two keyboards or the settings open, it holds 4": `sfx13-two-kbd` (720x1116, f4). Sound FX long-press knobs step: `sfx13-tone-knobs` (688x370, f4).
  - Drum FX: preset list step `dfx13-grid` (680x543), knobs step `dfx13-knobs` (680x302, AMOUNT to REVERB, 0 semitones, Transpose).
  - Looper FX: preset step `lfx13-grid`, knobs step `lfx13-knobs` (same sizes, from f2).
- Still missing (no real 1.13 shot): Mic FX, Sound Presets, Pad with the second keyboard, Drum main screen with the keyboard, the Recording finished card with Delete, the 1.13 Google Play image set (home carousel still has the 1.12 images), replacements for the old update stills, and the feature graphic with "82 MB".

## Updates: 1.16 Sound FX worlds coming soon (2026-11-17)

- Version on Google Play stays **1.15**. Do not call 1.16 available, and do not change the hero, FAQ, Pro, or SEO version for this item.
- New first item `app-1-16-sfx`, status `upcoming` (chip "Coming soon"). Title and ticker start "Coming soon to Google Play: version 1.16". It names four new Sound FX worlds (Analog Delay, Bitcrusher, Ring Mod, Granular) and chains of up to 4 effects. 1.15 stays the shipped "on Google Play" line.
- Stills are the approved English posters `docs/incoming/1.16-sfx/post_13.png` through `post_16.png` (1080x1350, 4:5), used whole, not redrawn and not cropped. Site files: `assets/updates/116/{analog-delay,bitcrusher,ring-mod,granular}-w360|w630.{jpg,webp}` and the same files in `client/public/assets/updates/116/`. Hebrew, English, Russian, and Arabic all use this English set (there is no Hebrew, Russian, or Arabic poster). The card uses `imagesCarousel`. The frame is the file's own 4:5 ratio (`object-fit: contain`), class `updates-carousel--45`.
- The running line no longer says looper page colors. That control was removed from the app. The old item `sound-fx-looper-pages` keeps the 1.08 Sound FX sentence and drops the color sentence. The user guide no longer describes a looper page name or the 8 page colors (see the note below).
- Home feature tabs (Sound, Mic, Loop, Pad, Drum) show the approved round-2 posters (`client/src/lib/carousel.ts`, `CAROUSEL_VER` `carousel-r2`), in NN order. Sound `sound-01`…`sound-07` replaces `sound-fx`, `sound-fx-knobs`, `sound-fm`, `sound-scales`, `sound-frequencies`, `sound-wave-panel`, `sound-two-keyboards`. Mic `mic-01`…`mic-04` replaces `mic-channels`, `mic-editor`, `mic-lyrics`, `mic-mastering`. Loop `loop-01`…`loop-04` replaces `loop-looper`, `loop-fx`, `loop-editor`, `loop-mixer`. `loop-page-name` is removed and has no replacement. Pad is `pad-01` (replaces `pad-live`) then `pad-02`. Drum is `drum-01`…`drum-05` (`drum-01`…`drum-04` replace `drum-rows`, `drum-fx`, `drum-banks`, `drum-loaded`). Hebrew uses `assets/carousel/he/`. English, Russian, and Arabic use the English artwork (ru and ar folders are copies of en; there are no separate ru or ar posters). Slide `title`, `text`, and `alt` are the approved headlines: Hebrew from the Hebrew line, English from the English line, Russian and Arabic translated from the English line. The top `home112` carousel and the JSON-LD screenshots stay on the 1.15 `home-*` set. To add a later slide, append `{ id, designed }` to that tab, add `carousel.slides[id]` in he, en, ru, and ar, and add the `-w360`/`-w630` webp and jpg files in `assets/carousel/{lang}/` (the Pages build copies them into `client/public`). The approved source PNGs stay in `docs/incoming/carousel-r2/`: `_master-*` at 1080×1920 and the 630×1120 slides, including `pad-02` and `drum-05`. Use those files for later design work. Pages does not publish that folder.

## Guide: looper page name and 8 colors removed

The looper page-name dialog and the 8 page colors are gone from the app. In `languages.*.guide` only: the Loop section `loop-pages` keeps the tap on page numbers 1 to 8 and the channel-name step. It no longer describes a long-press, a page name, or a page color. The colored number strips `assets/guide/c/loop-pages-nums` and `assets/guide/c/loop-head`, and the Page name dialog `assets/guide/c/page-name` and `assets/guide/page-name-phone`, are removed. The getting-started advanced tip, the LIVE lock list, the session Save as sentence, and the FAQ drop the same looper page name and color. Preset pages and drum-style pages still have Edit page name. That is a different control. Do not put the looper page name or the 8 colors back.

## Home: Sound FX worlds and Looper detail (verified on v1.15-smoke-passed)

`languages.*.underHood.features` id `sound-fx` is "Sound FX / 12 worlds" (not 8 bass worlds). `body` is the shared clock rule. `lines` is one line per world 1-12. `soonLabel` and `soonLines` are Analog Delay, Bitcrusher, Ring Mod, and Granular, plus chains of up to 4, marked coming soon in 1.16. They are not in the 1.15 app (`SoundFx.COUNT` is 12).

Id `looper` lists the eight Looper FX by name and the rhythm boxes (1 to 88 or infinity, free loop, follows drum Play, Keep playing). Do not write looper page names or page colors. Do not describe behavior that is only on `cursor/1.16-fixes-af7b`.


## Updates: 1.16 live on Google Play, 1.17 restore preview (2026-11-19)

- Version on Google Play is **1.16** (David, 2026-11-19, Asia/Jerusalem). Item `app-1-16-sfx` is `shipped`. Title and ticker start "On Google Play now: version 1.16" (HE "עכשיו ב-Google Play:", RU "Теперь в Google Play:", AR "الآن على Google Play:"). The card is the full 1.16 What's New in all four languages, from the approved Play what's-new text plus facts in the Play full description and `docs/1.16/README-1.16.md`. Status is live, not "in review" and not "coming soon".
- The `/updates` intro (`pageIntro`) now names 1.16 as the version on Google Play. The 1.15 item stays `shipped` but its title, ticker and summary no longer say "on Google Play now", same pattern as 1.14 after 1.15 shipped.
- New second item `app-1-17-restore`, status `upcoming`. It only states the confirmed 1.17 Factory restore change: in Settings the Factory restore button opens two tick options, drum kits and presets, so you can restore one or both, and Custom folders are always kept. No stills.
- Hebrew copy on this page must not join a prefix letter to a word or number with a hyphen or maqaf (no "ב-Google Play", "ב-19", "ו-Track", "ב-24"). Rephrase: "בחנות Google Play", "ביום 19 בנובמבר 2026", "האפשרות Track", "ברזולוציה של 24 ביט".
- Item `app-1-16-sfx` has a per-item `badge`: HE "זמין בחנות", EN "Available on Google Play", RU "Доступно в Google Play", AR "متاح على Google Play". Other shipped items keep the shared "Ready" / "מוכן" label. 1.17 stays "Coming soon" / "בקרוב".
- Do not change the hero, FAQ, Pro, SEO or Home tabs in this pass; those pages may still mention 1.15 or mark the four new worlds as coming soon until a follow-up.
- `/updates` now renders titles, intros, summaries and bullets with `BidiText`, same helper as Home, so Latin names in Hebrew and Arabic stay together when the line wraps.
- The 1.16 stills are unchanged: `assets/updates/116/{analog-delay,bitcrusher,ring-mod,granular}-w360|w630.{jpg,webp}`.

## Full site on 1.16 (2026-11-19)

David (2026-11-19): the whole site follows 1.16 as it went live on Google Play: images, text, guide, FAQ. No outdated lines. This supersedes the "do not change the hero, FAQ, Pro, SEO or Home tabs" note above and the 1.15 notes on version and size.

- Sources: `/workspace/play-listing/1.16/full-description-{he,en}.txt`, `whats-new-1.16.txt`, `docs/1.16/README-1.16.md` and the 1.16 app code. Never add a feature that is not in them.
- Version **1.16** everywhere (`APP_FACTS.softwareVersion`, hero kicker, FAQ, Pro body, JSON-LD in `client/index.html`). Size **161.7 MB** (`APP_FACTS.fileSize` "161.7MB"; signed Play APK c865bf08 = 169,602,498 bytes, MiB like every earlier size line).
- `underHood.features` id `sound-fx` is "Sound FX / 16 worlds". The four 1.16 worlds sit in `lines` with the other twelve; `soonLabel` and `soonLines` are gone. The selfcheck asserts that the English prerender lists Granular and has no "Coming soon".
- Feature 0 is "Exact Frequency Tuning" (not "Free Tuning"); SEO home descriptions say exact tuning.
- Pro is a one time purchase: no subscription, no in-app purchases, no sign in. There is no demo, free version or trial wording anywhere; the old "free demo" FAQ answer is removed. Exclusive is "at no extra cost" (no "free").
- Drum rows are Kick, Snare, Hi-Hat, Perc, Bass, FX 1, FX 2, Voice (no FX 3). Up to 33 rhythms per kit. Sample picker has eight knobs incl. PAN and PITCH. Sound FX tone knob is **TILT** in text (old images that still show SWEEP keep their alt text until recaptured).
- Hebrew: no hyphen or maqaf between a Hebrew prefix and a word ("ב Pro", "כלול ב Pro", "וגם Voice", "בחנות Google Play", "במחיר ‏24.90 ‏₪"). Latin names keep their own hyphens (Hi-Hat, Boom-Bap, Hi-Tech).
- Home feature tabs (`featureData` in `Home.tsx`) follow the same 1.16 facts as `underHood`.
- Left as is on purpose: Terms and Privacy history paragraphs (closed early access), and "Demo video" labels on style videos (they label a video, not an app demo).
- Image TODOs live in the PR (`AUDIT.md`): Sound tab slides and the hero `home-sound-fx` still show 12 worlds; several guide captures still show FX 3, 8 rhythms, SWEEP or Settings without Panic.

## Site on 1.17 (2026-11-25)

David (2026-11-25): 1.17 is live on Google Play for everyone (listing: version 1.17, updated Nov 24, 2026). The site follows it.

- Homepage order: updates ticker, then the header (feature graphic) and the demo video toggle, as before, then Vision (kicker `01`), then the hero title ("Make music on your phone" / "יוצרים מוזיקה בפלאפון") with the top carousel right under it. Kickers: 01 Vision, 02 story, 03 featuresIntro, 04 underHood, 05 justStart, 06 FAQ, 07 finalCta.
- Header: `assets/feature-graphic-{he,en}-{640,800,1024}` re-encoded from the Google Play 1.17 header `00-header-1024x500.png` (Drive "1.17 Smoked", HE and EN folders). HE uses the HE file; en, ru and ar use the EN file. `FEATURE_GRAPHIC_VER` = `fg-117`.
- Top carousel (`home112`, `play117` in `carousel.ts`): Google Play 1.17 slides 01-08 from Drive "1.17 Smoked", unchanged, in store order: home-sound, home-sound-fx, home-mic, home-looper, home-pad, home-drums, home-samples, home-mix-mastering. ru and ar use the English files. Captions are the headline and subline printed on each slide; alt starts with `n/8:`. home-mixer and home-mastering were removed.
- Feature tabs: 18 slides, sound-01..04, mic-01..04, loop-01..04, pad-01..02, drum-01..04, with the baked FIG number equal to the NN slot. sound-05..11 and drum-05 were removed. `CAROUSEL_VER` is `carousel-r6`.
- Updates: new first item `app-1-17` (`shipped`) with the 1.17 Play "What's new" lines (en-US and iw-IL as published; ru and ar translated from en). `app-1-17-restore` was removed because Factory restore shipped in 1.17. `app-1-16-sfx` no longer says "On Google Play now".
- Version 1.17 in `APP_FACTS.softwareVersion`, hero kicker, FAQ, Pro body (`content.json` and `shared/pro-copy.json`), /updates intro and SEO. Size **161.9 MB** everywhere (hero `stat1`, FAQ, Pro, JSON-LD `fileSize`): signed 1.17 universal APK `L-Studio-1.17-vc18-2801740d.apk` is 169,729,998 B = 161.9 MiB, the same method as 1.14 to 1.16 (APK bytes / 2^20, one decimal). The 1.17 AAB is 165,909,510 B (158.2 MiB); an AAB is the upload bundle, not what Play downloads to a phone.

## Updates: Sound guide 1.19 (2026-12-16)

David (2026-12-16): the three Sound guide carousels moved off the homepage and onto the previous update, the 1.19 card (`#app-1-19` on `/updates`). The guide (`#sound-guide`, `client/src/components/SoundGuide.tsx`) is still the nine Instagram slides (1080x1350, 4:5) in three carousels of three, each with its window name, a short description and a "How to open" line. A tap on a slide opens it full size (Esc or ✕ closes it, the arrows move to the next slide). On a phone each carousel is a swipe row. The homepage goes from the demo video toggle straight into Vision.

- Copy: `shared/sound-guide.json` is the source the page and the prerender snapshot read (`languages.*`: kicker, title, body, openLabel, enlarge, close, prev, next, `carousels[].title` and `carousels[].slides[]` with id, title, text, open, alt). Keep `languages.*.soundGuide` in `content.json` the same; a phone edit there overrides the text on the live page. Window names (FILTER ENV, ECHO, ...) and control names stay in English in all four languages, as in the app.
- How each window opens, from the 1.19 code (`SynthAppUI.kt`, `toggleVoicePopup`), all on the SOUND tab: VOLUME title opens Output, ATTACK Key Click, DECAY or RELEASE Amp Env, SUSTAIN LFO, CUTOFF Filter Env, RESONANCE Resonance, ECHO MIX Echo, GLIDE Pitch Env, and a long press on the DETUNE pedal opens Unison. A second tap on the same title closes the window.
- Images: `assets/sound-guide/{en,he,ru,ar}/{id}-w540.webp`, `-w1080.webp` and `-w1080.jpg` (and the same files in `client/public/assets/sound-guide/`). Each language shows its own translated slides. Ids: fe, res, lfo (carousel 1), amp, kc, pitch (2), unison, echo, out (3). The cache key is `version` in `shared/sound-guide.json` (`sg-119`); bump it when a slide changes. Show the whole slide (`object-fit: contain`).
- The slides are generated from the app code, not drawn by hand: the generator and the English PNGs are in the app repo under `docs/instagram/1.19-sound-guide/` (`src/build.js`, `content.js`, `i18n.js`).

## Top carousel slide 2: 20 Sound FX worlds (2026-12-07)

David (2026-12-07): `home-sound-fx` (top carousel slide 2, FIG. 02) now shows all 20 Sound FX worlds of 1.19 in the same design as the 1.17 poster: "20 effect worlds. Up to four at once." The four 1.19 worlds (Vowel Morph, Worn Tape, Trance Gate, Shimmer Reverb) use their app icons with a gold ring, a "4 NEW IN 1.19" tag, and are the example chain in FIG. A. The TRY line was removed. HE has its own RTL file; en, ru and ar use the English file. Files: `assets/carousel/{en,he,ru,ar}/home-sound-fx-w{360,630}.{jpg,webp}` (and `client/public/`), `CAROUSEL_VER` = `carousel-r8`. Title and alt are under `languages.*.carousel.slides.home-sound-fx`. Source and generator: app repo `docs/instagram/1.19-sound-fx/` (`src/fx.js`, `node fx.js` and `node fx.js he`).

## Updates ticker: latest update only (2026-12-07)

David (2026-12-07): the running ticker under the header shows only the latest update, the first item in `languages.*.updates.items` (now `app-1-19`). Its lines are `ticker` plus `tickerMore[]`, short and interesting facts from that update only, in all four languages. The status label (Ready / מוכן / Готово / جاهז) shows once, on the first line. When a new version ships, put its item first and write its `ticker` and `tickerMore`; older items stay on `/updates` but leave the ticker. Keep `content.json`, `client/public/content.json` and `client/src/lib/updatesFallback.json` the same.

## Sound tab slide 4 and the guide on 1.19 (2026-12-07)

David (2026-12-07): the Sound tab's fourth slide (`sound-04`) is a new FIG. 04 poster, "Four new worlds. / On the last page." (HE "ארבעה עולמות חדשים. / בעמוד האחרון.", RU "Четыре новых мира. / На последней странице.", AR "أربعة عوالم جديدة. / في الصفحة الأخيرة."). It replaces "Sixteen worlds. / Chain up to four." The figures are real 1.19 screens: the last Sound FX page (3 of 3, the four new worlds) and the Shimmer Reverb knobs with a chain of four (5 of 5). HE has its own RTL file from the Hebrew UI. en, ru and ar use the English file. `CAROUSEL_VER` is `carousel-r9`. Copy is `languages.*.carousel.slides.sound-04`.

The user guide follows 1.19 in all four languages. Shared crops, localized text only. New crops under `assets/guide/c/` (and `client/public/assets/guide/c/`): `sfx19-last`, `sfx19-vowel`, `sfx19-tape`, `sfx19-gate`, `sfx19-shimmer`, `pre19-exclusive`, `pre19-custom`, `pre19-options`, `pick19`, `pick19-custom`, `kits19`, `kits19-custom`, and the nine voice windows `vx-filter`, `vx-resonance`, `vx-lfo`, `vx-amp`, `vx-click`, `vx-pitch`, `vx-unison`, `vx-echo`, `vx-output`. Old crops that show 16 worlds, a 2 of 4 page, ten samples on a page, the LOADED tab, or a Load / Save / Edit row are no longer attached.

What the guide now says, from the 1.19 UI: 20 Sound FX worlds, 8 per page (3 pages) with one keyboard and the settings closed, 4 per page (5 pages) with two keyboards or the settings open. The four new worlds and their knobs: Vowel Morph (VOWEL, MORPH, Q, MIX, RATE, SYNC, Transpose), Worn Tape (no separate TONE knob), Trance Gate (PATTERN, DEPTH to 60 dB, no Transpose), Shimmer Reverb (a time effect, no RATE, no SYNC, no Transpose, INTERVAL snaps to +12, +7, +19, or -12). A new section, `voice-panels`, covers the nine windows behind the knobs. Presets: Factory 8 pages, Exclusive 16 pages of 8, Custom pages you add up to 33. Tap the name to load. Options opens Save, Edit, Copy, and Paste. Drum samples: tabs Factory, Exclusive, Genre, Custom (Authentic on Voice), 4 per page, twelve knobs, GAIN from -18 dB to +18 dB, COPY and PASTE. Drum kits use the same Options row, and Custom pages grow with +. LIVE also locks PASTE.

Home Sound blurbs in Hebrew, Russian, and Arabic now say 20 worlds, 128 Exclusive presets, and Custom slots, matching English. FAQ answers that named the LOADED tab, eight knobs, or "64 Factory and 64 Custom" now say Custom, the twelve knobs, and 64 Factory, 128 Exclusive, and Custom pages up to 33. The sound-fx feature body names knobs for the four new worlds too. Historical update items stay as written for those versions. `tipsBeginner` stays 3 and `tipAdvanced` stays 1.

## Site on 1.20 (2026-12-10)

David (via the team lead, 2026-12-10): L Studio 1.20 (versionCode 21) is uploaded to Google Play. The site follows it. Source of truth: the 1.20 Play description (EN and HE) and the grep evidence in FACTS.md (app branch release/1.20 at 3910c4ba). The /pilot section was not touched. No image or design changes.

- Version: `APP_FACTS.softwareVersion` is 1.20 (Privacy, Terms, hero fallback and JSON-LD read it). Static JSON-LD in `client/index.html` says 1.20. Hero kicker, the FAQ answers "Is L Studio on Google Play yet?", "Which devices does it run on" and "What are the Analog Mixer and the Mastering window", Pro body (`content.json` and `shared/pro-copy.json`), `/updates` intro, the updates description in `shared/seo.ts` and the Exclusive presets page intro say 1.20. File size is unchanged (160.5 MB) because no 1.20 source gives a size: it still needs a measured 1.20 APK.
- Updates: new first item `app-1-20` (`shipped`) with ticker and `tickerMore` in all four languages. The three source files hold no 1.20 "What's new" list, so the card says what 1.20 contains (Sound FX, Drums, Looper, Mixer and Mastering, Sound), taken from the Play description and FACTS, and does not claim what changed since 1.19. `app-1-19`, `app-1-18` and `app-1-17` no longer say "on Google Play now".
- Drum samples: "3,696 unique samples" (the Genre bank only) became "4,754 drum samples on the device" (FACTS: 3,696 Genre ogg, 992 pack wavs, 66 vocal wavs). The carousel slide `home-samples` title and alt no longer repeat a number: the baked image still shows "3696 samples, offline" and needs a new image.
- Drum channels: the Experimental kit blurb listed "High, Texture, FX, Vocal". All four languages now say Kick, Snare, Hi-Hat, Perc, Bass, FX 1, FX 2 and Voice (DrumEngine.kt:49). No site text names an FX 3.
- Sound FX: the site already said 20 worlds. Nothing says 16 or 18 except the 1.16 and 1.17 history items, which stay.
- Permissions: the FAQ "Does it work offline?" no longer says the microphone is the "only permission". It names the manifest: microphone, notifications and a foreground audio playback service, and no internet permission.
- Tutorial: the FAQ "I'm new to this" and the Settings guide tip no longer describe a "menu of stations". They say Settings has a Show tutorial guided tour (FACTS: "only a guided tour in Settings"). No "tutorial in every window" claim exists on the site.
- Selfcheck: the Hebrew prerender test now isolates 4,754.
- `client/public/content.json` was behind `content.json` (the deploy workflow copies it). It is the same file again.
- Left on purpose, to decide: the Mic input row (GAIN, HPF, GATE, LOW, PRES, COMP) is in the Play description and on the site, but FACTS.md has no grep for Gate or Comp. "Two keyboards" captions (baked into the sound-03 and home-sound images) describe a second keyboard one octave higher, which FACTS supports; the old "two sounds at once" claim is not on the site. "Sound guide 1.19" and the "4 NEW IN 1.19" tag are baked into images. Factory and Exclusive pages still call a pack a "kit" in places while the Play description says 64 Factory kits in 8 packs and 88 Exclusive kits in 11 packs.

## Homepage header (2026-12-17)

David (2026-12-17): the homepage header is the Play feature graphic with the L logo and the slogan "For analog people in a digital world" (ANALOG in magenta), on cream paper. Same artwork for every language: the HE and EN files are identical. Files: `assets/feature-graphic-{he,en}-{640,1024}.{jpg,webp}` and `-800.webp`, also in `client/public/assets/`. `FEATURE_GRAPHIC_VER` is `fg-118`. Alt text describes the logo and the slogan only. The master is `assets/play-store/google-play-header-1024x500.png`.

Facebook and other link shares use that same header, shown whole: `assets/og-header.jpg` and `client/public/assets/og-header.jpg` (1200x630). The header sits in the center so a square share preview still shows the full slogan. `og:image` in `client/index.html` points at this file. Keep the previous `og-image.jpg` in place for older shares.

Under that header, the homepage shows the same poster strip as Updates (`UpdatesFilmstrip`): the eight English 1.21 posters. The first poster is See the sounds. The line above them says the coming-soon version (1.21) and that version 1.20 is available now in the store. The 1.21 line opens `/updates#app-1-21` (with the language prefix). The 1.20 line opens the Google Play listing. David (2026-12-17): the strip does not run by itself. It scrolls by hand on the homepage and on Updates (drag or touch). The running updates line on the homepage is fuchsia (`#ff3eb5`).
