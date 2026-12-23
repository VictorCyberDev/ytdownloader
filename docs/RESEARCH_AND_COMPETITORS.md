# Research and competitor review

Research snapshot: 2026-12-23. Public web research is directional, not a full hands-on audit of every listed product. Pricing and limits must be rechecked before launch.

## Strategic finding

A generic "free image compressor" is a crowded category. A sharper wedge is **requirements-first image preparation**: users specify the actual constraint (maximum bytes, exact dimensions, format, aspect ratio), see the measured output, and understand which requirements are objectively checked versus not assessed.

The differentiation is not a magic compressor. It is a reliable workflow that removes trial-and-error, makes constraints explicit, processes locally, handles batches, and reports truthful outcomes.

## Competitor snapshot

| Product | Position / observed capability | Strategic implication |
|---|---|---|
| TinyPNG | Smart compression; current public page advertises up to 20 images per session, 5 MB each on free web tier. Paid tiers expand limits and features. | Do not compete on generic compression alone. Differentiate on exact requirement targeting, validation and clear privacy evidence. |
| iLoveIMG | Broad suite: compress, resize, crop, convert; supports multiple images in one operation. Premium page advertises unlimited processing and ad-free experience. FAQ/privacy pages explain server handling. | Batch and breadth are table stakes; trust and requirement-specific workflows can be the wedge. |
| Squoosh | Browser-based image optimization with codec/quality controls and visual comparison. | Strong technical competitor for power users; Mizelo must make outcomes easier for non-experts and add requirement-oriented workflow. |
| FreeConvert | Broad file conversion/utility positioning; detailed current plan and privacy review still required. | Competes on format breadth and convenience; avoid matching every format in MVP. |
| CompressJPEG / CompressPNG | Focused compression tools, with bulk workflows and simple intent-matched pages. | Search pages are not enough: make the tool genuinely useful and avoid thin near-duplicate pages. |
| Fotor | Promotes image compression with target sizes such as 20KB/50KB/100KB in public landing copy. | Target-size feature alone is not defensible; quality search, exact output measurement and failure honesty matter. |
| Pi7 | Public page targets image compression to 20–50KB. | Intent is already served by specialist pages; compete on trust, batch reliability and transparent validation. |

### Sources
- TinyPNG pricing: https://tinypng.com/pricing/web
- TinyPNG homepage: https://tinypng.com/
- iLoveIMG compressor: https://www.iloveimg.com/compress-image
- iLoveIMG pricing: https://www.iloveimg.com/pricing
- iLoveIMG FAQ: https://www.iloveimg.com/help/faq
- Squoosh: https://squoosh.app/
- Fotor: https://www.fotor.com/features/image-compressor/
- Pi7: https://image.pi7.org/compress-jpeg-between-20kb-to-50kb

## Public user-problem signals

Public posts show recurring frustration with:
- Portal rejection when output is only a few KB over a limit.
- Quality-slider workflows that require repeated manual exports.
- Very aggressive size targets that can conflict with minimum resolution/readability.
- Uncertainty about whether a private document/photo is uploaded to a third party.
- Repeated compression and dimension adjustment across separate tools.

Examples:
- Reddit discussion of exact-KB compression and form rejection: https://www.reddit.com/r/SideProject/comments/1rgya5v
- Discussion of passport form upload constraints and low-quality/file-size trade-offs: https://www.reddit.com/r/chutyapa/comments/1ilf16y
- User-built local-processing alternative citing privacy and upload concerns: https://www.reddit.com/r/WebApps/comments/1wi7msp
- User-built exact-KB utility and feedback: https://www.reddit.com/r/SideProject/comments/1tqxvmx

These are qualitative signals, not representative survey results. Do not turn them into quantified market-wide complaint rates.

## Competitive gap hypothesis

Build around five promises, each backed by tests:
1. **Constraint-first:** enter a byte ceiling or dimensions rather than guessing a quality percentage.
2. **Truthful output:** show exact bytes and dimensions from the generated file.
3. **Quality-aware search:** find the best feasible quality under a hard size cap; explain infeasible requests.
4. **Batch resilience:** one malformed file must not crash the queue.
5. **Local-first privacy:** no image upload during ordinary processing, verified by network interception.

## Risks and counter-positioning
- Competitors already offer target-size compression; this feature is necessary but insufficient.
- Users may care more about speed and simplicity than a long list of validators.
- Some official photo rules prohibit editing; do not position Mizelo as a universal passport/visa compliance fixer.
- Local processing can struggle on low-memory phones and huge images; test capability and fail gracefully.
- Search volume does not guarantee attainable organic traffic. Head terms are competitive.

## Next research required
- Hands-on flow audit for each major competitor across desktop and mobile.
- Current free-tier limits, accepted formats, max file sizes, privacy retention and pricing confirmed from primary pages.
- Larger review/discussion sample, with deduplicated complaint themes and exact quotations.
- Search-result analysis by country and intent.
- Benchmark processing quality and performance on identical sample files.
