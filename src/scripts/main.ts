const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function setupLinks() {
  document.querySelectorAll<HTMLAnchorElement>("a[data-o]").forEach((a) => {
    const raw = a.dataset.o;
    if (!raw) return;
    a.href = atob(raw).split("").reverse().join("");
    a.removeAttribute("data-o");
  });
}

function setupForm() {
  const form = document.getElementById("cform") as HTMLFormElement | null;
  if (!form) return;
  const btn = form.querySelector<HTMLButtonElement>(".cform-send");
  const label = btn?.querySelector("span");
  const status = form.querySelector<HTMLElement>(".cform-status");
  const idle = label?.textContent ?? "";
  const fields = form.querySelector<HTMLElement>(".cform-fields");
  const done = form.querySelector<HTMLElement>(".cform-done");
  form.querySelector(".cform-again")?.addEventListener("click", () => {
    if (!fields || !done) return;
    done.hidden = true;
    fields.hidden = false;
    form.classList.remove("sent");
    form.querySelector<HTMLInputElement>("input[name=name]")?.focus();
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity() || !btn || !status) return;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, unknown>;
    if (data.botcheck) return;
    if (form.querySelector(".cf-turnstile") && !data["cf-turnstile-response"]) {
      status.textContent = status.dataset.fail ?? "";
      status.className = "cform-status fail";
      return;
    }
    delete data.botcheck;
    delete data["cf-turnstile-response"];
    if (!data.company) delete data.company;
    data.access_key = form.dataset.key;
    data.subject = `${form.dataset.subject}: ${String(data.name ?? "")}`;
    data.from_name = "adibraed.dev";
    btn.disabled = true;
    if (label) label.textContent = btn.dataset.sending ?? idle;
    status.textContent = "";
    status.className = "cform-status";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("rejected");
      form.reset();
      if (fields && done) {
        form.style.minHeight = `${form.offsetHeight}px`;
        fields.hidden = true;
        done.hidden = false;
        form.classList.add("sent");
        done.querySelector<HTMLElement>(".cform-again")?.focus({ preventScroll: true });
      }
    } catch {
      status.textContent = status.dataset.fail ?? "";
      status.classList.add("fail");
    } finally {
      btn.disabled = false;
      if (label) label.textContent = idle;
      (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    }
  });
}

function setupEmail() {
  const el = document.getElementById("email") as HTMLAnchorElement | null;
  const btn = document.getElementById("copy") as HTMLButtonElement | null;
  if (!el) return;
  const addr = el.href.replace(/^mailto:/, "");
  el.textContent = addr;
  if (!btn || !navigator.clipboard) return;
  btn.hidden = false;
  const label = btn.querySelector("span");
  const original = label?.textContent ?? "";
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(addr);
      if (label) label.textContent = btn.dataset.done ?? original;
      btn.classList.add("done");
      setTimeout(() => {
        if (label) label.textContent = original;
        btn.classList.remove("done");
      }, 1800);
    } catch {
      el.focus();
    }
  });
}

function setupReveal() {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (reduced || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js-reveal");
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  items.forEach((i) => io.observe(i));
}

function setupProgress() {
  const bar = document.querySelector<HTMLElement>(".progress");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

function setupName() {
  const name = document.querySelector<HTMLElement>(".name");
  const letters = Array.from(document.querySelectorAll<HTMLElement>(".name .ch"));
  if (!name || !letters.length) return;
  const apply = (fn: (el: HTMLElement, i: number) => [number, number]) => {
    letters.forEach((el, i) => {
      const [wdth, wght] = fn(el, i);
      el.style.fontVariationSettings = `"wdth" ${wdth.toFixed(1)}, "wght" ${wght.toFixed(0)}`;
    });
  };
  if (reduced) return;

  let pointer: { x: number; y: number } | null = null;
  let t0 = performance.now();
  let frame = 0;

  const tick = (now: number) => {
    if (pointer) {
      const p = pointer;
      apply((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - p.x, r.top + r.height / 2 - p.y);
        const k = Math.max(0, 1 - d / 420);
        return [100 + 14 * k, 380 + 420 * k];
      });
    } else {
      const t = (now - t0) / 1000;
      apply((_, i) => {
        const s = (Math.sin(t * 1.1 - i * 0.6) + 1) / 2;
        return [100 + 6 * s, 420 + 220 * s];
      });
    }
    frame = requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e?.isIntersecting) frame = requestAnimationFrame(tick);
  });
  io.observe(name);

  if (finePointer) {
    const hero = document.querySelector<HTMLElement>(".hero");
    hero?.addEventListener("pointermove", (e) => {
      pointer = { x: e.clientX, y: e.clientY };
    });
    hero?.addEventListener("pointerleave", () => {
      pointer = null;
      t0 = performance.now();
    });
  }
}

