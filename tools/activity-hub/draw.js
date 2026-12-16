"use strict";

class DrawRound {
  constructor(document) {
    this.multi = document.mode === "multi";
    this.repeat = false;
    this.history = [];
    this.pools = document.pools.map(pool => ({
      name: pool.name,
      items: pool.items.filter(item => !item.duplicate).map(item => item.text),
      used: new Set(),
      current: null,
    }));
  }

  draw(indices, reroll = false, eligible = () => true) {
    const choices = [];
    for (const index of indices) {
      const pool = this.pools[index];
      let candidates = pool.items.filter(item => eligible(item) && (this.repeat || !pool.used.has(item)));
      if (!candidates.length) return pool.name;
      if (reroll && candidates.length > 1) candidates = candidates.filter(item => item !== pool.current);
      choices.push(candidates[Math.floor(Math.random() * candidates.length)]);
    }
    indices.forEach((index, position) => {
      const pool = this.pools[index];
      pool.current = choices[position];
      pool.used.add(pool.current);
    });
    this.history.push(this.pools.map(pool => pool.current));
    return null;
  }

  reset(index) {
    const targets = index === undefined ? this.pools : [this.pools[index]];
    for (const pool of targets) {
      pool.used.clear();
      pool.current = null;
    }
    if (index === undefined) this.history = [];
  }
}

class LessonTimer {
  constructor(seconds = 30) {
    this.duration = seconds * 1000;
    this.left = this.duration;
    this.deadline = null;
  }

  remaining(now) {
    return this.deadline === null ? this.left : Math.max(0, this.deadline - now);
  }

  toggle(now) {
    if (this.deadline === null) {
      this.deadline = now + (this.left || this.duration);
    } else {
      this.left = this.remaining(now);
      this.deadline = null;
    }
  }

  reset(seconds) {
    if (seconds !== undefined) this.duration = seconds * 1000;
    this.left = this.duration;
    this.deadline = null;
  }
}

const activityFiles = {
  vocabulary: "Vocabulary_Integrated_Practice_50_Topics.docx",
  fluency: "Fluency_Coherence_50_Topics.docx",
  grammar: "Grammar_Story_Challenge_100_Words_16_Tenses.docx",
  pronunciation: "Integrated_Pronunciation_Practice_40_Sentences.docx",
};

function activityMode(name) {
  return Object.keys(activityFiles).find(mode => activityFiles[mode].toLowerCase() === name.toLowerCase()) || "general";
}

function rankedEntry(text, mode) {
  const match = mode === "fluency"
    ? text.match(/^(.*?)\s+([1-5])\s*$/su)
    : text.match(/^\s*\[L([1-5])\]\s*(.+)$/isu);
  if (!match) return { text, level: null };
  return mode === "fluency" ? { text: match[1].trimEnd(), level: Number(match[2]) }
    : { text: match[2].trimEnd(), level: Number(match[1]) };
}

function sample(items, count, random = Math.random) {
  if (items.length < count) return [];
  const available = [...items];
  const chosen = [];
  for (let i = 0; i < count; i++) {
    const index = Math.floor(random() * available.length);
    chosen.push(available[index]);
    available.splice(index, 1);
  }
  return chosen;
}

function storyRound(entries, level, tenses, clauses) {
  const words = entries.filter(entry => !level || entry.level === level);
  const unique = [...new Map(words.map(entry => [entry.text.normalize("NFC"), entry])).values()];
  if (unique.length < 10) throw new Error("所选范围不足 10 个不同词汇，请选择其他等级或全部难度。");
  if (!tenses.length) throw new Error("请至少勾选一个时态。");
  return { words: sample(unique, 10), tense: sample(tenses, 1)[0], clause: sample(clauses, 1)[0], revealed: 0 };
}

class SpeechTimer extends LessonTimer {
  constructor(preparation, speaking) {
    super(preparation || speaking);
    this.preparation = preparation;
    this.speaking = speaking;
    this.reset();
  }

  reset() {
    this.phase = this.preparation ? "prep" : "speak";
    super.reset(this.preparation || this.speaking);
  }

  advance(now) {
    if (this.deadline === null || now < this.deadline) return;
    if (this.phase === "prep") {
      const prepEnd = this.deadline;
      this.phase = "speak";
      super.reset(this.speaking);
      this.deadline = prepEnd + this.duration;
    }
    if (now >= this.deadline) {
      this.left = 0;
      this.deadline = null;
    }
  }

  toggle(now) {
    this.advance(now);
    if (!this.remaining(now)) this.reset();
    super.toggle(now);
  }
}

if (typeof module !== "undefined") module.exports = {
  DrawRound, LessonTimer, SpeechTimer, activityMode, rankedEntry, sample, storyRound,
};
