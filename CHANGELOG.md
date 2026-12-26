# Changelog

## Unreleased

- TypeScript 7.1. The Node.js types stay at 24, the version in use
- [SECURITY.md](SECURITY.md) says how long a report stays private

## 1.0.0 (26 December 2026)

- Moved from the Mastra version of August 2025 to 1.91, with fixed versions and a lock file in place of "latest"
- The weather codes and the calls to Open-Meteo have their own file, `src/mastra/weather.ts`. Before, the codes were written down twice, and one list missed the freezing rain and the showers
- The tool says which service failed when Open-Meteo doesn't answer
- Tests that need no network, a check on every push, CodeQL and weekly update requests
- The license is now Apache-2.0, like the template. `package.json` said ISC by mistake

## August 2025

- First version from the Mastra weather agent template
