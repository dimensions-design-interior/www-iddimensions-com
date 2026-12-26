Dimensions Designs Interior – AI SEO Upgrade

Objective

Improve website SEO and AI search readiness using the AgentFirst AI Readiness Report dated 26 December 2026.

Current reported score: 75/100
Target: 90+/100 (aspirational, not guaranteed).

Mandatory Rules

- Work only on branch "ai-seo-agent-readiness-upgrade".
- Never modify or merge into main.
- Do not deploy to production.
- Preserve existing website design and functionality.
- Do not invent projects, testimonials, prices, discounts or business claims.

Implementation Tasks

1. Audit and improve offer and pricing clarity.
2. Improve AI search visibility and buyer-focused content.
3. Create a verified "/llms.txt".
4. Audit and correct JSON-LD structured data.
5. Review the existing consultation enquiry process and recommend a free or low-cost booking solution.

Validation

- Check all page metadata.
- Validate JSON-LD.
- Check internal links.
- Preserve forms and WhatsApp integration.
- Review mobile responsiveness.
- Document every change.

Deliverables

- Audit report.
- Modified and new files list.
- Validation results.
- Manual configuration requirements.
- No production deployment or merge.

Implementation notes

- Shared page metadata continues to provide canonical URLs, titles, descriptions, Open Graph and Twitter tags. Redundant root-level social tags and the obsolete meta-keywords list were removed.
- Business JSON-LD no longer advertises generic Offers or an unverified reservation action. No review, rating or price claims are emitted as structured data.
- The kitchen cost FAQ now explains the factors used for a project-specific quote without unsupported price comparisons. Turnkey guidance clarifies inclusions and exclusions.
- `public/llms.txt` uses the site identity, address, services and routes already present in this repository.
- Keep the existing consultation form and WhatsApp follow-up as the no-new-service enquiry and scheduling flow. No calendar provider or credentialed integration was added; the studio can assess a no-cost appointment scheduler later if self-service time slots are needed.
- Local build, type-check, focused SEO tests and llms.txt route checks are the validation scope. Do not deploy or merge this branch.
