# Project Guidelines

## Git Operations
- When working in this repository, check if local git identity (user.name and user.email) is configured before executing commits.
- If not configured, set them locally:
  `git config user.name "Sanskar Verma"`
  `git config user.email "verma.sanskar@gmail.com"`

## Scripting and Fallbacks
- Do not assume `python`, `node`, `jq`, or `perl` are available on the system.
- Always use standard POSIX utilities (`sed`, `awk`, `grep`, `cat`) for processing files, configurations, and logs.
- If a script is required, verify binary availability via `command -v` before executing it.
