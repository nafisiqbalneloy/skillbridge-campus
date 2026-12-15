// Demo only: the chat box works without a server. A sent message is just added to the screen.
(function () {
  var form = document.getElementById('chat-form');
  var box = document.getElementById('chat-messages');
  var input = document.getElementById('chat-input');
  if (!form || !box) { return; }
  box.scrollTop = box.scrollHeight;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) { return; }
    var msg = document.createElement('div');
    msg.className = 'msg mine';
    var p = document.createElement('div');
    p.textContent = text;                       // textContent, never innerHTML
    var t = document.createElement('small');
    t.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    msg.appendChild(p); msg.appendChild(t);
    box.appendChild(msg);
    box.scrollTop = box.scrollHeight;
    input.value = '';
  });
})();
