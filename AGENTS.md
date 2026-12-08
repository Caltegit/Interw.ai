Candidate-session video players keep the native browser controls untouched; seek usability comes from the invisible grab strip over the native progress bar (`VideoSeekGrab`), never from a second visible slider and never from forced seeks in the file.

- The external export API (`export-api` function) is read-only and authenticated by the `EXPORT_API_KEY` header secret; it never returns candidate session tokens. Why: lets an external tool pull production data without user accounts.

- Storage policies for the `anon` role never query `public.sessions` (or any RLS-protected table) directly; they call a SECURITY DEFINER helper such as `candidate_media_session_open`. Why: anon cannot read those tables, so an inline EXISTS is always false and silently blocks every candidate upload. After any storage policy change, test a real anon upload to an open session folder.

- The static HTML inside `<div id="root">` in `index.html` mirrors the landing page (pitch, plans, guide links) and is removed by an inline script on every path other than `/`. Why: crawlers without JavaScript read real content, and candidate/app pages never flash it. Keep it, the landing pricing section, the JSON-LD offers and `public/llms.txt` in sync when plans change.
- `public/` holds no API or migration documentation. Why: public files are crawlable.
- Candidates of posts migrated to V2 are redirected by `MigratedProjectGate` (wrapping the candidate landing, device-test and start routes) using the single map in `src/lib/migratedProjects.ts`; in-progress and finished sessions are never redirected, and no post or session data is changed. Why: one place to add migrated posts, and candidates mid-interview can finish.
