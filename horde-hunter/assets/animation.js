/* Horde Hunter: rainy night-city background with tracer fire and floating blue gems,
   and an opening where the icon fires a burst: muzzle flash, tracers, gems and the squad jumping in.
   Styles are in animation.css next to this file. */
(() => {
  const R = Math.random;
  function rain(n) {
    let h = "";
    for (let i = 0; i < n; i++)
      h += `<i style="--x:${R() * 110 - 5}%;--t:${0.6 + R() * 0.5}s;--dl:${-R() * 2}s;--h:${30 + R() * 40}px"></i>`;
    return `<div class="hh-rain">${h}</div>`;
  }
  function tracers(n) {
    let h = "";
    for (let i = 0; i < n; i++)
      h += `<i style="--y:${10 + R() * 80}%;--t:${3 + R() * 4}s;--dl:${-R() * 6}s;--a:${R() * 30 - 15}deg;--dir:${R() < .5 ? 1 : -1}"></i>`;
    return `<div class="hh-tracers">${h}</div>`;
  }
  function gems(n) {
    let h = "";
    for (let i = 0; i < n; i++)
      h += `<i style="--x:${R() * 100}%;--t:${7 + R() * 7}s;--dl:${-R() * 12}s;--s:${8 + R() * 8}px"></i>`;
    return `<div class="hh-gems">${h}</div>`;
  }
  Site.register("horde-hunter", {
    world: () => `<div class="pw hh-world"><div class="hh-bg"></div>${rain(40)}${tracers(7)}${gems(12)}</div>`,
    opening: (app) => {
      let burst = "";
      for (let i = 0; i < 18; i++) {
        const an = (i / 18) * 6.283 + R() * 0.2, r = 260 + R() * 260;
        burst += `<i class="hh-tr" style="--an:${an}rad;--r:${r}px;--dl:${(i % 3) * 40}ms"></i>`;
      }
      for (let i = 0; i < 14; i++) {
        const an = R() * 6.283, r = 120 + R() * 220;
        burst += `<i class="hh-gm" style="--dx:${Math.cos(an) * r}px;--dy:${Math.sin(an) * r}px;--s:${10 + R() * 10}px;--rt:${(R() * 540) | 0}deg"></i>`;
      }
      return `<div class="hh-open"><div class="hh-flash"></div><div class="hh-ring"></div>${burst}
        <img class="hh-hero hh-l" src="${app.url("hh_luna.webp")}" alt="">
        <img class="hh-hero hh-r" src="${app.url("hh_ranger.webp")}" alt=""></div>`;
    },
    onOpen: (page) => { if (!Site.reduce) setTimeout(() => page.classList.add("shake"), 260); },
    timing: { fly: 620, reveal: 760 }
  });
})();
