(function () {
  'use strict';

  // Public Supabase project configuration (publishable key only — never embed service_role keys or passwords)
  const SUPABASE_URL = 'https://kmtrswdbyiozfbgxrubb.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_GCOPjR4zKqv5OOGbNn_RiQ_Sjom0bZV';
  const STORAGE_KEY = 'simon-hub-auth-v1';
  const THEME_KEY = 'simon_hub_theme';

  let sharedClient = null;

  function createClient() {
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      return null;
    }
    if (!sharedClient) {
      sharedClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          storageKey: STORAGE_KEY,
          persistSession: true,
          autoRefreshToken: true
        }
      });
    }
    return sharedClient;
  }

  window.SimonHubAuth = {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    STORAGE_KEY,
    createClient
  };

  // Auto-mount full-page Shadow DOM login gate for static tools marked with data-sh-gate
  if (!document.documentElement.hasAttribute('data-sh-gate')) {
    return;
  }

  function isDarkTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function removeOverlay() {
    const existing = document.getElementById('sh-auth-gate-overlay');
    if (existing) existing.remove();
    document.documentElement.classList.remove('sh-auth-pending');
  }

  function showOverlay(sb, initError) {
    document.documentElement.classList.add('sh-auth-pending');
    if (!document.body) return;

    let host = document.getElementById('sh-auth-gate-overlay');
    if (!host) {
      host = document.createElement('div');
      host.id = 'sh-auth-gate-overlay';
      host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:block;';
      document.body.prepend(host);
    }

    const dark = isDarkTheme();
    const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
    const title = document.title || "Simon's Teaching Hub";

    shadow.innerHTML = `
      <style>
        :host { all: initial; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .wrap {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Helvetica Neue", Arial, sans-serif;
          background: ${dark ? '#0F172A' : '#F7F7F5'};
          color: ${dark ? '#F8FAFC' : '#111827'};
          line-height: 1.55;
        }
        .card {
          width: 100%;
          max-width: 420px;
          background: ${dark ? '#1E293B' : '#FFFFFF'};
          border: 1px solid ${dark ? '#334155' : '#E5E7EB'};
          border-radius: 18px;
          padding: 28px;
          box-shadow: ${dark ? '0 18px 42px rgba(0,0,0,0.45)' : '0 14px 36px rgba(15,23,42,0.12)'};
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 999px;
          width: fit-content;
          background: ${dark ? 'rgba(16,185,129,0.16)' : '#ECFDF5'};
          color: ${dark ? '#6EE7B7' : '#047857'};
        }
        h1 { font-size: 20px; font-weight: 700; }
        .sub { font-size: 13px; color: ${dark ? '#CBD5E1' : '#4B5563'}; margin-top: 4px; }
        .field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 500; }
        input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid ${dark ? '#334155' : '#E5E7EB'};
          border-radius: 9px;
          background: ${dark ? '#0F172A' : '#F7F7F5'};
          color: ${dark ? '#F8FAFC' : '#111827'};
          font-size: 14px;
          font-family: inherit;
        }
        input:focus { outline: none; border-color: ${dark ? '#60A5FA' : '#2563EB'}; }
        .btn {
          width: 100%;
          padding: 11px 14px;
          border: none;
          border-radius: 9px;
          background: ${dark ? '#3B82F6' : '#2563EB'};
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }
        .btn:hover:not(:disabled) { background: ${dark ? '#2563EB' : '#1D4ED8'}; }
        .btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .err {
          display: none;
          padding: 10px 12px;
          border-radius: 9px;
          font-size: 13px;
          background: ${dark ? 'rgba(239,68,68,0.14)' : '#FEF2F2'};
          border: 1px solid ${dark ? 'rgba(239,68,68,0.35)' : '#FECACA'};
          color: ${dark ? '#F87171' : '#DC2626'};
        }
        .err.show { display: block; }
        .foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12.5px;
          color: ${dark ? '#94A3B8' : '#6B7280'};
          padding-top: 4px;
        }
        a { color: ${dark ? '#60A5FA' : '#2563EB'}; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
      <div class="wrap">
        <form class="card" id="gateForm">
          <div class="badge">🔒 Simon's Teaching Hub · 教师登录门禁</div>
          <div>
            <h1>请登录教师账号</h1>
            <p class="sub">当前页面：${title.replace(/</g, '&lt;')}</p>
          </div>
          <div class="err ${initError ? 'show' : ''}" id="gateErr">${initError ? initError.replace(/</g, '&lt;') : ''}</div>
          <label class="field">
            教师邮箱
            <input id="gateEmail" type="email" autocomplete="email" required placeholder="teacher@example.com">
          </label>
          <label class="field">
            密码
            <input id="gatePass" type="password" autocomplete="current-password" required placeholder="输入 Supabase 教师密码">
          </label>
          <button class="btn" id="gateBtn" type="submit" ${!sb ? 'disabled' : ''}>登录并进入工具</button>
          <div class="foot">
            <a href="../../index.html">← 返回总导航</a>
            <span>全站登录态自动共享</span>
          </div>
        </form>
      </div>
    `;

    if (!sb) return;
    const form = shadow.getElementById('gateForm');
    const errEl = shadow.getElementById('gateErr');
    const btn = shadow.getElementById('gateBtn');
    const emailEl = shadow.getElementById('gateEmail');
    const passEl = shadow.getElementById('gatePass');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errEl.classList.remove('show');
      btn.disabled = true;
      btn.textContent = '正在验证登录…';
      try {
        const { error } = await sb.auth.signInWithPassword({
          email: emailEl.value.trim(),
          password: passEl.value
        });
        if (error) throw error;
        passEl.value = '';
        removeOverlay();
      } catch (err) {
        errEl.textContent = '登录失败：' + (err.message || err);
        errEl.classList.add('show');
      } finally {
        btn.disabled = false;
        btn.textContent = '登录并进入工具';
      }
    });
  }

  function runGate() {
    const sb = createClient();
    if (!sb) {
      showOverlay(null, 'Supabase 登录组件加载失败，请检查网络后刷新重试。');
      return;
    }

    sb.auth.getSession().then(({ data }) => {
      if (data && data.session && data.session.user) {
        removeOverlay();
      } else {
        showOverlay(sb, '');
      }
    }).catch(() => {
      showOverlay(sb, '登录状态校验失败，请重新登录。');
    });

    sb.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session || !session.user) {
        showOverlay(sb, '');
      } else {
        removeOverlay();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runGate);
  } else {
    runGate();
  }
})();
