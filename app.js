(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => root ? Array.from(root.querySelectorAll(selector)) : [];

  function setText(selector, text) {
    const element = $(selector);
    if (element) element.textContent = text;
  }

  function initAnatomy() {
    const section = $("#anatomy");
    if (!section) return;

    const parts = {
      tama: { label: "Tama · 玉", name: "Ball", summary: "The tama is the wooden ball that is thrown and caught.", detail: "It is tied to the ken by a string and has a small hole used for spike catches. A balanced tama helps the Kendama swing smoothly." },
      ana: { label: "Ana · 穴", name: "Hole", summary: "The ana is the hollow used to catch the tama on the ken.", detail: "The player aims the spike into the hole. This is the final landing point in the classic Tomeken trick." },
      kensaki: { label: "Kensaki · 剣先", name: "Spike", summary: "The pointed spike fits into the hole in the ball.", detail: "The spike requires the most precise alignment of all the catching surfaces." },
      ozara: { label: "Ōzara · 大皿", name: "Big cup", summary: "The wide cup is the most forgiving place to catch the ball.", detail: "It is usually the first target beginners learn, also called the ōzara." },
      kozara: { label: "Kozara · 小皿", name: "Small cup", summary: "The small cup sits opposite the big cup.", detail: "The kozara is narrower and sits higher on the cross piece, making catches more precise." },
      sarado: { label: "Sarado · 皿胴", name: "Cross piece", summary: "The sarado is the cup-bearing top section of the ken.", detail: "It joins the handle and holds the big cup, small cup, and base cup catch points." },
      ken: { label: "Ken · 剣", name: "Handle", summary: "The handle provides a grip and connects to the spike and base cup.", detail: "The handle is held in one hand as the player pulls the ball upward and guides the ken underneath." },
      chuzara: { label: "Chūzara · 中皿", name: "Base cup", summary: "The base cup sits at the end of the handle.", detail: "Chūzara catches are less common in beginner routines but are part of intermediate combinations." },
      ito: { label: "Ito · 糸", name: "String", summary: "The string connects the ball to the handle.", detail: "The string gives the tama controlled momentum and keeps it attached to the Kendama." }
    };

    const mapToButton = {
      tama: "Ball", ana: "Hole", kensaki: "Spike", ozara: "Big cup",
      kozara: "Small cup", sarado: "Cross piece", ken: "Handle",
      chuzara: "Base cup", ito: "String"
    };

    const buttons = $$("[aria-label='Parts of a kendama'] button", section);
    const svgParts = $$("[data-part]", section);
    const detail = $(".bg-card.p-6.shadow-paper", section);

    svgParts.forEach(element => {
      element.style.transition = "fill 180ms ease, stroke 180ms ease, filter 180ms ease";
    });

    function selectPart(key) {
      const part = parts[key];
      if (!part) return;
      buttons.forEach(button => {
        const active = button.textContent.trim() === mapToButton[key];
        button.setAttribute("aria-pressed", String(active));
        button.classList.toggle("border-primary", active);
        button.classList.toggle("bg-primary", active);
        button.classList.toggle("text-primary-foreground", active);
        button.classList.toggle("border-border", !active);
        button.classList.toggle("bg-card", !active);
      });
      svgParts.forEach(element => {
        const active = element.dataset.part === key;
        const isStringHitArea = element.classList.contains("stroke-transparent");
        element.style.fill = active && !isStringHitArea && element.getAttribute("fill") !== "none"
          ? "#e5a451"
          : "";
        element.style.stroke = active && !isStringHitArea ? "#c84e35" : "";
        element.style.strokeWidth = active && !isStringHitArea ? "3" : "";
        element.style.filter = active && !isStringHitArea
          ? "drop-shadow(0 0 4px rgba(200, 78, 53, 0.65))"
          : "";
      });
      if (detail) {
        const label = $("p", detail);
        const heading = $("h3", detail);
        const paragraphs = $$("p", detail);
        if (label) label.textContent = part.label;
        if (heading) heading.textContent = part.name;
        if (paragraphs[1]) paragraphs[1].textContent = part.summary;
        if (paragraphs[2]) paragraphs[2].textContent = part.detail;
      }
    }

    buttons.forEach(button => button.addEventListener("click", () => {
      const key = Object.keys(mapToButton).find(k => mapToButton[k] === button.textContent.trim());
      if (key) selectPart(key);
    }));
    svgParts.forEach(part => part.addEventListener("click", () => selectPart(part.dataset.part)));
    selectPart("tama");
  }

  function initHistory() {
    const section = $("#history");
    if (!section) return;

    const entries = [
      ["1585", "A cup-and-ball toy arrives in Japan", "The bilboquet, a cup and ball game, was introduced to Japan during the Edo period. Japanese players adapted its wooden shape and techniques."],
      ["1777", "The name Kendama appears", "The word Kendama is commonly linked to the Japanese phrase meaning sword and ball. Its name reflects the spike and ball action."],
      ["1876", "A Japanese maker records its design", "Kendama developed recognizable regional forms in Japan, with a handle, cross piece, and connected ball."],
      ["1918", "The modern shape is established", "The three-cup and spike design became popular in Japan. Schools and toy companies helped standardize play."],
      ["1921", "The Japan Kendama Association is founded", "Organization and common rules helped competitive players share trick names and recognize official techniques."],
      ["1975", "The first Kendama championship", "Competitive Kendama grew in popularity as players began documenting combinations and judging consistent catches."],
      ["2014", "The first Kendama World Cup", "The inaugural World Cup in Hatsukaichi brought international competitors together and accelerated the Kendama's global community."]
    ];

    const buttons = $$("ol button", section);
    const line = $(".absolute.top-\\[1\\.15rem\\].left-0", section);
    const article = $("article", section);
    const navButtons = $$("article button", section);
    let index = 0;

    function show(next) {
      index = Math.max(0, Math.min(entries.length - 1, next));
      const [year, title, body] = entries[index];
      if (article) {
        const yearEl = $("p", article);
        const titleEl = $("h3", article);
        const bodyEl = $("h3 + p", article);
        if (yearEl) yearEl.textContent = year;
        if (titleEl) titleEl.textContent = title;
        if (bodyEl) bodyEl.textContent = body;
      }
      buttons.forEach((button, i) => {
        const dot = $("span", button);
        const label = $("span:last-child", button);
        button.setAttribute("aria-current", i === index ? "step" : "false");
        if (dot) {
          dot.className = i === index
            ? "mt-2.5 block size-4 rounded-full border-2 transition-all scale-150 border-primary bg-primary"
            : "mt-2.5 block size-4 rounded-full border-2 transition-all border-border bg-background";
        }
        if (label) label.className = i === index
          ? "font-display text-base font-bold transition-colors md:text-lg text-primary"
          : "font-display text-base font-bold transition-colors md:text-lg text-muted-foreground";
      });
      if (line) line.style.width = `${(index / (entries.length - 1)) * 100}%`;
      const counter = $("article p.text-sm", section);
      if (counter) counter.textContent = `${index + 1} of ${entries.length}`;
      if (navButtons[0]) navButtons[0].disabled = index === 0;
      if (navButtons[1]) navButtons[1].disabled = index === entries.length - 1;
    }

    buttons.forEach((button, i) => button.addEventListener("click", () => show(i)));
    if (navButtons[0]) navButtons[0].addEventListener("click", () => show(index - 1));
    if (navButtons[1]) navButtons[1].addEventListener("click", () => show(index + 1));
    show(0);
  }

  function initTricks() {
    const section = $("#tricks");
    if (!section) return;

    const data = [
      ["Beginner", "Ōzara", "Big Cup", "Catch the ball in the large cup while keeping the ken steady.", ["Hold the ken level in your hand.", "Lift the ball upward.", "Lower the cup beneath the ball."]],
      ["Beginner", "Kozara", "Small Cup", "Use a sharper upward pull to reach the small cup.", ["Hold the ken in front of you.", "Swing the ball upward.", "Move the small cup under the ball."]],
      ["Beginner", "Chūzara", "Base Cup", "Catch the ball in the base of the handle.", ["Turn the ken upside down.", "Swing the ball toward the base.", "Stop the motion when the ball settles."]],
      ["Beginner", "Rōsoku", "Candle", "Balance the spike point-up while the ball remains on it.", ["Stand the ken with the spike upward.", "Lift the ball over the spike.", "Guide the ball onto the point."]],
      ["Intermediate", "Moshikame", "Moshikame", "Alternate between the big and small cups without stopping.", ["Catch in the big cup.", "Flip the ball toward the small cup.", "Repeat each catch smoothly."]],
      ["Intermediate", "Tomeken", "Spike", "Land the spike directly in the hole in the ball.", ["Stabilize the ken.", "Lift the ball vertically.", "Lower the spike into the hole."]],
      ["Intermediate", "Nihon Isshū", "Around Japan", "Visit the big cup, small cup, and base cup in sequence.", ["Start in the big cup.", "Move through the small cup.", "Finish in the base cup."]],
      ["Intermediate", "Hikōki", "Airplane", "Hold the Kendama horizontally and balance the ball.", ["Set the spike and ball apart.", "Tilt the ken level.", "Balance the ball with the string."]],
      ["Advanced", "Furiken", "Swing Spike", "Swing the ball around the ken and catch it on the spike.", ["Begin with the ball hanging below.", "Swing the ball around the side.", "Meet the spike with the hole."]],
      ["Advanced", "Sekai Isshū", "Around the World", "Combine every cup and the spike in one route.", ["Catch the big cup.", "Visit both small targets.", "Finish with a spike catch."]],
      ["Advanced", "Tōdai", "Lighthouse", "Balance the ball while holding the Kendama in a vertical pose.", ["Place the ball on the spike.", "Slow the swing.", "Hold the ken upright."]],
      ["Advanced", "Uguisu", "Bird", "Cross the Kendama and ball in a low, controlled figure eight.", ["Build momentum with a short swing.", "Cross the string over the spike.", "Land the ball and stabilize."]]
    ];

    const trickItems = $$("#tricks ul.mt-6 > li");
    const filterButtons = $$("[aria-label='Filter tricks by difficulty'] button", section);
    const counter = $("p[aria-live='polite']", section);

    trickItems.forEach((item, i) => {
      const [level, japanese, name, description, steps] = data[i];
      item.dataset.level = level;
      const titleButton = $("button", item);
      const textSpans = $$("span", titleButton);
      const levelName = textSpans.find(span => span.textContent.includes(level));
      if (levelName) levelName.textContent = `${level} · ${japanese}`;
      const nameEl = textSpans.find(span => span.classList.contains("font-display"));
      if (nameEl) nameEl.textContent = name;
      const descriptionEl = textSpans.find(span => span.textContent.includes("Your short"));
      if (descriptionEl) descriptionEl.textContent = description;

      titleButton.addEventListener("click", () => {
        const expanded = titleButton.getAttribute("aria-expanded") === "true";
        titleButton.setAttribute("aria-expanded", String(!expanded));
        let body = $("div.border-t", item);
        if (!expanded) {
          if (!body) {
            body = document.createElement("div");
            body.className = "border-t border-border px-5 pt-4 pb-5";
            body.innerHTML = `<ol class="space-y-2">${steps.map((step, n) => `<li class="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2"><span class="font-display text-lg leading-6 font-bold text-primary">${n + 1}</span><span class="leading-6">${step}</span></li>`).join("")}</ol><p class="mt-4 rounded-lg bg-secondary p-3 text-sm leading-relaxed"><span class="font-semibold">Tip: </span>Practice slowly and reset after every missed catch.</p><label class="mt-4 flex cursor-pointer items-center gap-2 text-sm font-medium"><input type="checkbox" class="size-4 accent-primary">I can explain this trick</label>`;
            item.appendChild(body);
          }
          body.hidden = false;
        } else if (body) {
          body.hidden = true;
        }
      });
    });

    function updateChecklist() {
      const checked = $$("input[type='checkbox']:checked", section).length;
      if (counter) counter.innerHTML = `<span class="font-semibold text-foreground">${checked}</span> of <!-- -->12<!-- --> <!-- -->ticked off`;
    }
    section.addEventListener("change", event => {
      if (event.target.matches("input[type='checkbox']")) updateChecklist();
    });

    filterButtons.forEach(button => button.addEventListener("click", () => {
      const filter = button.textContent.trim();
      filterButtons.forEach(b => {
        const active = b === button;
        b.setAttribute("aria-pressed", String(active));
        b.className = active
          ? "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors border-accent bg-accent text-accent-foreground"
          : "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors border-border bg-card hover:border-accent";
      });
      trickItems.forEach(item => item.hidden = filter !== "All" && item.dataset.level !== filter);
    }));
  }

  function initQuiz() {
    const section = $("#quiz");
    if (!section) return;

    const questions = [
      ["Which year marks the first Kendama World Cup?", ["1585", "1975", "2014", "2021"], 2],
      ["What is the Japanese name for the ball?", ["Ken", "Tama", "Sarado", "Ito"], 1],
      ["Which Kendama part is the large cup called?", ["Kozara", "Chūzara", "Ōzara", "Kensaki"], 2],
      ["What connects the tama to the ken?", ["A peg", "A magnet", "A spring", "A string"], 3],
      ["Which part fits into the hole in the ball?", ["Spike", "Base cup", "Small cup", "Handle"], 0],
      ["What does Spike catch test most?", ["Team play", "Precise alignment", "Ball color", "String length"], 1]
    ];

    const cards = $$("#quiz ol > li");
    const reset = $$("#quiz button").find(button => button.textContent.includes("Start again"));
    let answers = Array(cards.length).fill(null);

    function updateScore() {
      const answered = answers.filter(answer => answer !== null).length;
      const status = $("p[aria-live='polite']", section);
      if (status) status.textContent = `${answered} of ${cards.length} answered${answered === cards.length ? ", quiz complete" : ""}`;
      if (reset) reset.disabled = answered === 0;
    }

    cards.forEach((card, i) => {
      const [question, choices, correct] = questions[i];
      const legend = $("legend", card);
      if (legend) legend.innerHTML = `<span class="mr-2 text-primary">${i + 1}.</span>${question}`;
      const buttons = $$("button", card);
      buttons.forEach((button, choice) => {
        button.querySelector("span").textContent = choices[choice];
        button.addEventListener("click", () => {
          answers[i] = choice;
          buttons.forEach((b, n) => {
            b.className = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors";
            b.removeAttribute("aria-pressed");
            b.style.borderColor = "";
            b.style.backgroundColor = "";
          });
          const chosen = buttons[choice];
          chosen.setAttribute("aria-pressed", "true");
          if (choice === correct) {
            chosen.style.borderColor = "#2f7d4a";
            chosen.style.backgroundColor = "#e7f2e8";
            chosen.querySelector("span").insertAdjacentHTML("beforeend", " ✓");
          } else {
            chosen.style.borderColor = "#c84e35";
            chosen.style.backgroundColor = "#f8e8e3";
            chosen.querySelector("span").insertAdjacentHTML("beforeend", " ✕");
          }
          updateScore();
        });
      });
    });

    if (reset) reset.addEventListener("click", () => {
      answers = Array(cards.length).fill(null);
      cards.forEach(card => $$("button", card).forEach(button => {
        button.removeAttribute("aria-pressed");
        button.style.borderColor = "";
        button.style.backgroundColor = "";
        const text = button.querySelector("span");
        if (text) text.textContent = text.textContent.replace(/ [✓✕]$/, "");
      }));
      updateScore();
    });
  }

  function initGame() {
    const section = $("#play");
    if (!section) return;
    const svg = $("svg", section);
    const status = $('[data-testid="game-status"]', section);
    const pull = $$("button", section).find(b => b.textContent.includes("Pull up"));
    const targetButtons = $$("[aria-label='Choose where to catch'] button", section);
    const streakEl = $('[data-testid="game-streak"]', section);
    const bestEl = $$("dd", section).find(el => el !== streakEl);
    if (!svg) return;

    let kenX = 300;
    let target = "Big cup";
    let streak = 0;
    let best = 0;
    let ballY = 318;
    let ballX = 346;
    let vy = 0;
    let vx = 0;
    let active = false;
    let caught = false;
    let keys = {};
    let lastTime = 0;
    let returnTimer = null;

    const groups = $$("g", svg);
    const ken = groups.find(g => g.getAttribute("transform") === "translate(300 0)");
    const ball = groups.find(g => g.getAttribute("transform") === "translate(346 318)");
    const string = $("path[fill='none']", svg);
    const targetMarker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    targetMarker.setAttribute("r", "11");
    targetMarker.setAttribute("fill", "none");
    targetMarker.setAttribute("stroke", "#c84e35");
    targetMarker.setAttribute("stroke-width", "2");
    targetMarker.setAttribute("stroke-dasharray", "3 3");
    targetMarker.setAttribute("pointer-events", "none");
    if (ball) svg.insertBefore(targetMarker, ball);

    if (ken) {
      const spike = document.createElementNS("http://www.w3.org/2000/svg", "path");
      spike.setAttribute("d", "M-5 230 L0 164 L5 230 Z");
      spike.setAttribute("fill", "#80613c");
      spike.setAttribute("stroke", "#20201d");
      spike.setAttribute("stroke-opacity", "0.65");
      spike.setAttribute("stroke-width", "1.5");
      ken.appendChild(spike);
    }

    function setStatus(text) { if (status) status.textContent = text; }

    function targetPoint() {
      if (target === "Big cup") return { x: kenX - 26, y: 204 };
      if (target === "Small cup") return { x: kenX + 26, y: 204 };
      return { x: kenX, y: 142 };
    }

    function updatePositions() {
      if (ken) ken.setAttribute("transform", `translate(${kenX} 0)`);
      if (ball) ball.setAttribute("transform", `translate(${ballX} ${ballY})`);
      const point = targetPoint();
      targetMarker.setAttribute("cx", String(point.x));
      targetMarker.setAttribute("cy", String(point.y));
      if (string) {
        string.setAttribute("d", `M ${kenX} 264 Q ${(kenX + ballX) / 2 + 18} ${(264 + ballY) / 2} ${ballX} ${ballY}`);
        string.setAttribute("stroke", "#20201d");
        string.setAttribute("stroke-opacity", "0.55");
        string.setAttribute("stroke-width", "1.5");
        string.setAttribute("stroke-linecap", "round");
      }
    }

    function miss() {
      streak = 0;
      if (streakEl) streakEl.textContent = "0";
      setStatus("Miss! Try lining up the ken again.");
      active = false;
      caught = false;
      ballY = 318;
      ballX = kenX + 46;
      vy = 0;
      vx = 0;
      updatePositions();
    }

    function catchBall() {
      streak += 1;
      best = Math.max(best, streak);
      if (streakEl) streakEl.textContent = String(streak);
      if (bestEl) bestEl.textContent = String(best);
      setStatus(`Caught on the ${target.toLowerCase()}! Streak ${streak}.`);
      active = false;
      caught = true;
      const point = targetPoint();
      ballX = point.x;
      ballY = point.y;
      vy = 0;
      vx = 0;
      updatePositions();
      clearTimeout(returnTimer);
      returnTimer = setTimeout(() => {
        caught = false;
        ballY = 318;
        ballX = kenX + 46;
        updatePositions();
        setStatus("Line up, then pull the ball up.");
      }, 700);
    }

    function pullBall() {
      if (active) return;
      clearTimeout(returnTimer);
      const point = targetPoint();
      active = true;
      caught = false;
      ballX = point.x + (target === "Spike" ? 27 : 40);
      ballY = 318;
      vy = -430;
      vx = -30;
      setStatus("Ball up, get underneath it!");
    }

    function animate(time) {
      const dt = Math.min((time - lastTime) / 1000 || 0, 0.032);
      lastTime = time;
      if (keys.ArrowLeft) kenX -= 260 * dt;
      if (keys.ArrowRight) kenX += 260 * dt;
      kenX = Math.max(50, Math.min(550, kenX));

      if (active) {
        vy += 520 * dt;
        ballY += vy * dt;
        ballX += vx * dt;
        const point = targetPoint();
        if (vy > 0 && ballY >= point.y - 12 && ballY <= point.y + 12) {
          const tolerance = target === "Spike" ? 24 : target === "Small cup" ? 36 : 38;
          if (Math.abs(ballX - point.x) <= tolerance) catchBall();
        }
        if (ballY > 385) miss();
        updatePositions();
      } else if (!caught) {
        ballX = kenX + 46;
        updatePositions();
      } else {
        updatePositions();
      }
      requestAnimationFrame(animate);
    }

    targetButtons.forEach(button => button.addEventListener("click", () => {
      target = button.textContent.trim();
      targetButtons.forEach(b => {
        const activeTarget = b === button;
        b.setAttribute("aria-pressed", String(activeTarget));
        b.className = activeTarget
          ? "rounded-lg border px-3 py-2 text-sm font-medium transition-colors border-primary bg-primary text-primary-foreground"
          : "rounded-lg border px-3 py-2 text-sm font-medium transition-colors border-border bg-card hover:border-primary";
      });
      setStatus(`Catch on the ${target.toLowerCase()}.`);
    }));

    if (pull) pull.addEventListener("click", pullBall);
    svg.addEventListener("pointermove", event => {
      const rect = svg.getBoundingClientRect();
      kenX = ((event.clientX - rect.left) / rect.width) * 600;
      kenX = Math.max(50, Math.min(550, kenX));
    });
    svg.addEventListener("pointerdown", pullBall);
    window.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        keys[event.key] = true;
      }
      if (event.code === "Space") {
        event.preventDefault();
        pullBall();
      }
    });
    window.addEventListener("keyup", event => { keys[event.key] = false; });
    updatePositions();
    requestAnimationFrame(animate);
  }

  function initContent() {
    document.title = "Sticks and Balls — An in-depth look at the Kendama";
    const metaDescription = $('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", "A student interview project on why Kendamas are popular with younger high school students.");
    const ogDescription = $('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", "A student interview project on why Kendamas are popular with younger high school students.");
    setText("#top p.mt-6", "A student interview project investigating why Kendama is more popular among young high school students than with Juniors and Seniors");
    setText("#intro h2", "Why are Kendamas more popular with younger students?");
    const introductionContainer = $("#intro .space-y-5");
    const introduction = [
      "The results might leave you surprised or might not.",
      "This project is a deep dive on the investigation of the reason behind why Kendamas are much more popular among the younger high schoolers who are either Freshmen or Sophomores rather than being popular to all Academy grade levels.",
      "In order to conduct this investigation, I went up to a lot of students who were playing with Kendamas (most were Sophomores and Freshmen) to ask what sparked their interest into playing with the Kendama. Another thing that was done for the investigation was the questioning to several Juniors and Seniors on why they didn't hop on the trend of playing with the Kendama.",
      "But before we find the results of the investigation here are some interesting facts about the Kendama."
    ];
    if (introductionContainer) {
      let paragraphs = $$(":scope > p", introductionContainer);
      introduction.forEach((text, index) => {
        if (!paragraphs[index]) {
          paragraphs[index] = document.createElement("p");
          introductionContainer.appendChild(paragraphs[index]);
        }
        paragraphs[index].textContent = text;
      });
      paragraphs.slice(introduction.length).forEach(paragraph => paragraph.remove());
    }
    setText("#intro aside p:last-child", "Kendama combines けん (ken, the handle) and 玉 (tama, the ball), a simple name for a toy that takes practice, timing, and patience.");
    setText("#anatomy h2", "Meet the parts of the Kendama");
    setText("#anatomy h2 + p", "Each part has a purpose in both balance and catching.");
    setText("#history h2", "A small toy with a long history");
    setText("#history h2 + p", "Follow the seven important moments in the Kendama's Journey from Europe to Japan and to all around the world.");
    setText("#making h2", "How the Kendama is made");
    const makingText = $$("#making .space-y-5 > p");
    if (makingText[0]) {
      makingText[0].textContent = 'In modern times, Kendamas are being made through the traditional woodturning technique called "Hatsukaichi Rokuro" which originates from Hatsukaichi City, a famous center for their timber collection.';
    }
    if (makingText[1]) {
      makingText[1].textContent = "In order to create the Kendama, Artisans shape the blocks of wood to form the Ken, Sarado, and Tama. Then they combine the Ken and Sarado which are then combined with the Tama using a string.";
    }
    const woodNotes = $$("#making ul li");
    if (woodNotes[0]) woodNotes[0].querySelector("span:last-child").textContent = "Beech wood is the most commonly used wood for the creation of the Kendama.";
    if (woodNotes[1]) woodNotes[1].querySelector("span:last-child").textContent = "Cherry wood isn't as commonly used as Beech wood even though the prices are comparable because it is a lighter wood material which might be appealing to only some.";
    if (woodNotes[2]) woodNotes[2].querySelector("span:last-child").textContent = "Maple wood is not as commonly used as Beech wood but very much liked because of its hardness and durability, however it is generally more expensive.";
    setText("#tricks h2", "Learn twelve Kendama tricks");
    setText("#tricks h2 + p", "Start with one-cup catches, then build combinations and master the spike.");
    setText("#play h2", "Try a catch");
    setText("#play h2 + p", "Choose a landing spot and time the ball's return.");
    setText("#science h2", "Why it's popular");
    const scienceCards = $$("#science .rounded-xl.bg-card");
    if (scienceCards[0]) {
      const heading = $("h3", scienceCards[0]);
      const copy = $("p:last-child", scienceCards[0]);
      if (heading) heading.textContent = "Challenging";
      if (copy) copy.textContent = "The Kendama is a very challenging hobby because it tests your ability to focus and get the timing just right which is also the reason why it is so appealing since many love a good challenge.";
    }
    if (scienceCards[1]) {
      const heading = $("h3", scienceCards[1]);
      const copy = $("p:last-child", scienceCards[1]);
      if (heading) heading.textContent = "Skills";
      if (copy) copy.textContent = "The Kendama is a hobby that makes you improve in the skill of hand eye coordination which allows your mind to fully connect with your body which might be an appealing skill to improve on for some.";
    }
    if (scienceCards[2]) {
      const heading = $("h3", scienceCards[2]);
      const copy = $("p:last-child", scienceCards[2]);
      if (heading) heading.textContent = "Social media";
      if (copy) copy.textContent = "The Kendama had a sudden uprise in popularity because of the clips of people doing crazy stunts and tricks with the Kendama which definitely influenced people to start participating in this hobby.";
    }
    const scienceLabel = $$("#science p").find(p => p.textContent.trim() === "Why it works");
    if (scienceLabel) scienceLabel.textContent = "Why it's popular";
    setText("#today h2", "What Students Told Me");
    const interviewFindings = $$("#today .space-y-5 > p");
    if (interviewFindings[0]) {
      interviewFindings[0].textContent = "After speaking with several Juniors and Seniors about why they decided not to participate in the Kendama trend, they often responded that it was because of their individual activities that they have already committed to, which made starting a new hobby like the Kendama, not an available option. However, for the Freshmen and Sophomores that I have talked to about why they started playing with the Kendama often responded with either them noticing the popularity of the Kendama in Social media or the introduction of the Kendama from their friends. When they were asked about the interference that the Kendama might have on their other activities, they responded that they didn't really have an activity that they were fully committed to which made starting the Kendama was no problem.";
    }
    if (interviewFindings[1]) {
      interviewFindings[1].remove();
    }
    const todayStats = $("#today dl");
    if (todayStats) todayStats.remove();
    setText("#quiz h2", "Test your Kendama knowledge");
    setText("#quiz h2 + p", "Choose an answer for each question, then use Start again to reset.");
  }

  function init() {
    initContent();
    initAnatomy();
    initHistory();
    initTricks();
    initQuiz();
    initGame();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
