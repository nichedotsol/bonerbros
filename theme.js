(() => {
  const key='bros-theme';
  const system=window.matchMedia('(prefers-color-scheme: dark)');
  const root=document.documentElement;
  let preference;
  try { preference=localStorage.getItem(key); } catch {}
  const systemTheme=()=>system.matches?'dark':'light';
  const apply=mode=>{root.dataset.theme=mode;};
  apply(preference==='dark'||preference==='light'?preference:systemTheme());
  document.addEventListener('DOMContentLoaded',()=>{
    const toggle=document.querySelector('.theme-toggle');
    const refresh=()=>{
      const dark=root.dataset.theme==='dark';
      toggle.setAttribute('aria-pressed',String(dark));
      toggle.querySelector('span').textContent=dark?'Light':'Dark';
    };
    toggle.addEventListener('click',()=>{
      preference=root.dataset.theme==='dark'?'light':'dark';
      apply(preference);
      try { localStorage.setItem(key,preference); } catch {}
      refresh();
    });
    system.addEventListener('change',()=>{
      if(preference!=='dark'&&preference!=='light'){apply(systemTheme());refresh();}
    });
    refresh();
    toggle.hidden=false;
  });
})();
