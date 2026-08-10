/* ================================================================
   about.js — renders the team grid from DATA.team (CMS-backed in Wix).
   ================================================================ */
'use strict';

defer(() => {
  const grid = $qs('[data-team]');
  if (!grid) return;
  grid.innerHTML = DATA.team.map((m) => `
    <div class="team-card reveal">
      <div class="team-card__avatar" aria-hidden="true">${esc(m.initials)}</div>
      <h3>${esc(m.name)}</h3>
      <p>${esc(m.role)}</p>
      <p style="font-size:13px; margin-top:6px;">${esc(m.bio)}</p>
    </div>`).join('');
});
