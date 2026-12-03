
        const CONFIG = { whatsapp: "", endpoint: "" }; // set whatsapp (e.g. 923001234567) and endpoint (POST URL) when verified
        const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
        const nav = $("#nav"), b = $("#burger"); b.onclick = () => { const o = nav.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.textContent = o ? "✕" : "☰" };
        $$("nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); b.textContent = "☰"; b.setAttribute("aria-expanded", false) }));
        const secs = $$("main section[id]"), links = $$("nav a:not(.btn)");
        new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id)) }), { rootMargin: "-45% 0px -50% 0px" }).observe && secs.forEach(s => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id)) }), { rootMargin: "-45% 0px -50% 0px" }).observe(s));
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }), { threshold: .1 }); $$(".rv").forEach(x => io.observe(x));
        const GL = [["Project exterior", "e3"], ["Building architecture", "e5"], ["Apartments", "i_full"], ["Interior spaces", "i_d"], ["Commercial shops", "s_full"], ["Fish market", "f4"], ["Grocery market", "g4"], ["Floor plans", ""]]; const g = $("#gal"); GL.forEach(([t, k]) => { g.insertAdjacentHTML("beforeend", k ? `<button class="ph pic" style="aspect-ratio:4/3;margin:0" data-lb="${t}"><img data-i="${k}" alt="${t}, conceptual rendering" loading="lazy"></button>` : `<button class="ph" style="aspect-ratio:4/3;margin:0" data-lb="${t}">Floor plans: coming soon</button>`) });
        $$("img[data-i]").forEach(i => i.src = IMG[i.dataset.i]);
        const lb = $("#lb"); document.addEventListener("click", e => { const t = e.target.closest("[data-lb]"); if (t) { $("#lbt").textContent = t.dataset.lb; const im = t.querySelector("img") || (t.closest("article") || document).querySelector("img"); $("#lbi").hidden = !im; if (im) { $("#lbi").src = im.src; $("#lbi").alt = im.alt } lb.showModal() } const p = e.target.closest("[data-pick]"); if (p) $("#i").value = p.dataset.pick }); $("#lbx").onclick = () => lb.close();
        if (CONFIG.whatsapp) { const w = $("#wa"); w.href = "https://wa.me/" + CONFIG.whatsapp; w.hidden = false; $("#wanote").hidden = true }
        const f = $("#f"), msg = $("#msg");
        function bad(el, t) { el.parentElement.querySelector(".err").textContent = t || ""; return !!t }
        f.addEventListener("submit", async e => {
            e.preventDefault(); msg.className = ""; if (f.website.value) return;
            let x = 0; x |= bad(f.name, f.name.value.trim().length < 2 ? "Enter your full name." : "");
            x |= bad(f.phone, /^[+\d][\d\s\-()]{6,17}$/.test(f.phone.value.trim()) ? "" : "Enter a valid phone number, e.g. +92 300 1234567.");
            x |= bad(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()) ? "" : "Enter a valid email address."); if (x) return;
            const d = Object.fromEntries(new FormData(f)); delete d.website;
            if (!CONFIG.endpoint) { msg.className = "show"; msg.textContent = "Your details are valid, but the inquiry service is not connected yet, so nothing has been sent. Please contact the sales office directly."; return }
            try { const r = await fetch(CONFIG.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }); if (!r.ok) throw 0; msg.className = "show"; msg.textContent = "Inquiry sent. The sales team will contact you."; f.reset() } catch { msg.className = "show"; msg.textContent = "The inquiry could not be sent. Check your connection and try again." }
        });