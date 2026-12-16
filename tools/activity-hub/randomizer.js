"use strict";

const $ = id => document.getElementById(id);
const CUSTOM_STORAGE_KEY = "simon_randomizer_custom_v1";

let library = [];
let chosen = null;
let round = null;
let deletion = null;
let timer = new LessonTimer();
let lesson = null;
const lessons = new Map();
const modeNames = {
  vocabulary: "Vocabulary",
  fluency: "Fluency & Coherence",
  grammar: "Grammar Story Challenge",
  pronunciation: "Integrated Pronunciation",
  general: "通用抽取",
};

// --- Static Library Store (Builtin Collections + localStorage Custom Collections) ---
function loadCustomCollections() {
  try {
    const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveCustomCollections(items) {
  localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(items));
}

function getAllCollections() {
  const builtins = Array.isArray(window.BUILTIN_COLLECTIONS) ? window.BUILTIN_COLLECTIONS : [];
  const customs = loadCustomCollections();
  return [...builtins, ...customs];
}

function parsePastedText(titleInput, rawText) {
  const title = (titleInput || "").trim() || `临时活动_${new Date().toLocaleTimeString("zh-CN", { hour12: false }).slice(0, 5)}`;
  const lines = String(rawText || "").split(/\r?\n/);
  const headingRe = /^(?:#+\s+(.+)|【([^】]+)】)$/;
  const hasHeading = lines.some(line => headingRe.test(line.trim()));

  const pools = [];
  if (!hasHeading) {
    pools.push({ name: title, items: [] });
  }

  let seen = new Set();
  const categoryNames = new Set();
  const warnings = [];
  let dupCount = 0;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const match = line.match(headingRe);
    if (match) {
      const cat = (match[1] || match[2] || "").trim();
      if (!cat) continue;
      if (categoryNames.has(cat)) {
        throw new Error(`类别标题重复：「${cat}」，请区分不同类别名。`);
      }
      categoryNames.add(cat);
      pools.push({ name: cat, items: [] });
      seen = new Set();
    } else {
      if (!pools.length) {
        pools.push({ name: "默认类别", items: [] });
      }
      const key = line.normalize("NFC");
      const isDup = seen.has(key);
      if (isDup) dupCount++;
      pools[pools.length - 1].items.push({ text: line, duplicate: isDup });
      seen.add(key);
    }
  }

  const nonEmptyPools = pools.filter(p => p.items.length > 0);
  if (!nonEmptyPools.length) {
    throw new Error("请至少输入 1 条有效内容。");
  }
  if (dupCount > 0) {
    warnings.push(`检测到 ${dupCount} 个重复条目，抽取时每个重复项只入池一次。`);
  }

  const uniqueName = `custom:${title}`;
  return {
    name: uniqueName,
    displayName: `[临时] ${title}`,
    title,
    mode: nonEmptyPools.length > 1 ? "multi" : "single",
    pools: nonEmptyPools,
    warnings,
    builtin: false,
    revision: "custom-" + Date.now(),
  };
}

// --- Core Activity Logic ---
function newLesson(data, mode) {
  const state = { mode, level: 0, timer: new LessonTimer(), round: new DrawRound(data), clause: false, story: null };
  if (mode === "fluency") {
    state.entries = new Map(data.pools[0].items.map(({ text }) => [text, rankedEntry(text, mode)]));
  }
  if (mode === "grammar") {
    const pool = prefix => data.pools.find(item => item.name.toLowerCase().startsWith(prefix))
      ?.items.filter(item => !item.duplicate).map(item => item.text) || [];
    state.words = pool("story vocabulary").map(text => rankedEntry(text, mode));
    state.clauses = pool("relative clause requirements");
    state.tenses = pool("tense bank");
    state.selectedTenses = new Set(state.tenses);
  }
  return state;
}

function node(tag, content, className) {
  const element = document.createElement(tag);
  if (content !== undefined) element.textContent = content;
  if (className) element.className = className;
  return element;
}

function button(label, click) {
  const control = node("button", label);
  control.type = "button";
  control.addEventListener("click", click);
  return control;
}

function status(message = "", error = false) {
  $("status").textContent = message;
  $("status").classList.toggle("error", error);
}

function updateLibraryControls() {
  $("inspect").disabled = !chosen;
  $("delete").disabled = !chosen || Boolean(chosen.builtin);
}

function pauseLessonTimer() {
  if (!lesson || timer.deadline === null) return;
  const now = performance.now();
  timer.advance?.(now);
  if (timer.deadline === null) return;
  timer.left = timer.remaining(now);
  timer.deadline = null;
}

function showMode(mode) {
  const numberMode = mode === "number";
  if (numberMode) pauseLessonTimer();
  $("word-activity").hidden = numberMode;
  $("number-activity").hidden = !numberMode;
  for (const control of $("activity-modes").children) {
    control.setAttribute("aria-pressed", String(control.dataset.mode === mode));
  }
}

function activate(data) {
  pauseLessonTimer();
  chosen = data;
  const mode = data ? activityMode(data.name) : "";
  if (data && !lessons.has(data.name)) lessons.set(data.name, newLesson(data, mode));
  lesson = data ? lessons.get(data.name) : null;
  round = lesson?.round ?? null;
  timer = lesson?.timer ?? new LessonTimer();
  if ($("number-activity").hidden) showMode(mode);
  $("activity").hidden = !data;
  $("empty").hidden = !!data;
  $("notice").textContent = "";
  $("level-control").hidden = !["fluency", "grammar"].includes(mode);
  $("story-settings").hidden = mode !== "grammar";
  $("story-controls").hidden = mode !== "grammar";
  $("history-panel").hidden = mode === "grammar";
  $("general-duration").hidden = mode === "fluency";
  $("speech-settings").hidden = mode !== "fluency";
  $("repeat").checked = round?.repeat ?? false;
  updateLibraryControls();
  if (!data) return;
  $("level").value = lesson.level;
  $("mode").textContent = mode === "general" ? (round.multi ? "多类别组合" : "单列表抽取") : modeNames[mode];
  $("activity-name").textContent = data.title;
  $("repeat-control").hidden = round.multi || !["general", "vocabulary"].includes(mode);
  $("draw").textContent = mode === "grammar" ? "抽取 10 个词" : mode === "general" && round.multi ? "抽取完整组合" : "随机抽取";
  $("reroll").textContent = mode === "general" && round.multi ? "全部重新组合" : "重新抽取";
  $("duration").value = timer.duration / 1000;
  paintPresets(timer.duration / 1000);
  if (mode === "grammar") renderTenses();
  renderActivity();
  renderTimer();
}

function load(name) {
  status();
  if (!name) return activate(null);
  const data = library.find(item => item.name === name);
  if (!data) {
    activate(null);
    status("未找到对应词库。", true);
    return;
  }
  if (lessons.get(name)?.revision !== data.revision) lessons.delete(name);
  activate(data);
  lesson.revision = data.revision;
  if (data.warnings?.length) status(data.warnings.join(" "));
}

function refresh(preferred = $("files").value) {
  library = getAllCollections();
  const names = new Set(library.map(item => item.name));
  for (const name of lessons.keys()) if (!names.has(name)) lessons.delete(name);

  $("files").replaceChildren(
    new Option(library.length ? "选择活动词库" : "暂无词库", ""),
    ...library.map(record => new Option(record.displayName || record.title || record.name, record.name))
  );

  const selected = library.find(record => record.name === preferred) || library[0];
  $("files").value = selected?.name || "";
  load($("files").value);
}

function showPreview(data) {
  if (!data) return;
  const mode = data.mode === "multi" ? "多列表组合" : "单列表";
  $("preview-summary").textContent = `${data.title} · ${mode} · ${data.pools.length} 个类别${data.builtin ? " · 内置静态词库" : " · 本机临时词库"}`;
  $("warnings").replaceChildren(...(data.warnings || []).map(warning => node("li", warning)));
  $("preview-pools").replaceChildren(...data.pools.map(pool => {
    const section = node("section");
    const list = node("ol");
    list.append(...pool.items.map(item => {
      const entry = node("li", item.text);
      if (item.duplicate) entry.append(node("span", " 重复", "duplicate"));
      return entry;
    }));
    section.append(node("h3", `${pool.name} · ${pool.items.length} 项`), list);
    return section;
  }));
  $("preview-error").textContent = "";
  $("preview").showModal();
}

// --- Quick Add Modal (Temporary Paste -> localStorage) ---
function updateQuickStats() {
  const raw = $("quick-text").value;
  $("quick-error").textContent = "";
  if (!raw.trim()) {
    $("quick-stats").textContent = "等待输入…";
    return;
  }
  try {
    const parsed = parsePastedText($("quick-name").value, raw);
    const total = parsed.pools.reduce((sum, p) => sum + p.items.length, 0);
    const modeTxt = parsed.pools.length > 1 ? `多类别组合（${parsed.pools.length} 个题池）` : "单列表抽签";
    $("quick-stats").textContent = `预览识别：${modeTxt} · 共 ${total} 个条目`;
  } catch (err) {
    $("quick-stats").textContent = "";
    $("quick-error").textContent = err.message;
  }
}

$("quick-add-btn").addEventListener("click", () => {
  $("quick-name").value = "";
  $("quick-text").value = "";
  $("quick-error").textContent = "";
  $("quick-stats").textContent = "等待输入…";
  $("quick-add").showModal();
  $("quick-name").focus();
});

$("quick-text").addEventListener("input", updateQuickStats);
$("quick-name").addEventListener("input", updateQuickStats);

for (const id of ["quick-add-close", "quick-cancel"]) {
  $(id).addEventListener("click", () => $("quick-add").close());
}

$("quick-save").addEventListener("click", () => {
  try {
    const parsed = parsePastedText($("quick-name").value, $("quick-text").value);
    const customs = loadCustomCollections();
    const existingIdx = customs.findIndex(c => c.name === parsed.name);
    if (existingIdx >= 0) {
      customs[existingIdx] = parsed;
    } else {
      customs.unshift(parsed);
    }
    saveCustomCollections(customs);
    $("quick-add").close();
    refresh(parsed.name);
    status(`已添加临时词库「${parsed.title}」（保存在本机浏览器）。`);
  } catch (err) {
    $("quick-error").textContent = err.message;
  }
});

// --- Mode Switch & Number Mode ---
$("activity-modes").addEventListener("click", event => {
  const mode = event.target.dataset.mode;
  if (!mode) return;
  if (mode === "number") {
    showMode(mode);
    $("number-min").focus();
    return;
  }
  showMode(lesson?.mode ?? "");
  const record = library.find(file => activityMode(file.name) === mode);
  if (!record) {
    status(`未找到对应模式词库。`, true);
    return;
  }
  $("files").value = record.name;
  if (chosen?.name !== record.name) load(record.name);
});

$("back-to-library").addEventListener("click", () => {
  showMode(lesson?.mode ?? "");
  $("files").focus();
});

const numberMin = $("number-min");
const numberMax = $("number-max");
const numberCount = $("number-count");
const numberConfirm = $("number-confirm");
const numberSlots = new Map();
let rangeStart = numberMin.valueAsNumber;
let rangeEnd = numberMax.valueAsNumber;
const numberUnique = $("number-unique");
let uniqueMode = numberUnique.checked;
let drawnCount = 0;
let remaining = rangeEnd - rangeStart + 1;

function updateNumberStats() {
  $("number-used").textContent = drawnCount;
  $("number-remaining").hidden = !uniqueMode;
  $("number-repeat-status").hidden = uniqueMode;
  $("number-left").textContent = remaining;
  if (uniqueMode) numberCount.max = remaining;
  else numberCount.removeAttribute("max");
}

function resetNumberRound() {
  rangeStart = numberMin.valueAsNumber;
  rangeEnd = numberMax.valueAsNumber;
  remaining = rangeEnd - rangeStart + 1;
  uniqueMode = numberUnique.checked;
  drawnCount = 0;
  numberSlots.clear();
  $("number-history").replaceChildren();
  $("number-result").textContent = "—";
  $("number-notice").textContent = "";
  updateNumberStats();
}

function confirmNumberReset() {
  $("number-question").textContent = numberUnique.checked === uniqueMode ? "重置本轮？" : "切换抽取模式并重置本轮？";
  numberConfirm.returnValue = "";
  numberConfirm.showModal();
}

$("number-keep").addEventListener("click", () => numberConfirm.close("cancel"));
$("number-restart").addEventListener("click", () => numberConfirm.close("reset"));
numberConfirm.addEventListener("close", () => {
  if (numberConfirm.returnValue === "reset") resetNumberRound();
  else {
    numberUnique.checked = uniqueMode;
    numberMin.value = rangeStart;
    numberMax.value = rangeEnd;
  }
});

function checkNumberRange() {
  const notice = $("number-notice");
  notice.textContent = "";
  if (!numberMin.validity.valid || !numberMax.validity.valid) {
    notice.textContent = "请输入有效的整数上下限。";
    return false;
  }
  if (numberMin.valueAsNumber > numberMax.valueAsNumber) {
    notice.textContent = "起始数字必须小于或等于结束数字。";
    return false;
  }
  if (numberMin.valueAsNumber === rangeStart && numberMax.valueAsNumber === rangeEnd && numberUnique.checked === uniqueMode) return true;
  if ($("number-history").childElementCount) {
    confirmNumberReset();
    return false;
  }
  resetNumberRound();
  return true;
}

numberUnique.addEventListener("change", () => {
  if (!checkNumberRange() && !numberConfirm.open) numberUnique.checked = uniqueMode;
});
for (const input of [numberMin, numberMax]) input.addEventListener("change", checkNumberRange);
$("number-reset").addEventListener("click", () => {
  if (checkNumberRange()) confirmNumberReset();
});
$("number-draw").addEventListener("click", () => {
  if (numberConfirm.open || !checkNumberRange()) return;
  const notice = $("number-notice");
  const count = numberCount.valueAsNumber;
  if (uniqueMode && !remaining) notice.textContent = "本轮已抽完，请重置本轮。";
  else if (!Number.isSafeInteger(count) || count < 1) notice.textContent = "抽取数量必须是正整数。";
  else if (uniqueMode && count > remaining) notice.textContent = "剩余 " + remaining + " 个数字，不足本次抽取数量。";
  if (notice.textContent) return;

  const batch = [];
  for (let i = 0; i < count; i++) {
    const slot = Math.floor(Math.random() * remaining);
    if (!uniqueMode) {
      batch.push(rangeStart + slot);
      continue;
    }
    batch.push(rangeStart + (numberSlots.get(slot) ?? slot));
    remaining--;
    if (slot !== remaining) numberSlots.set(slot, numberSlots.get(remaining) ?? remaining);
    numberSlots.delete(remaining);
  }
  drawnCount += count;
  const result = batch.join("、");
  $("number-result").textContent = result;
  const record = document.createElement("li");
  record.textContent = result;
  $("number-history").append(record);
  updateNumberStats();
});

// --- Library Controls ---
$("files").addEventListener("change", () => load($("files").value));
$("inspect").addEventListener("click", () => showPreview(chosen));
for (const id of ["cancel", "preview-close"]) $(id).addEventListener("click", () => $("preview").close());

$("delete").addEventListener("click", () => {
  if (!chosen || chosen.builtin) return;
  deletion = chosen;
  $("confirm-name").textContent = deletion.title;
  $("delete-error").textContent = "";
  $("confirm").showModal();
  $("keep").focus();
});
$("keep").addEventListener("click", () => $("confirm").close());
$("remove").addEventListener("click", () => {
  if (!deletion) return;
  const customs = loadCustomCollections().filter(c => c.name !== deletion.name);
  saveCustomCollections(customs);
  $("confirm").close();
  deletion = null;
  activate(null);
  refresh("");
  status("已删除临时词库。");
});

// --- Drawing & Rendering ---
function renderTenses() {
  const field = $("tenses");
  field.replaceChildren(node("legend", "选择本轮可抽取的时态"));
  for (const tense of lesson.tenses) {
    const label = node("label");
    const input = node("input");
    input.type = "checkbox";
    input.checked = lesson.selectedTenses.has(tense);
    input.addEventListener("change", () => {
      if (input.checked) lesson.selectedTenses.add(tense);
      else lesson.selectedTenses.delete(tense);
      updateTenseSummary();
    });
    label.append(input, document.createTextNode(tense));
    field.append(label);
  }
  $("clause").checked = lesson.clause;
  updateTenseSummary();
}

function updateTenseSummary() {
  $("tense-summary").textContent = `时态范围（${lesson.selectedTenses.size}/${lesson.tenses.length}）`;
}

function fluencyEligible(text) {
  return !lesson.level || lesson.entries.get(text).level === lesson.level;
}

function displayEntry(text) {
  return lesson.mode === "fluency" ? lesson.entries.get(text).text : text;
}

function renderActivity(animated = []) {
  if (lesson.mode === "grammar") renderStory();
  else renderRound(animated);
}

function renderStory() {
  const story = lesson.story;
  const panel = node("article", undefined, "result story");
  panel.append(node("h3", "用全部 10 个词汇完成一个语法正确、逻辑连贯的故事。"));
  if (story) {
    panel.append(node("p", "时态要求 · " + story.tense, "requirement"));
    if (story.clause) panel.append(node("p", "定语从句 · " + story.clause, "requirement"));
    const list = node("ol", undefined, "story-words");
    story.words.forEach((word, index) => {
      const visible = index < story.revealed;
      const entry = node("li", visible ? word.text : "—", "story-word");
      if (visible && word.level) entry.append(node("small", "L" + word.level));
      list.append(entry);
    });
    panel.append(list);
  }
  $("results").classList.remove("multi");
  $("results").replaceChildren(panel);
  $("reroll").disabled = !story;
  $("reveal-next").disabled = !story || story.revealed === story.words.length;
  $("show-all").disabled = $("reveal-next").disabled;
  $("reveal-count").textContent = story ? `已揭示 ${story.revealed} / 10` : "";
}

function pronunciationTasks() {
  const panel = node("section", undefined, "result pronunciation-tasks");
  const list = node("ol");
  for (const task of [
    "Mark the thought groups.",
    "Identify and underline the stressed content words.",
    "Mark natural linking between words.",
  ]) list.append(node("li", task));
  panel.append(node("h3", "Pronunciation tasks"), list,
    node("p", "Read the complete sentence aloud, using all three techniques."));
  return panel;
}

function renderRound(animated = []) {
  const originalFocus = document.activeElement?.dataset.poolAction;
  $("results").classList.toggle("multi", round.multi);
  $("results").replaceChildren(...round.pools.map((pool, index) => {
    const result = node("article", undefined, "result");
    const heading = node("h3", round.multi ? pool.name : "当前结果");
    const text = node("p", pool.current === null ? "—" : displayEntry(pool.current), "result-text");
    result.append(heading);
    if (lesson.mode === "fluency" && pool.current !== null) {
      const level = lesson.entries.get(pool.current).level;
      result.append(node("p", level ? "Level " + level : "未标注难度", "mode"));
    }
    text.setAttribute("aria-live", "polite");
    if (animated.includes(index)) text.classList.add("reveal");
    const eligible = lesson.mode === "fluency" ? pool.items.filter(fluencyEligible) : pool.items;
    const used = eligible.filter(item => pool.used.has(item)).length;
    const remaining = eligible.length - used;
    const counts = node("p", `已抽取 ${used} / ${eligible.length} · 剩余 ${remaining}${remaining === 0 ? " · 已抽完" : ""}`, "count");
    result.append(text, counts);
    if (round.multi) {
      const actions = node("div", undefined, "pool-actions");
      const reroll = button("重抽此类", () => draw([index], true));
      const reset = button("重置此类", () => resetRound(index));
      reroll.disabled = pool.current === null && !round.pools.some(candidate => candidate.current !== null);
      reroll.dataset.poolAction = "reroll-" + index;
      reset.dataset.poolAction = "reset-" + index;
      actions.append(reroll, reset);
      result.append(actions);
    }
    return result;
  }));
  if (lesson.mode === "pronunciation") $("results").append(pronunciationTasks());
  if (originalFocus) {
    document.querySelector(`[data-pool-action="${originalFocus}"]`)?.focus();
  }
  $("reroll").disabled = !round.pools.some(pool => pool.current !== null);
  $("history-label").textContent = `本轮抽取历史（${round.history.length}）`;
  $("history").replaceChildren(...round.history.slice().reverse().map(result =>
    node("li", result.map((text, i) => text === null ? null : round.multi ? `${round.pools[i].name}：${text}` : displayEntry(text))
      .filter(Boolean).join(" + "))));
  $("history").reversed = true;
}

function draw(indices, reroll) {
  if (lesson.mode === "grammar") {
    try {
      if (lesson.clause && !lesson.clauses.length) throw new Error("素材中没有定语从句题池。");
      lesson.story = storyRound(lesson.words, lesson.level, [...lesson.selectedTenses], lesson.clause ? lesson.clauses : []);
      $("notice").textContent = "";
      renderStory();
    } catch (error) {
      $("notice").textContent = error.message;
    }
    return;
  }
  const eligibility = lesson.mode === "fluency" ? fluencyEligible : undefined;
  const exhausted = round.draw(indices, reroll, eligibility);
  if (exhausted !== null) {
    $("notice").textContent = lesson.mode === "fluency" ? "该难度没有剩余话题。请选择其他难度或重置。"
      : round.multi ? `「${exhausted}」已抽完。请重置该类别，或全部重置后再组合。`
      : "本轮已抽完。请重置开始新一轮。";
    return;
  }
  if (lesson.mode === "fluency") {
    const level = lesson.entries.get(round.pools[0].current).level;
    timer = lesson.timer = new SpeechTimer(Math.max(0, ((level ?? 1) - 1) * 5), sample([30, 60], 1)[0]);
    renderTimer();
  }
  const empty = round.pools.filter(pool => pool.used.size === pool.items.length);
  $("notice").textContent = !round.repeat && empty.length ? round.multi
    ? `${empty.map(pool => "「" + pool.name + "」").join("、")}已抽完。` : "本轮已抽完，可以重置开始新一轮。" : "";
  renderActivity(indices);
}

function resetRound(index) {
  round.reset(index);
  lesson.story = null;
  if (lesson.mode === "fluency") {
    timer = lesson.timer = new LessonTimer();
    renderTimer();
  }
  $("notice").textContent = index === undefined ? "已开始新一轮。" : `「${round.pools[index].name}」已重置。`;
  renderActivity();
}

$("draw").addEventListener("click", () => draw(round.pools.map((_, i) => i), false));
$("reroll").addEventListener("click", () => draw(round.pools.map((_, i) => i), true));
$("reset").addEventListener("click", () => resetRound());
$("level").addEventListener("change", () => {
  lesson.level = Number($("level").value);
  $("notice").textContent = "新抽取将使用所选难度。";
  if (lesson.mode === "fluency") renderRound();
});
$("clause").addEventListener("change", () => { lesson.clause = $("clause").checked; });
$("reveal-next").addEventListener("click", () => {
  lesson.story.revealed++;
  renderStory();
});
$("show-all").addEventListener("click", () => {
  lesson.story.revealed = lesson.story.words.length;
  renderStory();
});
$("repeat").addEventListener("change", () => {
  round.repeat = $("repeat").checked;
  $("notice").textContent = round.repeat ? "已开启允许重复。" : "已恢复不重复抽取。";
});

// --- Timer ---
function renderTimer() {
  const now = performance.now();
  timer.advance?.(now);
  const hasPlan = timer instanceof SpeechTimer;
  const waiting = lesson?.mode === "fluency" && !hasPlan;
  const remaining = waiting ? 0 : timer.remaining(now);
  if (!remaining && timer.deadline !== null) {
    timer.left = 0;
    timer.deadline = null;
  }
  const seconds = Math.ceil(remaining / 1000);
  const display = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  if ($("clock").textContent !== display) $("clock").textContent = display;
  const title = waiting ? "流利度计时" : hasPlan ? (timer.phase === "prep" ? "准备时间" : "演讲时间") : "课堂计时";
  if ($("timer-title").textContent !== title) $("timer-title").textContent = title;
  $("clock").closest(".timer").classList.toggle("finished", !waiting && !remaining);
  const message = waiting ? "先抽取话题" : remaining ? "" : "时间到";
  $("timer-toggle").disabled = waiting;
  $("timer-reset").disabled = waiting;
  $("prep-less").disabled = !hasPlan || timer.deadline !== null || !timer.preparation;
  $("prep-more").disabled = !hasPlan || timer.deadline !== null || timer.preparation >= 3595;
  const plan = hasPlan ? `准备 ${timer.preparation} 秒 · 演讲 ${timer.speaking} 秒` : "";
  if ($("speech-plan").textContent !== plan) $("speech-plan").textContent = plan;
  if ($("timer-status").textContent !== message) $("timer-status").textContent = message;
  const toggleLabel = timer.deadline !== null ? "暂停" : remaining > 0 && remaining < timer.duration ? "继续" : "开始";
  if ($("timer-toggle").textContent !== toggleLabel) $("timer-toggle").textContent = toggleLabel;
}

function paintPresets(seconds) {
  for (const preset of $("presets").children) preset.setAttribute("aria-pressed", String(Number(preset.dataset.seconds) === seconds));
}

function setDuration(seconds) {
  timer.reset(seconds);
  $("duration").value = seconds;
  paintPresets(seconds);
  renderTimer();
}

$("presets").addEventListener("click", event => {
  if (event.target.dataset.seconds) setDuration(Number(event.target.dataset.seconds));
});
$("duration-set").addEventListener("click", () => {
  const input = $("duration");
  if (input.reportValidity()) setDuration(Number(input.value));
});
$("duration").addEventListener("keydown", event => {
  if (event.key === "Enter") $("duration-set").click();
});
$("timer-toggle").addEventListener("click", () => {
  renderTimer();
  timer.toggle(performance.now());
  renderTimer();
});
for (const [id, amount] of [["prep-less", -5], ["prep-more", 5]]) {
  $(id).addEventListener("click", () => {
    timer.preparation = Math.max(0, Math.min(3595, timer.preparation + amount));
    timer.reset();
    renderTimer();
  });
}
$("timer-reset").addEventListener("click", () => {
  timer.reset();
  renderTimer();
});
setInterval(renderTimer, 125);
document.addEventListener("visibilitychange", renderTimer);
window.addEventListener("focus", renderTimer);
setDuration(30);

$("fullscreen").addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    status("浏览器未允许网页全屏。可以使用浏览器菜单的「进入全屏幕」。", true);
  }
});
document.addEventListener("fullscreenchange", () => {
  $("fullscreen").textContent = document.fullscreenElement ? "退出全屏" : "全屏展示";
});

showMode("");
refresh("");
