# ClassRescue
Type what went wrong; the app repairs today's timetable and writes a student notice.

## Deploy (Vercel)
1. Get an API key from the Claude Console (API use is billed).
2. In this folder run `npx vercel`.
3. Run `npx vercel env add ANTHROPIC_API_KEY`, then `npx vercel --prod`.
4. Open the URL in a private window. The status must NOT say "(basic reader)".

## How it works
- AI (`api/parse.js`) only turns the message into unavailable teachers/rooms and hours.
- Code in `index.html` picks replacements by backtracking, then runs a separate clash check.
- Later disruptions start from the updated timetable.
- If the AI call fails, a keyword reader takes over.

## Assumptions
Any listed free teacher can cover any subject. Classes do not change time.
