/* Crisp listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnCrispListener) return; // tag fired twice: keep one copy
  window.__mdnCrispListener = true;

  var EVENT = 'crisp_chat';
  var seen = {};

  function sessionId() {
    try { return (window.$crisp && typeof window.$crisp.get === 'function' && window.$crisp.get('session:identifier')) || ''; } catch (e) { return ''; }
  }

  function push(action, extra) {
    var d = { event: EVENT, chat_action: action, message_from: '', is_first_message: false, page_path: location.pathname };
    for (var k in extra) if (extra.hasOwnProperty(k)) d[k] = extra[k];
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(d);
  }

  // First visitor message of a Crisp session (kept across pages)
  function isFirst() {
    var key = 'mdn_crisp_first_' + (sessionId() || 'x');
    try { if (localStorage.getItem(key)) return false; localStorage.setItem(key, '1'); return true; }
    catch (e) { if (seen[key]) return false; seen[key] = 1; return true; }
  }

  function once(m) {
    var id = m && typeof m === 'object' && m.fingerprint;
    if (!id) return true;
    if (seen[id]) return false;
    seen[id] = 1;
    return true;
  }

  function from(m) {
    var u = (m && m.user) || {};
    if (u.user_id === 'urn:crisp.im:bot:0' || u.user_id === 'urn:crisp.im:hugo:0') return 'bot';
    if (u.type === 'website') return 'auto_message';
    return 'agent';
  }

  function on(name, fn) {
    window.$crisp.push(['on', name, function () { try { fn.apply(null, arguments); } catch (e) {} }]);
  }

  function bind() {
    on('chat:opened', function () { push('chat_opened', {}); });
    on('chat:closed', function () { push('chat_closed', {}); });
    on('message:sent', function (m) {
      if (!once(m)) return;
      push('message_sent', { message_from: 'visitor', is_first_message: isFirst() });
    });
    on('message:received', function (m) {
      if (!once(m)) return;
      if (m && m.from && m.from !== 'operator') return;
      push('message_received', { message_from: from(m) });
    });
    // the email itself is never sent here
    on('user:email:changed', function () { push('email_added', {}); });
    on('helpdesk:queried', function () { push('helpdesk_searched', {}); });
  }

  // Wait for Crisp's install code (window.$crisp). Never create $crisp
  // here: Crisp's snippet sets window.$crisp = [] and would wipe it.
  (function wait(tries) {
    if (window.$crisp && typeof window.$crisp.push === 'function') return bind();
    if (tries < 240) setTimeout(function () { wait(tries + 1); }, 250); // up to 60 seconds
  })(0);
})();
