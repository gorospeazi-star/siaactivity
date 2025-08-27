
// SAIAI UI helpers (front-end only) — 2025-08-27
(function(){
  const PAGES = [
    ["Login","login.html"],
    ["Registrar","registrar.html"],
    ["Student","student.html"],
    ["Teacher","teacher.html"],
    ["Librarian","librarian.html"],
    ["Finance","finance.html"]
  ];

  function make(tag, attrs={}, children=[]){
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k,v]) => {
      if(k === "class") el.className = v;
      else if(k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k,v);
    });
    (Array.isArray(children) ? children : [children]).forEach(c => {
      if(c==null) return;
      if(typeof c === "string") el.appendChild(document.createTextNode(c));
      else el.appendChild(c);
    });
    return el;
  }

  // App Bar
  const bar = make("div", {class:"appbar"},
    make("div",{class:"wrap"},[
      make("div",{class:"brand"},[ make("span",{class:"dot"}), make("span",{},["SAI AI"]) ]),
      make("nav",{class:"appnav"},
        PAGES.map(([label,href])=>{
          const a = make("a",{href});
          a.textContent = label;
          if(location.pathname.endsWith(href)) a.style.outline = "2px solid var(--ring)";
          return a;
        })
      )
    ])
  );
  document.addEventListener("DOMContentLoaded", ()=>{
    document.body.prepend(bar);

    // Improve existing tables by wrapping them for scroll
    document.querySelectorAll("table").forEach(t=>{
      if(!t.parentElement.classList.contains("table-wrap")){
        const wrap = make("div",{class:"table-wrap"});
        t.parentNode.insertBefore(wrap, t);
        wrap.appendChild(t);
      }
    });

    // Focus management for better a11y
    document.querySelectorAll("a,button,input,select,textarea").forEach(el=>{
      el.addEventListener("focus", ()=>{ el.style.outline = "2px solid var(--ring)"; el.style.outlineOffset = "2px"; });
      el.addEventListener("blur", ()=>{ el.style.outline = ""; el.style.outlineOffset = ""; });
    });

    // If a logoutBtn exists, make it pretty
    const lg = document.getElementById("logoutBtn");
    if(lg){ lg.classList.add("btn","ghost"); }
  });

  // Toast API
  window.toast = function(msg, type="info"){
    let t = document.querySelector(".toast");
    if(!t){
      t = make("div",{class:"toast"}); document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = "toast show";
    if(type==="success") t.style.borderColor = "var(--ok)";
    else if(type==="warn") t.style.borderColor = "var(--warn)";
    else if(type==="error") t.style.borderColor = "var(--err)";
    setTimeout(()=>{ t.className = "toast"; t.style.borderColor = "var(--border)"; }, 2500);
  };

  // Helper to auto-toast actions bound to .btn[data-toast]
  document.addEventListener("click", (e)=>{
    const el = e.target.closest("[data-toast]");
    if(el){ toast(el.getAttribute("data-toast"), el.getAttribute("data-toast-type") || "info"); }
  });
})();
