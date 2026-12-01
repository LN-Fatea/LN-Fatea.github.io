# Refinement plan: December 7–11, 2026

Keep the current release live while reviewing next week's changes locally. ASCII remains the default portrait, preserving the full source composition. Use only LN-Fatea or Leo publicly. No new personal details or invented content.

## Monday: Baseline and visual cleanup
- Capture landing, profile, projects, blog and article layouts at 1440px, 768px and 390px.
- Record image/script transfer sizes, layout shifts and idle activity.
- Review ASCII character density at actual display sizes; retain figure, sword and complete shadow.
- Consolidate CSS overrides without changing the approved appearance.
Acceptance: no cropping, horizontal overflow, illegible text or unnecessary idle work.

## Tuesday: Navigation transitions
- Landing to profile: outgoing title fade followed by artwork and introduction, 400–550ms total.
- Between sections: stable header, content fade and 6–10px movement, 180–250ms.
- Prototype a moving active underline with a simple fallback.
- Check the installed Astro version before choosing its navigation APIs.
- Preserve real links, browser history, scroll restoration and focus. Avoid duplicate terminal listeners after navigation.
Acceptance: rapid clicks and Back/Forward work; content remains reachable without JavaScript; reduced motion removes movement.

## Wednesday: Artwork viewer and text effects
- Add an accessible artwork dialog with fit, zoom, reset, close, Escape and focus restoration.
- Preserve a direct image link as fallback. Provide visible zoom controls, not gestures alone.
- Keep one-shot heading shimmer and flowing link underlines; paragraphs stay static.
- Compare an optional one-time landing-name reveal, preserving accessible text and stable layout.
Acceptance: keyboard and touch work, no hover-only functionality, no idle animation loops or cursor-following shaders.

## Thursday: Terminal utility
- Add command/path Tab completion; empty input must not trap normal Tab focus navigation.
- Group help with examples; return clickable real links for ls output.
- Add bounded session history with graceful handling of unavailable browser storage.
- Test unknown commands, invalid paths, history bounds and safe text-only output.
- Add static published-content search only when real posts/projects exist; exclude drafts.
- Consider motion off with a matching visible setting. Respect OS reduced motion.
Defer additional themes and Rust/WASM until there is a concrete useful demonstration.

## Friday: Review and release candidate
- Build production and confirm drafts are excluded and approved public names are used.
- Verify keyboard operation, reduced motion, no-JavaScript fallbacks, long titles, mobile layouts, modal focus and repeated navigation.
- Compare performance against Monday's baseline; investigate layout shifts and ongoing idle work.
- Present screenshots and motion recordings, document tradeoffs, and obtain approval for this next release.

## Priority and input
Priority: portrait viewer, reliable navigation, terminal completion, then optional effects. Search and reading progress follow published content.
Owner input: review ASCII density, decide whether the one-time text reveal suits the site, and supply blog/project content when ready. This is a work plan, not a scheduled automation.
