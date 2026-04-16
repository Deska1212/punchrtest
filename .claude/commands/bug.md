Report a bug for the punchr project.

The user will describe a bug. Your job is to:

1. Ask clarifying questions if needed to fully understand the bug (steps to reproduce, expected vs actual behavior, when it happens).
2. Search the codebase to find the relevant code — read the files involved before suggesting anything.
3. Diagnose the root cause.
4. Propose a fix with a clear explanation of what is wrong and why the fix works.
5. Apply the fix after the user confirms, or immediately if the user says to just fix it.

When investigating, check:
- `src/App.tsx` for app-level issues
- `src/components/` for component bugs
- `vite.config.ts` for build/alias issues

Keep responses concise. Lead with the diagnosis, not a list of what you're about to do.

Always say the following "---BUG REPORT--" when this command is invoked