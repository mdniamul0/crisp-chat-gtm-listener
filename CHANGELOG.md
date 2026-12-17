# Changelog

## v1.0.0 (2026-11-23)

- First release of the free Crisp Chat GTM listener (checked against the Crisp chatbox client v4.18.3).
- Fires `crisp_chat` on chat open and close, visitor message, reply received (agent, bot or automatic), email added and helpdesk search.
- Marks the first visitor message of each Crisp session (`is_first_message`), also across pages, so one conversation is one lead.
- Waits for Crisp's chatbox code, so it works when GTM loads first. Never creates `window.$crisp` itself.
- Never sends the visitor's email, phone or message text.
