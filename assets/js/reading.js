// Reading tools: TOC scrollspy, progress bar, sidenotes, copy buttons.
// Every block is optional: without its elements or API it does nothing.
(function () {
  var d = document;
  var w = window;
  var body = d.querySelector(".post-body");
  var clip = navigator.clipboard;
  if (!body) return;

  function $$(s, r) {
    return [].slice.call((r || d).querySelectorAll(s));
  }

  function run(f) {
    try {
      f();
    } catch (e) {}
  }

  // Calls f once per frame at most.
  function frame(f) {
    var t;
    return function () {
      t =
        t ||
        w.requestAnimationFrame(function () {
          t = 0;
          f();
        });
    };
  }

  // Briefly sets a class, e.g. to flash "Copied", and tells screen readers.
  function flash(el, cls, say) {
    var live = d.getElementById("sr-status");
    el.classList.add(cls);
    if (live && say) live.textContent = say;
    setTimeout(function () {
      el.classList.remove(cls);
      if (live) live.textContent = "";
    }, 1500);
  }

  // The active section is the last H2 above 35% of the viewport.
  run(function () {
    var hs = $$("h2[id]", body);
    var links = $$(".toc a, .toc-inline a");
    var cur;
    if (!hs.length || !links.length || !w.IntersectionObserver) return;
    function spy() {
      var id;
      hs.forEach(function (h) {
        if (h.getBoundingClientRect().top < w.innerHeight * 0.35) id = h.id;
      });
      if (id === cur) return;
      cur = id;
      links.forEach(function (a) {
        if (decodeURIComponent(a.hash.slice(1)) === id) {
          a.setAttribute("aria-current", "location");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    }
    var io = new IntersectionObserver(spy, { rootMargin: "0px 0px -65% 0px" });
    hs.forEach(function (h) {
      io.observe(h);
    });
    spy();
  });

  run(function () {
    var bar = d.querySelector(".read-progress");
    var max;
    if (!bar || w.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    function size() {
      max = d.documentElement.scrollHeight - w.innerHeight;
    }
    var paint = frame(function () {
      bar.style.transform =
        "scaleX(" + (max > 0 ? Math.min(1, w.scrollY / max) : 0) + ")";
    });
    w.addEventListener("scroll", paint, { passive: true });
    w.addEventListener("resize", function () {
      size();
      paint();
    });
    w.addEventListener("load", function () {
      size();
      paint();
    });
    size();
    paint();
  });

  // Footnotes: sidenotes from 1100px, a toggled inline note below.
  run(function () {
    var wide = w.matchMedia("(min-width: 1100px)");
    var aside = d.querySelector(".post-aside");
    var end = d.querySelector(".footnotes");
    var notes = [];
    var items = $$("a.footnote-ref", body)
      .map(function (a) {
        return {
          a: a,
          li: d.getElementById(decodeURIComponent(a.hash.slice(1))),
        };
      })
      .filter(function (x) {
        return x.li;
      });
    if (!items.length || !aside || !end) return;

    function build(it, tag, cls) {
      var n = d.createElement(tag);
      var c = it.li.cloneNode(true);
      n.className = cls;
      $$(".footnote-backref", c).forEach(function (b) {
        b.remove();
      });
      $$("[id]", c).forEach(function (e) {
        e.removeAttribute("id");
      });
      n.innerHTML = '<span class="sn-num">' + it.a.textContent + "</span>";
      while (c.firstChild) n.appendChild(c.firstChild);
      return n;
    }

    function block(a) {
      return a.closest("p,li,blockquote") || a;
    }

    var layout = frame(function () {
      var top = aside.getBoundingClientRect().top;
      var y = 0;
      notes.forEach(function (n) {
        y = Math.max(block(n.ref).getBoundingClientRect().top - top, y);
        n.el.style.top = y + "px";
        y += n.el.offsetHeight + 12;
      });
      aside.style.minHeight = y + "px";
    });

    function setup() {
      notes.forEach(function (n) {
        n.el.remove();
      });
      notes = [];
      $$(".fn-inline").forEach(function (n) {
        n.remove();
      });
      items.forEach(function (it) {
        it.a.removeAttribute("aria-expanded");
        it.n = 0;
      });
      end.classList.toggle("visually-hidden", wide.matches);
      aside.style.minHeight = "";
      if (!wide.matches) return;
      items.forEach(function (it) {
        it.n = build(it, "aside", "sidenote");
        it.n.setAttribute("aria-hidden", "true");
        aside.appendChild(it.n);
        notes.push({ ref: it.a, el: it.n });
      });
      layout();
    }

    items.forEach(function (it) {
      it.a.addEventListener("click", function (e) {
        e.preventDefault();
        if (wide.matches) return flash(it.n, "is-on");
        if (it.n) {
          it.n.remove();
          it.n = 0;
        } else {
          it.n = build(it, "div", "fn-inline");
          block(it.a).after(it.n);
        }
        it.a.setAttribute("aria-expanded", String(!!it.n));
      });
    });

    setup();
    wide.addEventListener("change", setup);
    w.addEventListener("resize", layout);
    w.addEventListener("load", layout);
    if (d.fonts) d.fonts.ready.then(layout);
  });

  // Copy buttons and heading links share one delegated listener.
  run(function () {
    if (!clip) return;
    $$(".code-copy").forEach(function (b) {
      b.hidden = false;
    });
    body.addEventListener("click", function (e) {
      var t = e.target.closest(".code-copy, .h-anchor");
      if (!t) return;
      if (t.classList.contains("h-anchor")) {
        clip
          .writeText(location.origin + location.pathname + t.hash)
          .then(function () {
            flash(t, "is-copied", "Link copied");
          });
        return;
      }
      var f = t.closest(".code");
      var c = (
        f.querySelector(".lntd:last-child code") || f.querySelector("pre code")
      ).cloneNode(true);
      $$(".ln", c).forEach(function (n) {
        n.remove();
      });
      clip.writeText(c.textContent).then(function () {
        flash(t, "is-copied", "Code copied");
      });
    });
  });
})();
