import { PROFESSIONS, Profession, RoadmapStage } from "./data/careers";

interface ChatMessage {
  role: "user" | "model";
  text: string;
  isError?: boolean;
}

interface AppState {
  activeProfessionId: string;
  searchQuery: string;
  selectedCategory: string;
  theme: "light" | "dark";
  chatOpen: boolean;
  isSendingChat: boolean;
  chatByProfession: Record<string, ChatMessage[]>;
}

const STORAGE_THEME_KEY = "jalurkarier_theme";
const STORAGE_TRACK_KEY = "jalurkarier_active_track";

const state: AppState = {
  activeProfessionId: loadInitialTrack(),
  searchQuery: "",
  selectedCategory: "all",
  theme: loadInitialTheme(),
  chatOpen: false,
  isSendingChat: false,
  chatByProfession: {},
};

function loadInitialTheme(): "light" | "dark" {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
    // Ignore storage error
  }
  return "light";
}

function loadInitialTrack(): string {
  try {
    const saved = localStorage.getItem(STORAGE_TRACK_KEY);
    if (saved && PROFESSIONS.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage error
  }
  return PROFESSIONS[0].id;
}

function getActiveProfession(): Profession {
  return PROFESSIONS.find((p) => p.id === state.activeProfessionId) ?? PROFESSIONS[0];
}

function getFilteredProfessions(): Profession[] {
  const q = state.searchQuery.trim().toLowerCase();
  return PROFESSIONS.filter((prof) => {
    const matchesCategory =
      state.selectedCategory === "all" || prof.category === state.selectedCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [
      prof.title,
      prof.category,
      prof.tagline,
      prof.education,
      prof.certifications,
      ...prof.hardSkills,
      ...prof.careerLadder.map((l) => `${l.role} ${l.note}`),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSafeMarkdown(raw: string): string {
  const escaped = escapeHtml(raw);
  const withBold = escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const lines = withBold.split("\n");
  const htmlParts: string[] = [];
  let inList = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      if (!inList) {
        htmlParts.push('<ul class="list-disc pl-4 space-y-1 my-1.5">');
        inList = true;
      }
      htmlParts.push(`<li>${bulletMatch[1]}</li>`);
    } else {
      if (inList) {
        htmlParts.push("</ul>");
        inList = false;
      }
      if (trimmed.length === 0) {
        htmlParts.push('<div class="h-1.5"></div>');
      } else {
        htmlParts.push(`<p class="leading-relaxed">${trimmed}</p>`);
      }
    }
  }

  if (inList) {
    htmlParts.push("</ul>");
  }
  return htmlParts.join("");
}

function applyTheme(theme: "light" | "dark"): void {
  const root = document.documentElement;
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");

  if (theme === "dark") {
    root.classList.add("dark");
    sunIcon?.classList.remove("hidden");
    moonIcon?.classList.add("hidden");
  } else {
    root.classList.remove("dark");
    sunIcon?.classList.add("hidden");
    moonIcon?.classList.remove("hidden");
  }

  try {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

function showToast(message: string): void {
  const toast = document.getElementById("toast-notification");
  const msgEl = document.getElementById("toast-message");
  if (!toast || !msgEl) return;
  msgEl.textContent = message;
  toast.classList.remove("hidden");
  window.setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}

function attachImageFallback(img: HTMLImageElement | null, fallbackLabel: string): void {
  if (!img) return;
  img.onerror = () => {
    const parent = img.parentElement;
    if (!parent) return;
    img.classList.add("hidden");
    if (parent.querySelector(".img-fallback-placeholder")) return;
    const fallback = document.createElement("div");
    fallback.className =
      "img-fallback-placeholder absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#243B1B] to-[#3D6B29] text-white";
    fallback.innerHTML = `<span class="font-display text-sm font-bold">${escapeHtml(
      fallbackLabel
    )}</span>`;
    parent.appendChild(fallback);
  };
}

function renderMediaContent(prof: Profession, isHoverZoom = false): string {
  return `
    <img
      src="${prof.image}"
      alt="${escapeHtml(prof.imageAlt)}"
      referrerpolicy="no-referrer"
      class="w-full h-full object-cover ${
        isHoverZoom ? "transition-transform duration-300 hover:scale-[1.03]" : ""
      }"
    />
  `;
}

function renderWelcomeQuickLinks(): void {
  const container = document.getElementById("welcome-quick-links");
  if (!container) return;

  container.innerHTML = PROFESSIONS.map((prof) => {
    const active = prof.id === state.activeProfessionId;
    return `
      <button
        type="button"
        data-welcome-prof="${prof.id}"
        class="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
          active
            ? "bg-[#3D6B29] dark:bg-[#5B9642] text-white dark:text-[#0F160E] border-[#3D6B29]"
            : "bg-white dark:bg-[#182317] text-[#1B2819] dark:text-[#F2F5EE] border-[#DCE3D3] dark:border-[#293827] hover:border-[#3D6B29]"
        }"
      >
        ${escapeHtml(prof.title)}
      </button>
    `;
  }).join("");

  container.querySelectorAll<HTMLButtonElement>("button[data-welcome-prof]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.welcomeProf;
      if (id) {
        selectProfession(id, true);
      }
    });
  });
}

function renderShowcase(): void {
  const filtered = getFilteredProfessions();
  const grid = document.getElementById("showcase-grid");
  const emptyEl = document.getElementById("showcase-empty");
  const countEl = document.getElementById("showcase-count-text");

  if (!grid || !emptyEl || !countEl) return;

  document.querySelectorAll<HTMLButtonElement>(".category-tab").forEach((tab) => {
    const cat = tab.dataset.category || "all";
    const isActive = cat === state.selectedCategory;
    tab.className = `category-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
      isActive
        ? "bg-[#3D6B29] dark:bg-[#5B9642] text-white dark:text-[#0F160E]"
        : "text-[#52614E] dark:text-[#A9B8A3] hover:text-[#1B2819] dark:hover:text-white"
    }`;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    grid.classList.add("hidden");
    emptyEl.classList.remove("hidden");
    countEl.textContent = "Tidak ada profesi yang cocok dengan kata kunci Anda";
    return;
  }

  grid.classList.remove("hidden");
  emptyEl.classList.add("hidden");

  countEl.textContent =
    state.searchQuery.trim() || state.selectedCategory !== "all"
      ? `Menampilkan ${filtered.length} dari 7 profesi yang cocok`
      : "Menampilkan semua 7 profesi — klik kartu untuk membaca detail lengkapnya";

  grid.innerHTML = filtered
    .map((prof, idx) => {
      const isActive = prof.id === state.activeProfessionId;
      const delayMs = (idx % 3) * 80;
      return `
        <article style="--reveal-delay: ${delayMs}ms" class="reveal-card rounded-2xl bg-white dark:bg-[#182317] border ${
          isActive
            ? "border-[#3D6B29] dark:border-[#5B9642] ring-2 ring-[#3D6B29]/20"
            : "border-[#DCE3D3] dark:border-[#293827]"
        } overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5">
          <div>
            <div class="relative aspect-[4/3] bg-[#243322] overflow-hidden">
              ${renderMediaContent(prof, true)}
            </div>
            <div class="p-5 sm:p-6 space-y-2.5">
              <div class="flex items-center gap-2 text-xs text-[#52614E] dark:text-[#A9B8A3]">
                <span>${escapeHtml(prof.category)}</span>
                <span aria-hidden="true">·</span>
                <span class="font-mono-tabular">${escapeHtml(prof.salaries.entry.split(" /")[0])}</span>
              </div>
              <h3 class="font-display text-xl font-extrabold text-[#1B2819] dark:text-[#F2F5EE] leading-snug">
                ${escapeHtml(prof.title)}
              </h3>
              <p class="text-sm text-[#52614E] dark:text-[#A9B8A3] leading-relaxed line-clamp-2">
                ${escapeHtml(prof.tagline)}
              </p>
            </div>
          </div>

          <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-1">
            <button
              type="button"
              data-select-prof="${prof.id}"
              class="select-prof-btn w-full py-2.5 px-4 rounded-full ${
                isActive
                  ? "bg-[#244418] dark:bg-[#4B8135] text-white dark:text-[#0F160E]"
                  : "bg-[#3D6B29] hover:bg-[#2F5520] dark:bg-[#5B9642] dark:hover:bg-[#4B8135] text-white dark:text-[#0F160E]"
              } text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              ${isActive ? "Sedang Ditampilkan" : "Lihat Detail Karier"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
    attachImageFallback(img, img.alt || "Profesi");
  });

  grid.querySelectorAll<HTMLButtonElement>(".select-prof-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.selectProf;
      if (id) {
        selectProfession(id, true);
      }
    });
  });

  observeScrollReveals();
}

function renderDossierTrackSwitcher(): void {
  const container = document.getElementById("dossier-track-switcher");
  if (!container) return;
  container.innerHTML = PROFESSIONS.map((prof) => {
    const active = prof.id === state.activeProfessionId;
    return `
      <button
        type="button"
        data-track-id="${prof.id}"
        class="px-4 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          active
            ? "bg-[#3D6B29] dark:bg-[#5B9642] text-white dark:text-[#0F160E] border-[#3D6B29] dark:border-[#5B9642]"
            : "bg-white dark:bg-[#182317] text-[#52614E] dark:text-[#A9B8A3] border-[#DCE3D3] dark:border-[#293827] hover:border-[#3D6B29]"
        }"
      >
        ${escapeHtml(prof.shortTitle)}
      </button>
    `;
  }).join("");

  container.querySelectorAll<HTMLButtonElement>("button[data-track-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.trackId;
      if (id) {
        selectProfession(id, false);
      }
    });
  });
}

function setText(id: string, value: string): void {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function renderDossier(): void {
  const prof = getActiveProfession();

  setText("sticky-prof-name", prof.title);

  const metaEl = document.getElementById("detail-meta-line");
  if (metaEl) {
    metaEl.innerHTML = `
      <span>${escapeHtml(prof.category)}</span>
      <span aria-hidden="true">·</span>
      <span>${escapeHtml(prof.education)}</span>
    `;
  }

  setText("detail-title", prof.title);
  setText("detail-tagline", prof.tagline);

  // Scannable 4-card quick summary strip
  setText("summary-entry-salary", prof.salaries.entry.split(" (")[0]);
  setText("summary-education", prof.education);
  setText("summary-shift", prof.shift);
  setText("summary-outlook", prof.outlook);

  setText("detail-overview", prof.overview);
  setText("detail-orientation", prof.orientation);
  setText("detail-collaboration", prof.collaboration);

  const mediaFrame = document.getElementById("detail-media-frame");
  if (mediaFrame) {
    mediaFrame.innerHTML = renderMediaContent(prof, false);
    const img = mediaFrame.querySelector("img");
    attachImageFallback(img, prof.title);
  }

  setText("salary-entry", prof.salaries.entry);
  setText("salary-mid", prof.salaries.mid);
  setText("salary-senior", prof.salaries.senior);
  setText("salary-intl", prof.salaries.intl);
  setText("detail-allowances", prof.salaries.allowances);

  setText("detail-education", prof.education);
  setText("detail-certifications", prof.certifications);
  setText("detail-shift", prof.shift);
  setText("detail-work-env", prof.workEnv);
  setText("detail-outlook", prof.outlook);

  // 04. Jenjang Karier (#dossier-ladder)
  const ladderEl = document.getElementById("detail-career-ladder");
  if (ladderEl) {
    ladderEl.innerHTML = prof.careerLadder
      .map(
        (step, idx) => `
          <div style="--reveal-delay: ${idx * 80}ms" class="reveal-card p-5 rounded-2xl bg-white dark:bg-[#182317] border border-[#DCE3D3] dark:border-[#293827] hover:border-[#3D6B29] dark:hover:border-[#5B9642] transition-colors flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-mono-tabular font-bold text-[#3D6B29] dark:text-[#9FD086]">${escapeHtml(step.level)}</span>
                <span class="font-mono-tabular text-[#52614E] dark:text-[#A9B8A3]">${escapeHtml(step.duration)}</span>
              </div>
              <h4 class="font-display text-base font-extrabold text-[#1B2819] dark:text-[#F2F5EE] leading-snug">
                ${escapeHtml(step.role)}
              </h4>
            </div>
            <p class="text-sm text-[#52614E] dark:text-[#A9B8A3] pt-3 border-t border-[#DCE3D3] dark:border-[#293827] leading-relaxed">
              ${escapeHtml(step.note)}
            </p>
          </div>
        `
      )
      .join("");
  }

  // 05. Tugas & Matriks Kompetensi
  const tasksEl = document.getElementById("detail-tasks");
  if (tasksEl) {
    tasksEl.innerHTML = prof.tasks
      .map(
        (task, idx) => `
          <li class="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
            <span class="font-mono-tabular text-xs font-bold text-[#3D6B29] dark:text-[#9FD086] pt-1 shrink-0">
              0${idx + 1}
            </span>
            <span class="text-sm text-[#52614E] dark:text-[#A9B8A3] leading-relaxed">${escapeHtml(task)}</span>
          </li>
        `
      )
      .join("");
  }

  const hardEl = document.getElementById("detail-hard-skills");
  if (hardEl) {
    hardEl.innerHTML = prof.hardSkills
      .map(
        (skill) => `
          <li class="p-3.5 rounded-xl bg-[#F7F7F0] dark:bg-[#131C12] border border-[#DCE3D3] dark:border-[#293827] text-sm font-semibold text-[#1B2819] dark:text-[#F2F5EE]">
            ${escapeHtml(skill)}
          </li>
        `
      )
      .join("");
  }

  const softEl = document.getElementById("detail-soft-skills");
  if (softEl) {
    softEl.innerHTML = prof.softSkills
      .map(
        (skill) => `
          <li class="p-3.5 rounded-xl bg-[#F7F7F0] dark:bg-[#131C12] border border-[#DCE3D3] dark:border-[#293827] text-sm font-medium text-[#52614E] dark:text-[#A9B8A3]">
            ${escapeHtml(skill)}
          </li>
        `
      )
      .join("");
  }

  // 06. Keuntungan & Tantangan
  const prosEl = document.getElementById("detail-pros");
  if (prosEl) {
    prosEl.innerHTML = prof.pros
      .map(
        (pro) => `
          <li class="py-3 first:pt-0 last:pb-0 flex items-start gap-2.5 text-sm text-[#52614E] dark:text-[#A9B8A3] leading-relaxed">
            <span class="font-bold text-[#3D6B29] dark:text-[#9FD086] shrink-0">+</span>
            <span>${escapeHtml(pro)}</span>
          </li>
        `
      )
      .join("");
  }

  const consEl = document.getElementById("detail-cons");
  if (consEl) {
    consEl.innerHTML = prof.cons
      .map(
        (con) => `
          <li class="py-3 first:pt-0 last:pb-0 flex items-start gap-2.5 text-sm text-[#52614E] dark:text-[#A9B8A3] leading-relaxed">
            <span class="font-bold text-[#7B4F1D] dark:text-[#E5B87A] shrink-0">−</span>
            <span>${escapeHtml(con)}</span>
          </li>
        `
      )
      .join("");
  }

  // 07. Peta Roadmap
  const roadmapEl = document.getElementById("roadmap-container");
  if (roadmapEl) {
    roadmapEl.innerHTML = prof.roadmap
      .map(
        (stage, idx) => `
          <button
            type="button"
            data-roadmap-index="${idx}"
            style="--reveal-delay: ${idx * 80}ms"
            class="reveal-card text-left p-5 rounded-2xl bg-white dark:bg-[#182317] border border-[#DCE3D3] dark:border-[#293827] hover:border-[#3D6B29] dark:hover:border-[#5B9642] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-mono-tabular font-bold text-[#3D6B29] dark:text-[#9FD086]">${escapeHtml(stage.stage)}</span>
                <span class="font-mono-tabular text-[#52614E] dark:text-[#A9B8A3]">${escapeHtml(stage.duration)}</span>
              </div>
              <h4 class="font-display text-base font-extrabold text-[#1B2819] dark:text-[#F2F5EE] leading-snug">
                ${escapeHtml(stage.title)}
              </h4>
              <p class="text-sm text-[#52614E] dark:text-[#A9B8A3] leading-relaxed line-clamp-3">
                ${escapeHtml(stage.summary)}
              </p>
            </div>
            <span class="text-xs font-semibold text-[#3D6B29] dark:text-[#9FD086]">
              Lihat rincian tahap →
            </span>
          </button>
        `
      )
      .join("");

    roadmapEl.querySelectorAll<HTMLButtonElement>("button[data-roadmap-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.roadmapIndex || 0);
        const stage = prof.roadmap[idx];
        if (stage) {
          openRoadmapModal(stage);
        }
      });
    });
  }

  renderDossierTrackSwitcher();
  renderWelcomeQuickLinks();
  updateChatContextBadge();
  renderChatMessages();
  observeScrollReveals();
}

function selectProfession(id: string, scrollToDossier: boolean): void {
  if (!PROFESSIONS.some((p) => p.id === id)) return;
  state.activeProfessionId = id;
  try {
    localStorage.setItem(STORAGE_TRACK_KEY, id);
  } catch {
    // Ignore
  }
  renderShowcase();
  renderDossier();

  if (scrollToDossier) {
    const target = document.getElementById("dossier-root");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function openRoadmapModal(stage: RoadmapStage): void {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;
  setText("modal-stage-badge", stage.stage);
  setText("modal-title", stage.title);
  setText("modal-duration", stage.duration);
  setText("modal-desc", stage.summary);
  setText("modal-resources", stage.resources);

  const delivEl = document.getElementById("modal-deliverables");
  if (delivEl) {
    delivEl.innerHTML = stage.deliverables
      .map((item) => `<li class="flex items-start gap-2"><span>•</span><span>${escapeHtml(item)}</span></li>`)
      .join("");
  }

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeRoadmapModal(): void {
  const modal = document.getElementById("detail-modal");
  modal?.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

async function copyActiveSummary(): Promise<void> {
  const prof = getActiveProfession();
  const text = [
    `${prof.title} (${prof.category})`,
    prof.tagline,
    "",
    `Gaji Entry: ${prof.salaries.entry}`,
    `Gaji Mid: ${prof.salaries.mid}`,
    `Gaji Senior: ${prof.salaries.senior}`,
    `Pendidikan: ${prof.education}`,
    `Sertifikasi: ${prof.certifications}`,
    "",
    "Jenjang Karier:",
    ...prof.careerLadder.map((s) => `- ${s.level}: ${s.role} (${s.duration}) — ${s.note}`),
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    showToast("Ringkasan dossier profesi berhasil disalin.");
  } catch {
    showToast("Gagal menyalin otomatis. Silakan salin manual.");
  }
}

/* =========================================================================
   GEMINI AI CHATBOT DRAWER
   ========================================================================= */

function ensureChatGreeting(profId: string): ChatMessage[] {
  if (!state.chatByProfession[profId]) {
    const prof = PROFESSIONS.find((p) => p.id === profId) ?? PROFESSIONS[0];
    state.chatByProfession[profId] = [
      {
        role: "model",
        text: `Halo! Saya konsultan karier **JalurKarier** berbasis Gemini. Saat ini kita sedang membahas profesi **${prof.title}**.\n\nSilakan tanyakan seputar rincian gaji, jalur pendidikan, lisensi resmi, atau tips lolos seleksi kerja.`,
      },
    ];
  }
  return state.chatByProfession[profId];
}

function updateChatContextBadge(): void {
  const prof = getActiveProfession();
  setText("ai-active-context-badge", `Konteks: ${prof.title}`);
}

function renderChatMessages(): void {
  const container = document.getElementById("ai-chat-messages");
  if (!container) return;

  const messages = ensureChatGreeting(state.activeProfessionId);
  const itemsHtml = messages
    .map((msg) => {
      if (msg.role === "user") {
        return `
          <div class="flex justify-end">
            <div class="max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 bg-[#3D6B29] text-white text-xs sm:text-sm leading-relaxed">
              ${escapeHtml(msg.text)}
            </div>
          </div>
        `;
      }
      return `
        <div class="flex justify-start">
          <div class="max-w-[88%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 ${
            msg.isError
              ? "bg-[#FDF2F2] dark:bg-[#2F1A1A] border border-[#E5B4B4] dark:border-[#6B3333] text-[#8B2626] dark:text-[#F4B4B4]"
              : "bg-[#F7F7F0] dark:bg-[#131C12] border border-[#DCE3D3] dark:border-[#293827] text-[#1B2819] dark:text-[#E8EDE4]"
          } text-xs sm:text-sm space-y-1">
            ${formatSafeMarkdown(msg.text)}
          </div>
        </div>
      `;
    })
    .join("");

  const typingHtml = state.isSendingChat
    ? `
      <div class="flex justify-start">
        <div class="rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-[#F7F7F0] dark:bg-[#131C12] border border-[#DCE3D3] dark:border-[#293827] text-xs text-[#52614E] dark:text-[#A9B8A3]">
          Menyusun jawaban...
        </div>
      </div>
    `
    : "";

  container.innerHTML = itemsHtml + typingHtml;
  container.scrollTop = container.scrollHeight;
}

function toggleChat(open: boolean): void {
  state.chatOpen = open;
  const win = document.getElementById("ai-chat-window");
  const backdrop = document.getElementById("ai-chat-backdrop");
  const fab = document.getElementById("ai-chat-fab");
  const input = document.getElementById("ai-chat-input") as HTMLInputElement | null;

  if (open) {
    win?.classList.remove("hidden");
    backdrop?.classList.remove("hidden");
    fab?.classList.add("hidden");
    renderChatMessages();
    window.setTimeout(() => input?.focus(), 60);
  } else {
    win?.classList.add("hidden");
    backdrop?.classList.add("hidden");
    fab?.classList.remove("hidden");
  }
}

async function sendChatMessage(promptText: string): Promise<void> {
  const cleanText = promptText.trim();
  if (!cleanText || state.isSendingChat) return;

  const prof = getActiveProfession();
  const history = ensureChatGreeting(prof.id);
  const priorHistory = history
    .filter((m) => !m.isError)
    .slice(1)
    .map((m) => ({ role: m.role, text: m.text }));

  history.push({ role: "user", text: cleanText });
  state.isSendingChat = true;
  const sendBtn = document.getElementById("ai-send-btn") as HTMLButtonElement | null;
  if (sendBtn) sendBtn.disabled = true;
  renderChatMessages();

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: cleanText,
        history: priorHistory,
        profession: {
          title: prof.title,
          category: prof.category,
          tagline: prof.tagline,
          salaries: prof.salaries,
          education: prof.education,
          certifications: prof.certifications,
          careerLadder: prof.careerLadder,
        },
      }),
    });

    const data = (await response.json()) as { reply?: string; error?: string };
    if (!response.ok || !data.reply) {
      throw new Error(data.error || "Gagal mendapatkan jawaban dari layanan Gemini.");
    }

    history.push({ role: "model", text: data.reply });
  } catch (err) {
    const errMsg =
      err instanceof Error ? err.message : "Terjadi gangguan jaringan saat menghubungi server AI.";
    history.push({ role: "model", text: errMsg, isError: true });
  } finally {
    state.isSendingChat = false;
    if (sendBtn) sendBtn.disabled = false;
    renderChatMessages();
  }
}

function resetActiveChat(): void {
  delete state.chatByProfession[state.activeProfessionId];
  renderChatMessages();
  showToast("Percakapan AI dimulai ulang.");
}

let revealObserver: IntersectionObserver | null = null;

function observeScrollReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>(
    ".reveal-on-scroll:not(.is-visible), .reveal-card:not(.is-visible)"
  );
  if (targets.length === 0) return;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
  }

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add("is-visible");
    } else {
      revealObserver?.observe(el);
    }
  });
}

function setupScrollSpy(): void {
  const sections = [
    "dossier-overview",
    "dossier-compensation",
    "dossier-regulations",
    "dossier-ladder",
    "dossier-skills",
    "dossier-analysis",
    "dossier-roadmap",
  ];
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".dossier-subnav-link"));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          links.forEach((link) => {
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("is-active");
            } else {
              link.classList.remove("is-active");
            }
          });
        }
      }
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

function bindEvents(): void {
  const heroImg = document.getElementById("hero-banner-img") as HTMLImageElement | null;
  attachImageFallback(heroImg, "JalurKarier — Eksplorasi 7 Profesi");

  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme(state.theme);
  });

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  mobileMenuBtn?.addEventListener("click", () => {
    const isHidden = mobileDrawer?.classList.contains("hidden");
    mobileDrawer?.classList.toggle("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", String(Boolean(isHidden)));
  });

  document.querySelectorAll<HTMLAnchorElement>(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer?.classList.add("hidden");
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("copy-summary-btn")?.addEventListener("click", () => {
    void copyActiveSummary();
  });

  const searchInput = document.getElementById("profession-search-input") as HTMLInputElement | null;
  const categorySelect = document.getElementById(
    "profession-category-select"
  ) as HTMLSelectElement | null;

  searchInput?.addEventListener("input", () => {
    state.searchQuery = searchInput.value;
    renderShowcase();
  });

  categorySelect?.addEventListener("change", () => {
    state.selectedCategory = categorySelect.value;
    renderShowcase();
  });

  document.getElementById("search-filter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    renderShowcase();
    document.getElementById("showcase-section")?.scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll<HTMLButtonElement>(".category-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.selectedCategory = tab.dataset.category || "all";
      if (categorySelect) categorySelect.value = state.selectedCategory;
      renderShowcase();
    });
  });

  document.getElementById("reset-filter-btn")?.addEventListener("click", () => {
    state.searchQuery = "";
    state.selectedCategory = "all";
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "all";
    renderShowcase();
  });

  // Modal controls
  document.getElementById("modal-close-btn")?.addEventListener("click", closeRoadmapModal);
  document.getElementById("modal-close-icon-btn")?.addEventListener("click", closeRoadmapModal);
  document.getElementById("detail-modal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeRoadmapModal();
  });

  // AI Chat controls
  document.getElementById("ai-chat-fab")?.addEventListener("click", () => toggleChat(true));
  document.getElementById("header-chat-btn")?.addEventListener("click", () => toggleChat(true));
  document.getElementById("welcome-chat-btn")?.addEventListener("click", () => toggleChat(true));
  document.getElementById("dossier-ask-ai-btn")?.addEventListener("click", () => toggleChat(true));
  document.getElementById("ai-close-btn")?.addEventListener("click", () => toggleChat(false));
  document.getElementById("ai-chat-backdrop")?.addEventListener("click", () => toggleChat(false));
  document.getElementById("ai-reset-btn")?.addEventListener("click", resetActiveChat);

  document.querySelectorAll<HTMLButtonElement>(".quick-prompt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prompt = btn.dataset.quickPrompt;
      if (prompt) void sendChatMessage(prompt);
    });
  });

  document.getElementById("ai-chat-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("ai-chat-input") as HTMLInputElement | null;
    if (!input) return;
    const value = input.value;
    if (!value.trim()) return;
    input.value = "";
    void sendChatMessage(value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeRoadmapModal();
      if (state.chatOpen) toggleChat(false);
    }
  });
}

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function forceScrollTopOnOpen(): void {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function init(): void {
  forceScrollTopOnOpen();
  applyTheme(state.theme);
  bindEvents();
  renderShowcase();
  renderDossier();
  forceScrollTopOnOpen();
  observeScrollReveals();
  setupScrollSpy();
}

document.addEventListener("DOMContentLoaded", init);
window.addEventListener("load", () => {
  forceScrollTopOnOpen();
});

