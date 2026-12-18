# Step-by-step guide: AI chat widget with Gemini

This guide covers adding a small floating chat widget to the portfolio. It is
written for this repository's Next.js 16 App Router structure and uses the
official Google GenAI JavaScript SDK.

## 0. Secure the API key first

An API key was included in the chat requesting this guide. Treat it as
compromised: open the [Google AI Studio API keys page](https://aistudio.google.com/api-keys),
revoke or delete that key, and create a replacement. Do not reuse the exposed
key or paste the replacement into chat, source code, screenshots, or Git.

Google's current free-tier terms say submitted content may be used to improve
Google products. Use public portfolio details and non-sensitive test questions;
do not invite visitors to submit passwords, personal information, or confidential
content. Check the [current pricing and data terms](https://ai.google.dev/gemini-api/docs/pricing)
before deployment, since free models and quotas can change.

## 1. Decide what the assistant should do

For a first version, support:

- General questions, answered briefly.
- Questions about your public portfolio, skills, and projects.
- A clear response when it does not know a portfolio-specific fact.

The model has broad general knowledge, but it can be wrong or out of date. It
will not automatically search the live web. Add web search only after the basic
chat works.

## 2. Use this request flow

```text
Visitor
  -> floating chat component in the browser
  -> POST /api/chat on this Next.js site
  -> Next.js Route Handler calls Gemini with the private API key
  -> Route Handler returns { "reply": "..." }
```

The browser must never call Gemini with your secret key. Keep the existing
`app/api/backend/[...path]/route.ts` for your portfolio's separate backend
proxy; create a dedicated chat endpoint instead.

## 3. Add the Gemini SDK

From the project root, install Google's JavaScript SDK:

```powershell
npm install @google/genai
```

The official SDK documentation currently recommends the Interactions API for
new projects. Pick a model that is currently available to your AI Studio project
on the free tier; do not assume a model or quota will remain free indefinitely.

## 4. Store the new key locally

Create or update `.env.local` in the repository root:

```env
GEMINI_API_KEY=replace_with_your_new_key
GEMINI_MODEL=replace_with_a_current_free_tier_model_id
```

Use the replacement key only in your local environment. This repository's
`.gitignore` already excludes `.env*` files. **Do not** name the variable
`NEXT_PUBLIC_GEMINI_API_KEY`: Next.js exposes `NEXT_PUBLIC_` variables in
browser JavaScript.

Restart `npm run dev` after changing environment variables. For deployment, add
the same server-only variables in the hosting provider's environment settings;
never put the values in a committed file.

## 5. Create the server endpoint

Create `app/api/chat/route.ts`. It should export a `POST` handler and do these
things in order:

1. Parse the JSON body and validate it. Require a non-empty message, impose a
   reasonable character limit (for example, 1,000 characters), and validate
   every history item and role.
2. Limit the amount of conversation history sent to Gemini (for example, the
   most recent 6 messages). Do not accept the model name or system instructions
   from the browser; choose those on the server.
3. Check that `GEMINI_API_KEY` and `GEMINI_MODEL` exist. If not, return a clear
   server error without attempting a provider request.
4. Use `@google/genai` and the documented `client.interactions.create()` method.
   Set server-owned system instructions, pass the current message and bounded
   history in the format documented by the SDK, and cap the response length.
5. Return only the assistant's text, for example
   `{ "reply": interaction.output_text }`.
6. Handle invalid input with `400`, rate limits with `429`, and provider or
   configuration failures with an appropriate error response. Log enough to
   diagnose failures, but do not log API keys or full visitor conversations.

For a beginner-friendly privacy choice, keep chat history in React state and
send only a short recent history with each request. The Interactions API stores
interactions by default when using its server-side conversation feature; review
its [data retention documentation](https://ai.google.dev/gemini-api/docs/interactions-overview)
and use its stateless option if you do not need provider-side conversation
storage.

Suggested system-instruction goals:

- Be a concise, friendly portfolio assistant.
- Use only the supplied public portfolio information for questions about the
  portfolio; do not invent experience, projects, or contact details.
- For general questions, answer briefly and state uncertainty when appropriate.
- Do not claim to have searched the web or know current events.

## 6. Build the chat component

Create a client component such as `app/Components/AIChatWidget.jsx` and its
stylesheet such as `app/Styles/AIChatWidget.css`. The component should:

- Show a fixed “Ask AI” launcher and open/close a compact chat panel.
- Keep messages in component state; no database or account system is needed for
  the first version.
- Submit to your own endpoint with `fetch("/api/chat", ...)`.
- Show a pending state, prevent accidental duplicate sends, and display a
  helpful retry message if the network or provider fails.
- Include a clear-chat action and a few suggested questions, such as “What
  projects have you built?”

For accessibility, use real buttons and a labeled text input or textarea. Make
the launcher expose its expanded state and the panel it controls; announce new
assistant messages politely; support keyboard use and a visible close button.
Keep the panel usable on narrow screens. Render model output as text rather than
injecting it as HTML.

## 7. Add it to the site

`app/layout.tsx` is the shared root layout. Import and render the widget after
`{children}` there if it should appear on every route. The root layout can remain
a Server Component; the widget itself is the client component.

Because the root layout also wraps `/login` and `/Projects`, decide whether the
chat belongs on those pages too. If not, render it only on the public portfolio
pages instead of placing it globally.

## 8. Test locally

Run `npm run dev`, then check the widget on desktop and a narrow/mobile viewport:

- Open and close it with mouse and keyboard.
- Ask a general question and a question about a public project.
- Send a follow-up and confirm the recent conversation context is included.
- Try an empty or overlong message and confirm it is rejected.
- Temporarily remove the local key and confirm the UI shows an error rather
  than appearing to succeed.
- Inspect the browser Network panel: it should call `/api/chat`; the Gemini key
  must not appear in the request, response, rendered page, or client bundle.

Before deploying, run:

```powershell
npm run build
npm run lint
```

## 9. Protect a public deployment

A public chat endpoint can consume your provider quota. Before sharing it:

- Set a modest input and output limit.
- Add rate limiting at the hosting layer or through a rate-limit service.
  In-memory limits inside a serverless function are not a reliable global
  limit.
- Review Gemini usage and current free-tier limits regularly.
- Explain briefly in the UI that responses are AI-generated and may be
  inaccurate; avoid collecting or storing visitor conversations.

## References

- [Gemini API quickstart (JavaScript)](https://ai.google.dev/gemini-api/docs/quickstart?lang=node)
- [Gemini API key guidance](https://ai.google.dev/gemini-api/docs/api-key)
- [Gemini Interactions API](https://ai.google.dev/gemini-api/docs/interactions-overview)
- [Gemini API pricing and free-tier terms](https://ai.google.dev/gemini-api/docs/pricing)
- [Next.js Route Handlers](https://nextjs.org/docs/app/api-reference/file-conventions/route)
- [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables)
