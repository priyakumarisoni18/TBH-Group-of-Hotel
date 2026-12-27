# MCP connection

## Current status

This website does **not** currently connect to an MCP server. The booking frontend, Supabase backend, and Resend notifications use normal web APIs; MCP is not required for them.

## If an MCP integration is proposed later

- First document the concrete user need and the exact tools/resources the integration requires.
- Use a trusted, explicitly configured MCP server and least-privilege scopes.
- Do not expose service-role keys, guest personal information, or administrative booking actions to an MCP server by default.
- Require human confirmation before consequential actions such as changing booking status or contacting guests.
- Treat tool results and remote content as untrusted input; validate before display or persistence.
- Record data access and errors without logging secrets or unnecessary personal data.
- Update this document and [ARCHITECTURE.md](./ARCHITECTURE.md) before enabling the integration.

No MCP credentials, server URL, or connection configuration should be added until an approved integration is selected.