function setupCursor() {
  const dot = document.querySelector<HTMLElement>(".cursor");
  if (!dot || !finePointer || reduced) return;
  document.documentElement.classList.add("has-cursor");
  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let cx = x;
  let cy = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX;
    y = e.clientY;
    const target = e.target as HTMLElement | null;
    dot.classList.toggle("big", !!target?.closest("a, button, .tilt"));
  });
  const loop = () => {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    dot.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  };
  loop();
}

function setupMagnet() {
  if (!finePointer || reduced) return;
  document.querySelectorAll<HTMLElement>(".magnet").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.08}px, ${dy * 0.12}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

function setupTilt() {
  if (!finePointer || reduced) return;
  document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-py * 2.5).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(px * 3.5).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

function setupCounters() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-count]");
  if (reduced || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const el = e.target as HTMLElement;
      const raw = el.dataset.count ?? "";
      const match = raw.match(/^([\d.,]+)(.*)$/);
      if (!match) continue;
      const digits = match[1] ?? "";
      const suffix = match[2] ?? "";
      const sep = digits.includes(",") ? "," : digits.includes(".") ? "." : "";
      const target = Number(digits.replace(/[.,]/g, ""));
      const start = performance.now();
      const dur = 1600;
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - k, 4);
        const n = Math.round(target * eased);
        const s = sep ? n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(n);
        el.textContent = s + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  nodes.forEach((n) => io.observe(n));
}

function setupDemo() {
  const stage = document.querySelector<HTMLElement>("[data-demo]");
  if (!stage) return;
  const msgs = Array.from(stage.querySelectorAll<HTMLElement>("[data-step]"));
  const typing = stage.querySelector<HTMLElement>("[data-typing]");
  const card = stage.querySelector<HTMLElement>("[data-card]");
  const fields = Array.from(stage.querySelectorAll<HTMLElement>("[data-field]"));
  const toast = stage.querySelector<HTMLElement>("[data-toast]");
  const chat = stage.querySelector<HTMLElement>("[data-chat]");
  if (!typing || !card || !toast || !chat) return;

  const showAll = () => {
    msgs.forEach((m) => m.classList.add("on"));
    fields.forEach((f) => f.classList.add("on"));
    card.dataset.col = "2";
    toast.classList.add("on");
  };
  if (reduced) {
    showAll();
    return;
  }

  let visible = false;
  let running = false;
  new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting;
    if (visible && !running) void run();
  }, { threshold: 0.25 }).observe(stage);

  const reset = () => {
    msgs.forEach((m) => m.classList.remove("on"));
    fields.forEach((f) => f.classList.remove("on"));
    typing.classList.remove("on");
    toast.classList.remove("on");
    card.dataset.col = "0";
    card.classList.remove("pop");
  };

  const say = async (i: number) => {
    const m = msgs[i];
    if (!m) return;
    if (m.classList.contains("msg-agent")) {
      chat.appendChild(typing);
      typing.classList.add("on");
      await sleep(1100);
      typing.classList.remove("on");
    }
    chat.insertBefore(m, typing);
    m.classList.add("on");
    await sleep(m.classList.contains("msg-agent") ? 1300 : 1000);
  };

  const run = async () => {
    running = true;
    while (visible) {
      reset();
      await sleep(600);
      card.classList.add("pop");
      await say(0);
      await say(1);
      fields[0]?.classList.add("on");
      await say(2);
      fields[1]?.classList.add("on");
      card.dataset.col = "1";
      await sleep(500);
      await say(3);
      await say(4);
      fields[2]?.classList.add("on");
      card.dataset.col = "2";
      await sleep(700);
      toast.classList.add("on");
      await sleep(3400);
    }
    running = false;
  };
}

function setupSmil() {
  if (!reduced) return;
  document.querySelectorAll<SVGSVGElement>("svg.illus").forEach((s) => s.pauseAnimations());
}

setupLinks();
setupEmail();
setupForm();
setupReveal();
setupProgress();
setupName();
setupCursor();
setupMagnet();
setupTilt();
setupCounters();
setupDemo();
setupSmil();
