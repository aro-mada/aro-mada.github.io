(function () {
  function addEye(input) {
    if (!input || input.getAttribute("data-eye")) return;
    input.setAttribute("data-eye", "1");
    var parent = input.parentNode;
    if (!parent) return;
    var wrap = document.createElement("div");
    wrap.style.position = "relative";
    wrap.style.width = "100%";
    parent.insertBefore(wrap, input);
    wrap.appendChild(input);
    input.style.paddingRight = "52px";
    input.style.boxSizing = "border-box";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "\uD83D\uDC41\uFE0F";
    btn.style.position = "absolute";
    btn.style.right = "6px";
    btn.style.top = "50%";
    btn.style.transform = "translateY(-50%)";
    btn.style.background = "none";
    btn.style.border = "none";
    btn.style.fontSize = "20px";
    btn.style.padding = "8px";
    btn.onclick = function () {
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "\uD83D\uDE48" : "\uD83D\uDC41\uFE0F";
    };
    wrap.appendChild(btn);
  }
  function scan() {
    var list = document.querySelectorAll('input[type="password"]');
    for (var i = 0; i < list.length; i++) addEye(list[i]);
  }
  function start() {
    scan();
    if (window.MutationObserver && document.body) {
      new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
