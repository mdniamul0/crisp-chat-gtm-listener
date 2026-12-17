# Crisp Chat GTM Event Listener

**Free Google Tag Manager listener for Crisp chat tracking.** It fires a `crisp_chat` event when the chat opens, when a visitor sends a message, when an agent, bot or automatic message replies and when the visitor adds an email, and it marks the first message of each conversation, so you can track Crisp chats as leads in GA4, Google Ads and Meta.

![Crisp Chat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/crisp-chat-gtm-listener/

---

## What it does

Crisp's chatbox code gives your page the `$crisp` API. This listener binds to Crisp's own events with `$crisp.push(["on", ...])` and pushes one clean event.

```js
{
  event: 'crisp_chat',
  chat_action: 'message_sent', // chat_opened, message_sent, message_received, email_added, helpdesk_searched, chat_closed
  message_from: 'visitor',     // visitor, agent, bot or auto_message
  is_first_message: true,      // first visitor message of this Crisp session
  page_path: '/pricing/'
}
```

Built-in safety:

- Works when GTM loads before Crisp (a script that calls `$crisp` right away fails with "$crisp is not defined")
- Never creates `window.$crisp` itself: Crisp's install code sets `window.$crisp = []` and would wipe it
- One lead per conversation: `is_first_message` is true once per Crisp session, also across pages
- Tells agent replies apart from Crisp bot, AI and automatic messages
- Never sends the visitor's email, phone or message text (the old script sent the plain email with every event)

Note: Crisp keeps **one handler per event**. If another script also uses `$crisp.push(["on", ...])` for the same event, the one set last wins. Keep one Crisp tracking script.

## Install in 6 steps

1. Keep the Crisp chatbox code or plugin on your site. Remove other `$crisp.push(["on", ...])` tracking code.
2. **GTM → Tags → New → Custom HTML.** Paste [`crisp-chat-gtm-listener.html`](crisp-chat-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `crisp_chat`. For leads add `chat_action equals message_sent` and `is_first_message equals true`.
4. **Variables → New → Data Layer Variable**: `chat_action`, `message_from`, `is_first_message`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Contact` event on the lead trigger.
6. **Preview**, open the chat, send a test message, reply from the Crisp inbox, check Tag Assistant, then **Publish**.

## Files

| File | What it is |
|---|---|
| `crisp-chat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `crisp-chat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/crisp-chat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/crisp-chat-gtm-listener/#advanced

## Need more data? Advanced version

The free code tells you when a conversation starts and who replied. The **advanced version** also sends the email, phone and name from Crisp (SHA-256 hashed), the Crisp session ID, agent name, the seconds until the first agent reply, message counts, helpdesk results, UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/crisp-chat-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Using another chat tool? See the [Smartsupp listener](https://mdniamul.com/gtm-event-listeners/smartsupp-gtm-listener/) and the [Zendesk Chat listener](https://mdniamul.com/gtm-event-listeners/zendesk-chat-gtm-listener/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** GTM or Crisp does not load on the page, the chat loads more than a minute after GTM, or another script replaced the handlers.
- **See what Crisp sends:** run `$crisp.push(["on","message:received",m=>console.log(m)])` in the console (this replaces the listener's handler until you reload).
- **Some events stopped after adding a plugin:** that plugin also binds `$crisp` events. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Crisp is a trademark of Crisp IM SAS. This project is not made by Crisp.
