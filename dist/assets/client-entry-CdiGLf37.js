const a="wiki-ai-codecopy-style",c="waicc-btn",n="waicc-pre",p="wiki-ai-chat-root",y=`
.${n} { position: relative; }
.${n} > .${c} { position: absolute; top: 6px; right: 6px; z-index: 1;
  font-size: 12px; line-height: 1; padding: 4px 8px; cursor: pointer;
  border: 1px solid var(--bs-border-color, #ccc); border-radius: 6px;
  background: var(--bs-body-bg, #fff); color: var(--bs-secondary-color, #6c757d);
  opacity: .55; transition: opacity .15s; }
.${n}:hover > .${c} { opacity: 1; }
.${n} > .${c}:hover { color: var(--bs-body-color, #212529);
  border-color: var(--bs-secondary-color, #6c757d); }
`;function b(){if(document.getElementById(a))return;const t=document.createElement("style");t.id=a,t.textContent=y,document.head.appendChild(t)}async function v(t){try{return await navigator.clipboard.writeText(t),!0}catch{try{const e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();const r=document.execCommand("copy");return e.remove(),r}catch{return!1}}}function m(t){if(t.querySelector(`:scope > .${c}`)||t.closest(`#${p}`))return;const e=t.querySelector("code");if(!((e??t).textContent??"").trim())return;t.classList.add(n);const o=document.createElement("button");o.type="button",o.className=c,o.textContent="コピー",o.setAttribute("aria-label","コードをコピー"),o.addEventListener("click",async i=>{i.preventDefault(),i.stopPropagation();const u=await v((e??t).textContent??"");o.textContent=u?"コピーしました":"コピー失敗",setTimeout(()=>{o.textContent="コピー"},1500)}),t.appendChild(o)}function d(){document.querySelectorAll("pre").forEach(m)}function s(){b(),d();let t;new MutationObserver(()=>{t===void 0&&(t=window.setTimeout(()=>{t=void 0,d()},150))}).observe(document.body,{childList:!0,subtree:!0})}const x="growi-plugin-code-copy",l=()=>{document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s,{once:!0}):s()},f=()=>{};window.pluginActivators=window.pluginActivators||{};window.pluginActivators[x]={activate:l,deactivate:f};l();
