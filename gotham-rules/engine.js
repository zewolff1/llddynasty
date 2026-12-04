const LLD_CH_ICON = { batman: '🦇', robin: '🐦', batgirl: '🦸‍♀️', nightwing: '🌙', gordon: '👮', joker: '🃏', harley: '♦️', hatter: '🎩', pyg: '🐷', waller: '🪖', deadshot: '🎯', croc: '🐊', kite: '🪁', moth: '🦋', penguin: '🐧', riddler: '❓', scarecrow: '🌾', bane: '💪', catwoman: '🐈‍⬛', clayface: '🧱' };
// Link characters to MFL player ids. Put this in your config (window.LLD_CONFIG.characters) - anything left out falls back to the default image path / name icon:
//   characters: { "16001": { name: "Batman", icon: "🦇", img: "https://.../batman.png", ability: "Dark Knight" }, ... }
// Default image if none given: <logoFallback.generic's repo>/content/characters/<playerId>.png
function lldChSlug(n) { return String(n || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
function lldChCfg0(pid, nm) { try { const m = (window.LLD_CONFIG || {}).characters || {}; if (m[String(pid)]) return m[String(pid)]; const k = lldChSlug(nm); const hit = Object.keys(m).find(x => lldChSlug(x) === k); return hit ? m[hit] : {}; } catch (e) { return {}; } }
// built-in abilities by character name (text only; your config can still override with "ability")
const LLD_GTH_ABD = {
    "Batman": [["Utility Belt", "After lock, your worst starter swaps for your best bench player if the bench player scored more."], ["Case Closed", "A bonus for each scoring player who is affected by an ability."]],
    "Robin": [["Partners in Crime", "If your top two starters both beat their projections, you get a bonus on both."]],
    "Batgirl": [["Oracle", "You take a share of your biggest gap behind your opponent at one position."]],
    "Nightwing": [["Backup Plan", "Your best bench player adds a share of his points to your total."]],
    "Commissioner Gordon": [["Arkham Watch", "A bonus for each villain currently in Arkham."]],
    "Joker": [["Wild Card", "Each week one of your counting players is picked at random and gets a random bonus."]],
    "Harley Quinn": [["Mallet Mayhem", "You gain a bonus for every point your opponent's bench scores."]],
    "Penguin": [["Compound Interest", "A bonus for each week in a row a player has started, up to a cap."]],
    "Two-Face": [["Double or Half", "A starter you pick is doubled if he beats his projection and halved if he falls short."]],
    "Poison Ivy": [["Poison Kiss", "You gain a bonus for each week in a row one of your opponent's players has scored."]],
    "Riddler": [["Mind Control", "One opposing starter is automatically placed as a reserve."]],
    "Mr. Freeze": [["Freeze", "One opposing starter scores what he scored last week."]],
    "Bane": [["Venom", "A bonus for each week in a row a player scores."]],
    "Scarecrow": [["Fear Gas", "One position requirement changes for this matchup."]],
    "Clayface": [["Copycat", "Copies one ability from a teammate."]],
    "Solomon Grundy": [["Slow Rise", "A benched player gains a bonus each week he sits, and gets all of it the week he starts."]],
    "Ra's al Ghul": [["Lazarus Pit", "An injured or bye starter scores his average instead of zero."]],
    "Talia al Ghul": [["Defector", "A bonus on your starters who used to be on your opponent's team."]],
    "Catwoman": [["Cat Burglar", "You gain a bonus for each of your starters who was once on your opponent's team."]],
    "Calendar Man": [["Full Calendar", "A bonus for each different kickoff time slot your starters cover."]],
    "Man-Bat": [["Night Flight", "A bonus for each of your starters playing in a night game."]],
    "Clock King": [["Time Trap", "You gain a bonus for each different kickoff time slot your opponent's starters cover."]],
    "Professor Pyg": [["Lights Out", "You gain a bonus for each of your opponent's starters playing in a night game."]],
    "Firefly": [["Afterburn", "Each of your starters gives a share of his points from last week as a bonus."]],
    "Mad Hatter": [["Tea Party", "One of your starters counts the higher of this week and last week."]],
    "Hugo Strange": [["Failed Evaluation", "You gain a bonus when your opponent's top two starters both miss their projections."]],
    "Killer Croc": [["Cold-Blooded", "You gain a bonus for each opposing starter who scores less than he did last week."]],
    "Deadshot": [["Called Shot", "Pick one of your starters. If he beats his projection, you gain a bonus of a share of his points. If he misses, nothing happens."]],
    "Amanda Waller": [["Black Files", "A bonus for each unique ability used this season."]],
    "Victor Zsasz": [["Tally Marks", "A bonus for each player you started last week who was cut."]],
    "Anarky": [["Redistribution", "You are lower in the waiver order than your opponent: a bonus."]],
    "Anarchy": [["Redistribution", "You are lower in the waiver order than your opponent: a bonus."]],
    "Tony Zucco": [["Black Market", "You are higher in the waiver order than your opponent: a bonus."]],
    "Rupert Thorne": [["Backroom Deal", "You outscored the team you are playing this week, last week: a bonus for every point of the gap."]],
    "Killer Moth": [["Moth to a Flame", "The team you are playing this week outscored you last week: a bonus for every point of the gap."]],
    "Black Mask": [["Faceless Rule", "You are ranked above the team you are playing this week: a bonus for every spot of the gap."]],
    "Condiment King": [["Catch Up", "You are ranked below the team you are playing this week: a bonus for every spot of the gap."]],
    "Ventriloquist": [["Strings Pulled", "You gain a bonus for each of your opponent's starters who was on their bench last week."]],
    "Maxie Zeus": [["Offerings to Olympus", "You get a share of every point your bench players score."]],
    "Cluemaster": [["Hidden Fee", "You gain a bonus for each week in a row one of your opponent's starters has started."]],
    "Polka-Dot Man": [["Spotlight", "A starter who was on your bench last week gets a bonus."]],
    "Hush": [["Surgical Strike", "You gain a bonus for each player your opponent added this week who is starting."]],
    "Deathstroke": [["Terminated", "You gain a bonus for each player your opponent started last week who was cut."]],
    "Sal Maroni": [["Second Opinion", "After your lineup locks, swap one starter for a bench player and the better of the two counts."]],
    "Phantasm": [["Reborn", "Save a bench player's score, then swap it in for any one starter in a later week (once per season)."]]
};
function lldGthAbd(nm) {
    if (!lldGthAbd.m) { lldGthAbd.m = {}; Object.keys(LLD_GTH_ABD).forEach(k => { lldGthAbd.m[lldChSlug(k)] = LLD_GTH_ABD[k]; }); lldGthAbd.m.gordon = LLD_GTH_ABD["Commissioner Gordon"]; }
    const k = lldChSlug(nm); return lldGthAbd.m[k] || lldGthAbd.m[k.replace(/^commissioner/, '')] || null;
}
function lldChCfg(pid, nm) { const b = lldChCfg0(pid, nm); if (b && b.ability) return b; const a = lldGthAbd(nm); return a ? Object.assign({}, b, { ability: a.map(x => x[0]).join(' + ') }) : b; }
function lldChAv(pid, nm) {
    const c = lldChCfg(pid, nm), ic = c.icon || lldChIcon(nm), src = c.img || ('https://raw.githubusercontent.com/zewolff1/llddynasty/main/content/characters/' + lldChSlug(nm) + '.png');
    return `<div class="lc-av"><span class="lc-ic">${ic}</span><img src="${src}" alt="" onload="this.previousElementSibling.style.display='none'" onerror="this.remove()"></div>`;
}
function lldChIcon(n) { const k = Object.keys(LLD_CH_ICON).find(x => n.toLowerCase().indexOf(x) >= 0); return k ? LLD_CH_ICON[k] : (n.replace(/[^A-Za-z]/g, '').charAt(0) || '?').toUpperCase(); }
const LLD_GTH_CAP = { mult: 1.5, max: 3, slots: ['ANY','ANY','ANY','ANY','ANY','ANY','ANY','ANY','ANY','ANY'], base: 8, dep: 2 }; // 10 starters in any combination (MFL: 1 Head Coach, 1-2 Def, 10 players); captains are 3 of the 10
const LLD_GTH_ELIG = { ANY: ['QB', 'RB', 'WR', 'TE'], QB: ['QB'], RB: ['RB'], WR: ['WR'], TE: ['TE'], FLEX: ['RB', 'WR', 'TE'] };
function lldGthCapKey() { return 'lld_gth_lay_' + String(fid).padStart(4, '0'); }
// before Submit: tick the MFL checkboxes to match the Captain / Reserve layout so MFL gets a real lineup (it needs at least 8 starters), not just the characters
function lldGthSyncMfl() { try { const S = window._gthSync; if (!lldGthOn() || !S || !currentDoc) return; S.all.forEach(pid => { const cb = currentDoc.querySelector(`input[value="${pid}"]`); if (cb) cb.checked = S.on.has(pid); }); } catch (e) { console.warn('gth sync', e); } }
function lldGthLay() { try { return JSON.parse(lldGet(lldGthCapKey(), '{}')) || {}; } catch (e) { return {}; } }
function lldGthLaySave(m) { lldSet(lldGthCapKey(), JSON.stringify(m)); }
function lldGthInfo(row) {
    const r = $(row); let played = r.hasClass('lld-played');
    let sc = parseFloat(r.find('.lld-pscore b').text()), pj = parseFloat(r.find('.proj-popup-trigger').attr('data-proj'));
    const pid = String(r.attr('data-pid')), pos = (r.find('.pos-open-menu, [class*="pos-text-"]').first().text() || '').trim().toUpperCase();
    if (lldAdmin() && lldBv('gtp') === '1' && (!(pj > 0) || r.attr('data-gtp'))) { // test mode: made-up projections (and scores for about half the players) so points can be tested with no projections
        let h = 0; for (let i = 0; i < pid.length; i++) h = (h * 31 + pid.charCodeAt(i)) % 997;
        pj = ({ QB: 18, RB: 12, WR: 11, TE: 8 }[pos] || 9) + (h % 7); played = h % 2 === 0; sc = played ? Math.round(pj * (0.55 + (h % 10) / 10) * 10) / 10 : NaN;
        r.attr('data-gtp', '1'); r.find('.proj-popup-trigger').attr('data-proj', pj.toFixed(1)).find('.lld-pj-n').text(pj.toFixed(1)); // show it in the row too
    }
    const km = r.text().match(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\b/i), night = !!km && km[4].toUpperCase() === 'PM' && +km[2] !== 12 && +km[2] >= 7; // kickoff text shown on the row
    let slot = -1; if (km) { const dy = km[1].toLowerCase(), hr = +km[2], pm = km[4].toUpperCase() === 'PM', h24 = pm ? (hr === 12 ? 12 : hr + 12) : (hr === 12 ? 0 : hr); if (dy === 'thu' && h24 >= 19) slot = 0; else if (dy === 'sun') slot = h24 < 15 ? 1 : h24 < 19 ? 2 : 3; else if (dy === 'mon' && h24 >= 19) slot = 4; } // kickoff slot: Thu night, Sun 1 PM, Sun 4 PM, Sun night, Mon night
    return { slot, night, ko: km ? km[0] : '', pid, name: r.attr('data-pname') || r.find('.full-name').text().trim(), pos, v: (played && isFinite(sc)) ? sc : (isFinite(pj) ? pj : 0), played: played && isFinite(sc), pj: isFinite(pj) ? pj : 0 };
}
function lldGthFit(caps, rs) {
    const open = {}; LLD_GTH_CAP.slots.forEach(t => open[t] = (open[t] || 0) + 1); const slot = {};
    const fill = (i, types) => { for (const t of types) { if (open[t] > 0 && LLD_GTH_ELIG[t].indexOf(i.pos) >= 0) { open[t]--; slot[i.pid] = t; return true; } } return false; };
    caps.forEach(i => { if (!fill(i, ['ANY'])) slot[i.pid] = 'extra'; });
    rs.forEach(i => { if (slot[i.pid] === undefined) fill(i, ['ANY']); });
    return { open, slot };
}
// Characters. Joker's ability is built; Batman and Catwoman are placeholders until their abilities are decided. The pick is saved on this device.
// the characters you can pick are the ones on your roster (Coach + Defense slots), not a fixed list
function lldGthCharList() { try { const R = lldChRoster(), a = []; if (R.leader) a.push(R.leader); R.sk.forEach(x => a.push(x));
        let k = 0; const out = a.map(c => ({ id: lldChSlug(c.nm), name: c.nm, pid: c.pid, on: !!c.on && (++k <= 2), role: (R.leader && c.pid === R.leader.pid) ? 'leader' : 'sidekick', mark: lldChAv(c.pid, c.nm) }));
        const T = window._gthTryChar; if (T) { out.forEach(x => { x.on = x.id === T.id; }); if (!out.some(x => x.id === T.id)) out.push({ id: T.id, name: T.name, pid: T.key, on: true, role: T.role || 'sidekick', mark: lldChAv(T.key, T.name) }); }
        return out; } catch (e) { return []; } }
const LLD_GTH_JOKER = { win: 2, lose: 0.5 }; // Wild Card: multiplier when the pick beats his projection / falls short
const LLD_GTH_ABIL = { joker: { name: 'Wild Card', desc: 'Each week the dashboard picks one of your counting players at random and gives him a random bonus. You cannot plan for it, and neither can your opponent.' }, twoface: { name: 'Double or Half', desc: 'Pick one player who counts for you. If he beats his projection his points are doubled. If he falls short they are cut in half.' } };
const LLD_GTH_CAL = { pct: 2, slots: ['Thu night', 'Sun 1 PM', 'Sun 4 PM', 'Sun night', 'Mon night'] }; // Calendar Man: % on every counting player for each different slot covered
const LLD_GTH_NIGHT = { pct: 10 }; // Man-Bat Night Flight: % bonus per counting player in a night game
const LLD_GTH_WILD = { min: 0, max: 35 }; // Joker: the random bonus is a whole % between these
function lldGthCharKey() { return 'lld_gth_char_' + String(fid).padStart(4, '0'); }
function lldGthWildKey() { return 'lld_gth_wild_' + String(fid).padStart(4, '0'); }
function lldGthChars() {
    const box = document.getElementById('gth-chars'); if (!box) return;
    const L = lldGthCharList(), act = L.filter(c => c.on);
    window._gthOpen = window._gthOpen || {};
    box.innerHTML = L.length ? L.map(c => `<div class="gth-cr ${c.on ? 'on' : 'off'}${window._gthOpen[c.id] ? ' open' : ''}" data-ch="${c.id}"><div class="gth-crm"><span class="m">${c.mark}</span><div class="n"><b>${c.name}</b><small>${(() => { const a = (lldGthAbd(c.name) || [])[0]; return a ? '<i>' + a[0] + '</i> ' + a[1] : ''; })()}</small></div><span class="gth-crb"></span><button type="button" class="gth-crs" data-pid="${c.pid}" data-role="${c.role}">${c.on ? 'Bench' : 'Start'}</button></div><div class="gth-crd"></div></div>`).join('') : '<div class="lc-none">No characters on your roster yet</div>';
    const n = document.getElementById('gth-chn'); if (n) { n.textContent = act.length ? act.map(c => c.name).join(' + ') : 'none starting'; try { if (lldAdmin() && String(fid).padStart(4, '0') !== String(myFid).padStart(4, '0')) n.textContent += ' \u00B7 ' + (leagueFranchises[String(fid).padStart(4, '0')] || fid); } catch (e) { } }
    if (!document.getElementById('gth-abil')) box.insertAdjacentHTML('afterend', '<div id="gth-abil"></div>');
}
// Tap a character to start or bench him in your MFL lineup (2 characters at most in total, and 1 leader at most). Submit the lineup as usual afterwards.
$(document).on('click', '#gth-chars .gth-crm', function (e) { if ($(e.target).closest('.gth-crs').length) return; const o = $(this).closest('.gth-cr'); o.toggleClass('open'); window._gthOpen = window._gthOpen || {}; window._gthOpen[o.attr('data-ch')] = o.hasClass('open'); });
$(document).on('click', '#gth-chars .gth-crs[data-pid]', function (e) { e.stopPropagation();
    const pid = this.dataset.pid, role = this.dataset.role, cb = currentDoc && currentDoc.querySelector(`input[value="${pid}"]`); if (!cb) return;
    if (!cb.checked) { const L = lldGthCharList(), n = L.filter(c => c.on && c.role === role).length, max = role === 'leader' ? 1 : 2; if (L.filter(c => c.on).length >= 2) { try { lldPlayedToast('You can start 2 characters. Bench one first.'); } catch (e) { } return; } if (n >= max) { try { lldPlayedToast(role === 'leader' ? 'Bench your leader first.' : 'You can start 2 sidekicks. Bench one first.'); } catch (e) { } return; } }
    cb.checked = !cb.checked; try { renderActiveTab(); } catch (e) { } lldGthCapRender();
});
$(document).on('change', '#gth-wild', function () { lldSet(lldGthWildKey(), this.value); lldGthCapRender(); });
// Joker's Wild Card: works out the change to the total and fills the ability card
// ability effect on one row: a round icon with the label in the details, and the change in points under the projection box
function lldGthFx(row, ico, label, txt, neg, off) {
    if (window._gthFxOnly && row !== window._gthFxOnly) return; // free agent preview: only the row being previewed gets an icon
    const r = $(row), im = window._lldGthFxImg; off = off || window._lldGthFxOff; txt = String(txt).replace(/\s*ability\s*$/i, '');
    const fx = `<div class="gth-fx${off ? ' off' : ''}" title="${String(label).replace(/"/g, '')}"><span class="gth-ci${im ? ' pic' : ''}">${im ? `<img src="${im}" alt="" onerror="this.parentNode.classList.remove('pic');this.parentNode.textContent='${ico}'">` : ico}</span><span>${label}</span></div>`;
    const ft = r.find('.lld-clr-f').first(); // the footer line (NOW / boom-bust): the character icons sit at its right end
    if (ft.length) { let g = ft.children('.gth-fxs'); if (!g.length) g = $('<span class="gth-fxs"></span>').appendTo(ft); g.append(fx); } else r.find('.lld-det').first().append(fx);
    const pj = r.find('.proj-popup-trigger').first(); if (pj.length) pj.after(`<div class="gth-pj${neg ? ' dn' : ''}${off ? ' off' : ''}">${txt}</div>`);
}
// ---- Gotham: the rest of the character abilities. Every number is in LLD_GTH_X so you can tune it. ----
// Abilities that need league data (the opponent's lineup, last week, standings, streaks, waiver order...) use made-up numbers while Test mode is on, and say "needs league data" when it is off.
const LLD_GTH_X = { oracle: 25, mallet: 25, arkhamPct: 2, kiss: 0.25, venomPct: 1, defectPct: 10, burglar: 2, clockPct: 2, pyg: 1, firefly: 10, hugoPct: 5, croc: 1, calledPct: 20, wallerPct: 0.5, zsasz: 2, wvPct: 3, thorne: 10, moth: 10, mask: 1, cond: 1.5, vent: 1, clue: 0.25, polkaPct: 10, hush: 2, stroke: 2, slowPct: 3, slowMax: 15, pengPct: 1.5, mindCap: 0.5, freezeRate: 1 };
function lldGthH(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
function lldGthR(seed) { let a = lldGthH(seed); return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const LLD_GTH_OPPN = ['Patrick Mahomes', 'Saquon Barkley', 'Jahmyr Gibbs', 'Ja\'Marr Chase', 'Zay Flowers', 'DK Metcalf', 'Jameson Williams', 'Mark Andrews', 'James Cook', 'Trey McBride', 'Derrick Henry', 'Nico Collins', 'Joe Burrow', 'Tyreek Hill'];
function lldGthCtx(cnt, bn) { // made-up league data, the same all week (seeded by league, team and week); only when Test mode is on
    if (!(window._gthTry || (lldAdmin() && lldBv('gtp') === '1') || (window._gthRealOpp && window._gthRealOpp.opp))) return null;
    const wk = parseInt(window._lldServedWeek, 10) || 0, R = lldGthR([lid, fid, wk, 'ctx'].join('|')), mp = {};
    cnt.concat(bn).forEach(i => { const r = lldGthR([lid, fid, wk, i.pid].join('|')); mp[i.pid] = { last: Math.round(i.v * (0.6 + r() * 0.8) * 10) / 10, sS: 1 + Math.floor(r() * 6), sC: Math.floor(r() * 6), former: r() < 0.15, benchLast: r() < 0.15, bw: Math.floor(r() * 5), avg: Math.max(6, i.pj || 8), out: r() < 0.08 }; });
    let pos = ['QB', 'RB', 'RB', 'WR', 'WR', 'WR', 'TE', 'RB', 'WR', 'TE'], base = { QB: 18, RB: 12, WR: 11, TE: 8 }, opp = pos.map((p, k) => { const pj = base[p] + R() * 8, sl = Math.floor(R() * 5); return { name: LLD_GTH_OPPN[k], pos: p, pj, v: Math.round(pj * (0.6 + R() * 0.8) * 10) / 10, last: Math.round(pj * (0.6 + R() * 0.8) * 10) / 10, slot: sl, night: sl === 0 || sl === 3 || sl === 4, sS: 1 + Math.floor(R() * 6), sC: Math.floor(R() * 6), wasBench: R() < 0.15 }; });
    let ob = [0, 1, 2, 3].map(k => ({ name: LLD_GTH_OPPN[10 + k], v: Math.round((3 + R() * 9) * 10) / 10 }));
    const RO = window._gthRealOpp; if (RO && RO.opp && RO.opp.length) { opp = RO.opp.map(o => Object.assign({}, o)); ob = RO.ob.length ? RO.ob : ob; cnt.concat(bn).forEach(i => { if (RO.mine && RO.mine[i.pid] !== undefined) mp[i.pid].last = RO.mine[i.pid]; }); }
    const myLast = cnt.reduce((a, i) => a + mp[i.pid].last, 0), oppLast = opp.reduce((a, o) => a + o.last, 0);
    return { dummy: true, real: !!(RO && RO.opp && RO.opp.length), mp, opp, ob, myLast, oppLast, myRank: 1 + Math.floor(R() * 12), oppRank: 1 + Math.floor(R() * 12), myWv: 1 + Math.floor(R() * 12), oppWv: 1 + Math.floor(R() * 12), arkham: 1 + Math.floor(R() * 6), used: 1 + Math.floor(R() * 8), cutStarted: Math.floor(R() * 3), oppAdded: Math.floor(R() * 3), oppCut: Math.floor(R() * 3) };
}
const LLD_GTH_NEEDS = 'Needs league data (your opponent, last week or standings). Turn on Test mode on the Commissioner tools screen to preview it with made-up numbers.';
// each entry: name, icon, needs league data?, and a function that returns { d: change to your total, st: status text, opp: change to your opponent's total (optional), fx: [row effects] }
const LLD_GTH_XA = {
    batgirl: ['Oracle', '🦇', 1, c => { const P = ['QB', 'RB', 'WR', 'TE'], mine = {}, th = {}; P.forEach(p => { mine[p] = c.cnt.filter(i => i.pos === p).reduce((a, i) => a + c.pts(i), 0); th[p] = c.ctx.opp.filter(o => o.pos === p).reduce((a, o) => a + o.v, 0); }); const g = P.map(p => [p, th[p] - mine[p]]).sort((a, b) => b[1] - a[1])[0]; const d = g[1] > 0 ? g[1] * LLD_GTH_X.oracle / 100 : 0; return { d, st: g[1] > 0 ? `Biggest gap: ${g[0]} (${g[1].toFixed(1)} behind). You take ${LLD_GTH_X.oracle}%: <b class="up">+${d.toFixed(1)}</b>` : 'You are ahead at every position: no bonus.' }; }],
    commissionergordon: ['Arkham Watch', '👮', 1, c => { const d = c.total * (Math.pow(1 + LLD_GTH_X.arkhamPct / 100, c.ctx.arkham) - 1); return { d, st: `${c.ctx.arkham} villains in Arkham: +${LLD_GTH_X.arkhamPct}% each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    harleyquinn: ['Mallet Mayhem', '♦️', 1, c => { const b = c.ctx.ob.reduce((a, o) => a + o.v, 0), d = b * LLD_GTH_X.mallet / 100; return { d, st: `Their bench scores ${b.toFixed(1)}. You take ${LLD_GTH_X.mallet}%: <b class="up">+${d.toFixed(1)}</b>` }; }],
    penguin: ['Compound Interest', '\uD83D\uDC27', 1, c => { const d = c.each((i, add) => { const s = Math.min(5, c.ctx.mp[i.pid].sS), b = c.pts(i) * s * LLD_GTH_X.pengPct / 100; add(b, '\uD83D\uDC27', `${s} weeks in a row`, `+${b.toFixed(1)} ability`); }); return { d, st: `+${LLD_GTH_X.pengPct}% for each week in a row a player has started (up to 5): <b class="up">+${d.toFixed(1)}</b>` }; }],
    poisonivy: ['Poison Kiss', '🌹', 1, c => { const w = c.ctx.opp.reduce((a, o) => a + Math.min(5, o.sC), 0), d = w * LLD_GTH_X.kiss; return { d, st: `${w} total weeks in a row of scoring across their starters: <b class="up">+${d.toFixed(1)}</b>` }; }],
    riddler: ['Mind Control', '❓', 1, c => { const t = c.ctx.opp.slice().sort((a, b) => b.v - a.v)[0], cut = t.v * LLD_GTH_X.mindCap; return { d: 0, opp: -cut, st: `${t.name} (their best, ${t.v.toFixed(1)}) is forced to reserve and loses his bonus: <b class="dn">their total ${(-cut).toFixed(1)}</b>` }; }],
    mrfreeze: ['Freeze', '❄️', 1, c => { const btn = c.pk('Freeze who?', c.ctx.opp.map(o => ({ v: o.name, pos: o.pos, a: o.name, b: `${o.pos} · projected ${o.v.toFixed(1)} · last week ${o.last.toFixed(1)}`, s: -(o.v - Math.min(o.v, o.last)), neg: 1 }))), t = c.pickOpp(); if (!t) return { d: 0, st: 'Choose which opposing starter to freeze.', btn }; const nv = Math.min(t.v, t.last), cut = t.v - nv; return { d: 0, opp: -cut, st: `${t.name} scores what he scored last week (${t.last.toFixed(1)}): <b class="dn">their total ${(-cut).toFixed(1)}</b>`, btn }; }],
    bane: ['Venom', '\uD83D\uDCAA', 1, c => { const d = c.each((i, add) => { const s = Math.min(5, c.ctx.mp[i.pid].sC), b = c.pts(i) * s * LLD_GTH_X.venomPct / 100; add(b, '\uD83D\uDCAA', `${s} weeks scoring`, `+${b.toFixed(1)} ability`); }); return { d, st: `+${LLD_GTH_X.venomPct}% for each week in a row a player has scored (up to 5): <b class="up">+${d.toFixed(1)}</b>` }; }],
    scarecrow: ['Fear Gas', '🎃', 0, c => ({ d: 0, st: 'With 10 starters in any position there are no position requirements to change. Tell me what Fear Gas should do now and I will build it.' })],
    solomongrundy: ['Slow Rise', '\uD83E\uDDDF', 1, c => { const d = c.each((i, add) => { const w = c.ctx.mp[i.pid].bw, b = c.pts(i) * Math.min(LLD_GTH_X.slowMax, w * LLD_GTH_X.slowPct) / 100; add(b, '\uD83E\uDDDF', `Sat ${w} weeks`, `+${b.toFixed(1)} ability`); }); return { d, st: `+${LLD_GTH_X.slowPct}% per week a player sat, up to ${LLD_GTH_X.slowMax}%, paid the week he starts: <b class="up">+${d.toFixed(1)}</b>` }; }],
    rasalghul: ['Lazarus Pit', '\uD83D\uDD25', 1, c => { const names = []; const d = c.each((i, add) => { if (!c.ctx.mp[i.pid].out) return; const a = c.ctx.mp[i.pid].avg; if (!i._bn) names.push(i.name); add(a, '\uD83D\uDD25', 'Out: scores his average', `+${a.toFixed(1)} ability`); }); return { d, st: names.length ? `${names.join(', ')} out this week: scores his average instead of zero: <b class="up">+${d.toFixed(1)}</b>` : 'Nobody in your lineup is out or on a bye this week: no bonus.' }; }],
    taliaalghul: ['Defector', '\uD83D\uDDE1\uFE0F', 1, c => { let n = 0; const d = c.each((i, add) => { if (!c.ctx.mp[i.pid].former) return; if (!i._bn) n++; const b = c.pts(i) * LLD_GTH_X.defectPct / 100; add(b, '\uD83D\uDDE1\uFE0F', `Used to play for them +${LLD_GTH_X.defectPct}%`, `+${b.toFixed(1)} ability`); }); return { d, st: `${n} starter${n === 1 ? '' : 's'} used to be on their team: <b class="up">+${d.toFixed(1)}</b>` }; }],
    catwoman: ['Cat Burglar', '\uD83D\uDC08', 1, c => { let n = 0; const d = c.each((i, add) => { if (!c.ctx.mp[i.pid].former) return; if (!i._bn) n++; add(LLD_GTH_X.burglar, '\uD83D\uDC08', 'Stolen from them', `+${LLD_GTH_X.burglar} ability`); }); return { d, st: `${n} starter${n === 1 ? '' : 's'} once on their team, +${LLD_GTH_X.burglar} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    clockking: ['Time Trap', '⏰', 1, c => { const n = new Set(c.ctx.opp.map(o => o.slot)).size, d = c.total * n * LLD_GTH_X.clockPct / 100; return { d, st: `Their starters cover ${n} of 5 kickoff slots, +${LLD_GTH_X.clockPct}% each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    professorpyg: ['Lights Out', '🐷', 1, c => { const n = c.ctx.opp.filter(o => o.night).length, d = n * LLD_GTH_X.pyg; return { d, st: `${n} of their starters play at night, +${LLD_GTH_X.pyg} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    firefly: ['Afterburn', '\uD83D\uDD25', 1, c => { const d = c.each((i, add) => { const b = c.ctx.mp[i.pid].last * LLD_GTH_X.firefly / 100; add(b, '\uD83D\uDD25', `${LLD_GTH_X.firefly}% of last week (${c.ctx.mp[i.pid].last.toFixed(1)})`, `+${b.toFixed(1)} ability`); }); return { d, st: `${LLD_GTH_X.firefly}% of each starter's points from last week: <b class="up">+${d.toFixed(1)}</b>` }; }],
    madhatter: ['Tea Party', '\uD83C\uDFA9', 1, c => { const g = i => c.ctx.mp[i.pid].last - i.v; const sl = c.pk('Whose score counts higher?', c.cnt.map(i => ({ v: i.name, pos: i.pos, a: i.name, b: `${i.pos} · this week ${i.v.toFixed(1)} · last week ${c.ctx.mp[i.pid].last.toFixed(1)}`, s: Math.max(0, g(i)) }))), best = c.pickMine(); if (!best) return { d: 0, st: 'Choose which starter counts the higher of this week and last week.', btn: sl }; c.list.forEach(i => { if (g(i) > 0) lldGthFx(i.row, '\uD83C\uDFA9', 'Counts last week\'s score', `+${g(i).toFixed(1)} ability`, false, i._bn || c.pv || i !== best); }); if (!best || g(best) <= 0) return { d: 0, btn: sl, st: 'Every starter scored more this week than last: no bonus.' }; return { d: g(best), btn: sl, st: `${best.name} counts last week's ${c.ctx.mp[best.pid].last.toFixed(1)} instead of ${best.v.toFixed(1)}: <b class="up">+${g(best).toFixed(1)}</b>` }; }],
    hugostrange: ['Failed Evaluation', '🧪', 1, c => { const t = c.ctx.opp.slice().sort((a, b) => b.v - a.v).slice(0, 2), ok = t.length === 2 && t.every(o => o.v < o.pj), d = ok ? c.total * LLD_GTH_X.hugoPct / 100 : 0; return { d, st: ok ? `Their top two (${t.map(o => o.name).join(', ')}) both missed their projections: <b class="up">+${d.toFixed(1)}</b>` : 'Their top two starters did not both miss: no bonus.' }; }],
    killercroc: ['Cold-Blooded', '🐊', 1, c => { const n = c.ctx.opp.filter(o => o.v < o.last).length, d = n * LLD_GTH_X.croc; return { d, st: `${n} of their starters scored less than last week, +${LLD_GTH_X.croc} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    deadshot: ['Called Shot', '🎯', 0, c => { const P = LLD_GTH_X.calledPct, bn = i => c.pts(i) * P / 100; let best = null; try { best = c.pickMine(); } catch (e) { if (window._gthTry) best = c.cnt.slice().sort((a, b) => b.v - a.v)[0] || null; } const sl = c.pk('Call your shot', c.cnt.map(i => ({ v: i.name, pos: i.pos, a: i.name, b: `${i.pos} · projected ${i.pj ? i.pj.toFixed(1) : '?'}`, s: bn(i) }))); if (!best) return { d: 0, st: 'Choose the starter you are calling.', btn: sl }; const hit = best.pj > 0 && best.v >= best.pj, b = bn(best); c.list.forEach(i => { if (i === best) lldGthFx(i.row, '🎯', `Called Shot: beat ${best.pj ? best.pj.toFixed(1) : 'proj'}`, best.played ? (hit ? `+${b.toFixed(1)} ability` : '0.0 ability') : `+${b.toFixed(1)} if he hits`, false, i._bn || c.pv); }); if (best.played) return hit ? { d: b, btn: sl, st: `Hit! ${best.name} beat his projection of ${best.pj.toFixed(1)}: <b class="up">+${b.toFixed(1)}</b>` } : { d: 0, btn: sl, st: `Missed. ${best.name} fell short of ${best.pj ? best.pj.toFixed(1) : 'his projection'}: no bonus.` }; return { d: 0, btn: sl, st: `${best.name} beats ${best.pj ? best.pj.toFixed(1) : 'his projection'}: <b class="up">+${b.toFixed(1)}</b> (${P}% of his points). If he misses, nothing.` }; }],
    amandawaller: ['Black Files', '📁', 1, c => { const d = c.total * c.ctx.used * LLD_GTH_X.wallerPct / 100; return { d, st: `${c.ctx.used} different abilities used this season, +${LLD_GTH_X.wallerPct}% each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    victorzsasz: ['Tally Marks', '📊', 1, c => { const d = c.ctx.cutStarted * LLD_GTH_X.zsasz; return { d, st: `${c.ctx.cutStarted} player${c.ctx.cutStarted === 1 ? '' : 's'} you started last week were cut, +${LLD_GTH_X.zsasz} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    anarchy: ['Redistribution', '🅰️', 1, c => { const ok = c.ctx.myWv > c.ctx.oppWv, d = ok ? c.total * LLD_GTH_X.wvPct / 100 : 0; return { d, st: ok ? `You are #${c.ctx.myWv} in the waiver order, they are #${c.ctx.oppWv}: <b class="up">+${d.toFixed(1)}</b>` : `You are higher in the waiver order (#${c.ctx.myWv} vs #${c.ctx.oppWv}): no bonus.` }; }],
    tonyzucco: ['Black Market', '💰', 1, c => { const ok = c.ctx.myWv < c.ctx.oppWv, d = ok ? c.total * LLD_GTH_X.wvPct / 100 : 0; return { d, st: ok ? `You are #${c.ctx.myWv} in the waiver order, they are #${c.ctx.oppWv}: <b class="up">+${d.toFixed(1)}</b>` : `You are lower in the waiver order (#${c.ctx.myWv} vs #${c.ctx.oppWv}): no bonus.` }; }],
    ruperthorne: ['Backroom Deal', '🤝', 1, c => { const g = c.ctx.myLast - c.ctx.oppLast, d = g > 0 ? g * LLD_GTH_X.thorne / 100 : 0; return { d, st: g > 0 ? `You outscored them by ${g.toFixed(1)} last week, ${LLD_GTH_X.thorne}% of the gap: <b class="up">+${d.toFixed(1)}</b>` : 'They outscored you last week: no bonus.' }; }],
    killermoth: ['Moth to a Flame', '🦋', 1, c => { const g = c.ctx.oppLast - c.ctx.myLast, d = g > 0 ? g * LLD_GTH_X.moth / 100 : 0; return { d, st: g > 0 ? `They outscored you by ${g.toFixed(1)} last week, ${LLD_GTH_X.moth}% of the gap: <b class="up">+${d.toFixed(1)}</b>` : 'You outscored them last week: no bonus.' }; }],
    blackmask: ['Faceless Rule', '🎭', 1, c => { const g = c.ctx.oppRank - c.ctx.myRank, d = g > 0 ? g * LLD_GTH_X.mask : 0; return { d, st: g > 0 ? `You are #${c.ctx.myRank}, they are #${c.ctx.oppRank}: ${g} spot${g === 1 ? '' : 's'}, +${LLD_GTH_X.mask} each: <b class="up">+${d.toFixed(1)}</b>` : `You are #${c.ctx.myRank}, they are #${c.ctx.oppRank}: you are not ranked above them.` }; }],
    condimentking: ['Catch Up', '🌭', 1, c => { const g = c.ctx.myRank - c.ctx.oppRank, d = g > 0 ? g * LLD_GTH_X.cond : 0; return { d, st: g > 0 ? `You are #${c.ctx.myRank}, they are #${c.ctx.oppRank}: ${g} spot${g === 1 ? '' : 's'}, +${LLD_GTH_X.cond} each: <b class="up">+${d.toFixed(1)}</b>` : `You are #${c.ctx.myRank}, they are #${c.ctx.oppRank}: you are not ranked below them.` }; }],
    ventriloquist: ['Strings Pulled', '🧵', 1, c => { const n = c.ctx.opp.filter(o => o.wasBench).length, d = n * LLD_GTH_X.vent; return { d, st: `${n} of their starters were on their bench last week, +${LLD_GTH_X.vent} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    cluemaster: ['Hidden Fee', '❓', 1, c => { const w = c.ctx.opp.reduce((a, o) => a + Math.min(5, o.sS), 0), d = w * LLD_GTH_X.clue; return { d, st: `${w} total weeks in a row started across their lineup, +${LLD_GTH_X.clue} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    polkadotman: ['Spotlight', '\uD83D\uDD34', 1, c => { const h = c.cnt.filter(i => c.ctx.mp[i.pid].benchLast).sort((a, b) => b.v - a.v)[0]; c.list.forEach(i => { if (c.ctx.mp[i.pid].benchLast) lldGthFx(i.row, '\uD83D\uDD34', `Spotlight +${LLD_GTH_X.polkaPct}%`, `+${(c.pts(i) * LLD_GTH_X.polkaPct / 100).toFixed(1)} ability`, false, i._bn || c.pv || i !== h); }); if (!h) return { d: 0, st: 'Nobody who started was on your bench last week: no bonus.' }; const d = c.pts(h) * LLD_GTH_X.polkaPct / 100; return { d, st: `${h.name} was on your bench last week: +${LLD_GTH_X.polkaPct}%: <b class="up">+${d.toFixed(1)}</b>` }; }],
    hush: ['Surgical Strike', '🩹', 1, c => { const n = Math.min(c.ctx.oppAdded, 10), d = n * LLD_GTH_X.hush; return { d, st: `${n} player${n === 1 ? '' : 's'} they added this week are starting, +${LLD_GTH_X.hush} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    deathstroke: ['Terminated', '⚔️', 1, c => { const d = c.ctx.oppCut * LLD_GTH_X.stroke; return { d, st: `${c.ctx.oppCut} player${c.ctx.oppCut === 1 ? '' : 's'} they started last week were cut, +${LLD_GTH_X.stroke} each: <b class="up">+${d.toFixed(1)}</b>` }; }],
    salmaroni: ['Second Opinion', '🔄', 0, c => { const w = c.cnt.slice().sort((a, b) => a.v - b.v)[0], b = c.bn.slice().sort((a, z) => z.v - a.v)[0]; if (!w || !b) return { d: 0, st: 'Needs a counting player and a bench player.' }; const g = Math.max(0, b.v - w.v); lldGthFx(w.row, '🔄', 'Second Opinion: swap', g ? `+${g.toFixed(1)} ability` : 'keeps him'); return { d: g, st: g ? `${b.name} (${b.v.toFixed(1)}) beats ${w.name} (${w.v.toFixed(1)}): the better score counts, <b class="up">+${g.toFixed(1)}</b>` : `${w.name} already beats your best bench player: no change.` }; }],
    phantasm: ['Reborn', '👻', 0, c => { const k = 'lld_gth_phan_' + String(fid).padStart(4, '0'); let s = {}; try { s = JSON.parse(lldGet(k, '{}')) || {}; } catch (e) { } const w = c.cnt.slice().sort((a, b) => a.v - b.v)[0], b = c.bn.slice().sort((a, z) => z.v - a.v)[0]; let d = 0, st = ''; if (s.used) st = `Used already this season (swapped in ${s.score.toFixed(1)}).`; else if (s.pid) { const g = w ? Math.max(0, s.score - w.v) : 0; d = g; st = `Saved ${s.name}'s ${s.score.toFixed(1)}. It replaces your lowest starter this week: <b class="up">+${g.toFixed(1)}</b>`; } else st = b ? `Save ${b.name}'s ${b.v.toFixed(1)} now and swap it in for a starter in a later week (once per season).` : 'Needs a bench player to save.'; return { d, st, btn: s.used ? '' : s.pid ? '<button type="button" class="gth-phb" data-a="use">Use it this week (final)</button>' : (b ? `<button type="button" class="gth-phb" data-a="save" data-pid="${b.pid}" data-n="${lldShEsc(b.name)}" data-s="${b.v}">Save ${lldShEsc(b.name)}'s score</button>` : '') }; }]
};
$(document).on('click', '.gth-phb', function () { const k = 'lld_gth_phan_' + String(fid).padStart(4, '0'); let s = {}; try { s = JSON.parse(lldGet(k, '{}')) || {}; } catch (e) { } if (this.dataset.a === 'save') s = { pid: this.dataset.pid, name: this.dataset.n, score: +this.dataset.s }; else if (this.dataset.a === 'use') s.used = true; lldSet(k, JSON.stringify(s)); lldGthCapRender(); });
function lldGthExtra(cc, caps, rs, fit, dp, M, bn, box, pv) {
    let E = LLD_GTH_XA[cc], key = cc;
    const cnt = caps.concat(rs.filter(i => fit.slot[i.pid])), pts = i => caps.indexOf(i) >= 0 ? i.v * M : i.v * (1 + dp / 100), total = cnt.reduce((a, i) => a + pts(i), 0), ctx = lldGthCtx(cnt, bn);
    const ch = lldGthCharList(), A = lldGthAbd((ch.find(x => x.id === cc) || {}).name || window._gthTryName || ''), desc = A && A[0] ? A[0][1] : '';
    bn.forEach(i => { i._bn = true; }); cnt.forEach(i => { i._bn = false; });
    const c = { cnt, caps, rs, bn, pts, total, ctx, sk: 1, pv: !!pv, list: cnt.concat(bn), d: 0 };
    const tgv = lldGet(lldGthPkKey(cc), '');
    c.pickOpp = () => c.ctx.opp.find(o => o.name === tgv) || (window._gthTry ? c.ctx.opp.slice().sort((a, b) => b.v - a.v)[0] : null);
    c.pickMine = () => c.cnt.find(i => i.name === tgv) || (window._gthTry ? c.cnt.slice().sort((a, b) => (c.ctx.mp[b.pid].last - b.v) - (c.ctx.mp[a.pid].last - a.v))[0] : null);
    c.pk = (title, rows) => { window._gthPk = window._gthPk || {}; window._gthPk[cc] = { title, rows, cur: tgv }; if (!tgv && !c.pv && !window._gthTry) { window._gthNeed = window._gthNeed || {}; window._gthNeed[cc] = 1; } return `<button type="button" class="gth-tgb ${tgv ? '' : 'need'}" data-cc="${cc}">${tgv ? 'Change: ' + tgv : 'Choose now'}</button>`; };
    c.each = fn => { c.d = 0; c.list.forEach(i => fn(i, (b, ico, lab, txt) => { if (!b) return; if (!i._bn) c.d += b; lldGthFx(i.row, ico, lab, txt, false, i._bn || c.pv); })); return c.d; };
    let r, extra = '';
    if (E[2] && !ctx) r = { d: 0, st: LLD_GTH_NEEDS };
    else r = E[3](c);
    if (r.btn) extra = r.btn;
    const oppTxt = r.opp ? `<div class="st">Your opponent's total: <b class="dn">${r.opp.toFixed(1)}</b> (shown separately, not part of your total)</div>` : '';
    box.innerHTML = `<div class="gth-ab"><div class="h"><b>${E[1]} ${E[0]}</b>${ctx ? '<small style="margin-left:8px;opacity:.7">' + (ctx.real ? 'REAL OPPONENT' : 'TEST DATA') + '</small>' : ''}</div><p>${desc}</p><div class="st">${r.st}</div>${oppTxt}${extra}</div>`;
    return r.d || 0;
}
function lldGthClayface(box, caps, rs, fit, dp, M, bn) { // Copycat: pick one of the other new abilities and run it as your own
    const opts = Object.keys(LLD_GTH_XA).filter(x => x !== 'scarecrow' && x !== 'phantasm'); let cur = lldGet(lldGthPkKey('clayface'), '');
    const rows = opts.map(o => { let v = 0; try { v = lldGthExtra(o, caps, rs, fit, dp, M, bn, document.createElement('div'), true) || 0; } catch (e) { } return { v: o, ic: LLD_GTH_XA[o][1], a: LLD_GTH_XA[o][0], b: ((lldGthAbd((lldGthCharList().find(x => x.id === o) || {}).name || '') || [[]])[0] || [])[1] || '', s: v }; });
    if (!cur && window._gthTry) cur = rows.slice().sort((a, b) => b.s - a.s)[0].v;
    window._gthPk = window._gthPk || {}; window._gthPk.clayface = { title: 'Copy whose ability?', rows, cur };
    const started = !window._lldGthPv && !window._gthTry; if (!cur && started) { window._gthNeed = window._gthNeed || {}; window._gthNeed.clayface = 1; }
    let d = 0, st = 'Choose which ability to copy.';
    if (cur && LLD_GTH_XA[cur]) { const tmp = document.createElement('div'), v = lldGthExtra(cur, caps, rs, fit, dp, M, bn, tmp, window._lldGthPv); d = v || 0; st = `Copying ${LLD_GTH_XA[cur][0]}: ` + ($(tmp).find('.st').first().html() || ''); }
    box.innerHTML = `<div class="gth-ab"><div class="h"><b>📎 Copycat</b></div><p>Copies one ability of another character.</p><div class="st">${st}</div><button type="button" class="gth-tgb ${cur ? '' : 'need'}" data-cc="clayface">${cur ? 'Change: ' + LLD_GTH_XA[cur][0] : 'Choose now'}</button></div>`;
    return d;
}
function lldGthPkKey(cc) { return 'lld_gth_tg_' + String(fid).padStart(4, '0') + '_' + cc + '_' + (parseInt(window._lldServedWeek, 10) || 0); }
function lldGthPkOpen(cc) {
    const P = (window._gthPk || {})[cc]; if (!P) return; $('#gth-pk').remove();
    const chs = lldGthCharList(), me = chs.find(x => x.id === cc), A = me ? lldGthAbd(me.name) : null, av = r => { if (r.pos) return `<span class="pa pa-${r.pos}">${r.pos}</span>`; const ch = chs.find(x => x.id === r.v); return ch ? lldChAv(ch.pid, ch.name) : `<span class="pa">${r.ic || '?'}</span>`; };
    const head = me ? `<div class="ph">${lldChAv(me.pid, me.name)}<div><b>${me.name}</b><small>${A && A[0] ? A[0][0] : ''}</small><p>${A && A[0] ? A[0][1] : ''}</p></div></div>` : '';
    const lbl = P.rows[0] && P.rows[0].pos ? (cc === 'mrfreeze' || cc === 'riddler' ? "Opponent's lineup" : 'Your starters') : 'Abilities';
    const rows = P.rows.map(r => `<button type="button" class="gth-pkr ${r.v === P.cur ? 'on' : ''}" data-v="${String(r.v).replace(/"/g, '&quot;')}">${av(r)}<span class="l"><b>${r.a}</b><small>${r.b || ''}</small></span><span class="s ${r.neg ? 'dn' : 'up'}">${r.s ? (r.s > 0 ? '+' : '') + r.s.toFixed(1) : '0.0'}</span></button>`).join('');
    $('body').append(`<div id="gth-pk" data-cc="${cc}"><div class="gth-pks"><div class="h"><b>${P.title}</b><button type="button" class="x">✕</button></div>${head}<div class="n">${lbl}. The number on the right is what each choice is worth right now. You must choose before you can submit.</div><div class="rl">${rows}</div></div></div>`);
}


// ---- Real opponent: who you play this week, their likely starters, their projections and last week's scores (from MFL) ----
async function lldGthOppLoad() {
    const wk = parseInt(window._lldServedWeek, 10) || 0; if (!wk) return;
    const R = window._gthRealOpp; if (R && R.wk === wk && Date.now() - R.t < 300000) return;
    if (window._gthOppBusy) return; window._gthOppBusy = true;
    const J = async q => { try { const r = await fetch(`${MFL_ORIGIN}/${year}/export?${q}&L=${lid}&JSON=1`, { credentials: 'include', cache: 'no-store' }); return JSON.parse(await r.text()); } catch (e) { return null; } };
    try {
        const me = String(fid).padStart(4, '0'), sc = await J(`TYPE=schedule&W=${wk}`);
        const ms = [].concat((sc && sc.schedule && sc.schedule.weeklySchedule && [].concat(sc.schedule.weeklySchedule).find(x => String(x.week) === String(wk)) || {}).matchup || []);
        let of = null; ms.forEach(m => { const f = [].concat(m.franchise || []).map(x => String(x.id).padStart(4, '0')); if (f.indexOf(me) >= 0) of = f.find(x => x !== me) || null; });
        if (!of) { window._gthRealOpp = { wk, t: Date.now(), none: true }; return; }
        const [ro, pj, ls, lg] = await Promise.all([J(`TYPE=rosters&FRANCHISE=${of}`), J(`TYPE=projectedScores&W=${wk}`), wk > 1 ? J(`TYPE=playerScores&W=${wk - 1}&YEAR=${year}`) : null, J('TYPE=league')]);
        const ids = [].concat((ro && ro.rosters && [].concat(ro.rosters.franchise || [])[0] && [].concat(ro.rosters.franchise)[0].player) || []).map(x => String(x.id));
        const pl = {}; for (let i = 0; i < ids.length; i += 50) { const d = await J(`TYPE=players&PLAYERS=${ids.slice(i, i + 50).join(',')}`); [].concat((d && d.players && d.players.player) || []).forEach(x => { pl[String(x.id)] = x; }); }
        const sm = d => { const o = {}; [].concat((d && ((d.projectedScores && d.projectedScores.playerScore) || (d.playerScores && d.playerScores.playerScore))) || []).forEach(x => { o[String(x.id)] = parseFloat(x.score) || 0; }); return o; };
        const P = sm(pj), Lw = sm(ls);
        const nm = x => { const t = String(x || ''), m = t.split(','); return m.length > 1 ? m[1].trim() + ' ' + m[0].trim() : t; };
        const all = ids.map(id => pl[id]).filter(x => x && /^(QB|RB|WR|TE)$/.test(x.position)).map(x => ({ name: nm(x.name), pos: x.position, pj: P[String(x.id)] || 0, v: P[String(x.id)] || 0, last: Lw[String(x.id)] || 0, slot: 1, night: false, sS: 0, sC: 0, wasBench: false, id: String(x.id) }));
        all.sort((a, b) => b.v - a.v);
        const fr = [].concat((lg && lg.league && lg.league.franchises && lg.league.franchises.franchise) || []).find(x => String(x.id).padStart(4, '0') === of);
        window._gthRealOpp = { wk, t: Date.now(), fid: of, name: fr ? fr.name : 'Your opponent', all: all, opp: all.slice(0, 10), ob: all.slice(10, 14).map(x => ({ name: x.name, v: x.v })), mine: Lw };
        try { lldGthCapRender(); } catch (e) { }
    } catch (e) { console.warn('gth opp load', e); } finally { window._gthOppBusy = false; }
}
// ---- Opponent squad: a "Mine | Theirs" switch on the Squad tab (setting in Theme > Rows) ----
function lldGthOppOn() { return lldGet('lld_gth_opp', '1') === '1'; }
function lldGthOppRender() {
    const on = lldGthOppOn(), L = window._gthLast;
    let bar = document.getElementById('gth-ot'), pan = document.getElementById('gth-opp'), lay = document.getElementById('gth-lay');
    if (!on || !lay || !L) { $('#gth-ot,#gth-opp').remove(); document.body.classList.remove('gth-ov'); return; }
    const view = window._gthOv === 'theirs' ? 'theirs' : 'mine';
    if (!bar) { lay.insertAdjacentHTML('beforebegin', '<div id="gth-ot"></div><div id="gth-opp"></div>'); bar = document.getElementById('gth-ot'); pan = document.getElementById('gth-opp'); }
    bar.innerHTML = `<button type="button" data-v="mine" class="${view === 'mine' ? 'on' : ''}">Mine</button><button type="button" data-v="theirs" class="${view === 'theirs' ? 'on' : ''}">Theirs</button>`;
    document.body.classList.toggle('gth-ov', view === 'theirs');
    if (view !== 'theirs') { pan.innerHTML = ''; return; }
    const cnt = L.caps.concat(L.rs.filter(i => L.fit.slot[i.pid])), ctx = lldGthCtx(cnt, L.bn);
    if (!ctx) { pan.innerHTML = `<div class="gth-oc"><b>Their squad</b><p>${LLD_GTH_NEEDS}</p></div>`; return; }
    const W = Object.assign({ squad: null }, (LLD.gothamWeek || {})), locked = !lldGthOpenNow(W.squad);
    const frz = (lldGthCharList().find(c => c.id === 'mrfreeze') || {}).on, tgv = lldGet(lldGthPkKey('mrfreeze'), '');
    // their best projected lineup (read only); tap a starter to make him a captain and see what changes
    const RO = window._gthRealOpp, M = LLD_GTH_CAP.mult, pool = ((RO && RO.all && RO.all.length) ? RO.all : ctx.opp).slice().sort((a, b) => (b.v - a.v) || ((b.last || 0) - (a.last || 0)));
    const st = pool.slice(0, LLD_GTH_CAP.slots.length), ck = (RO && RO.fid || 'x') + ':' + (RO && RO.wk || 0);
    if (window._gthOppCk !== ck) { window._gthOppCk = ck; window._gthOppCaps = []; }
    const sel = (window._gthOppCaps || []).filter(n => st.some(o => o.name === n)).slice(0, LLD_GTH_CAP.max);
    const caps = st.filter(o => sel.indexOf(o.name) >= 0), rs = st.filter(o => sel.indexOf(o.name) < 0);
    const dp = Math.min(Math.max(0, LLD_GTH_CAP.base - rs.length) * LLD_GTH_CAP.dep, (M - 1) * 50);
    const plain = st.reduce((a, o) => a + o.v, 0), capV = caps.reduce((a, o) => a + o.v * M, 0), rsV = rs.reduce((a, o) => a + o.v * (1 + dp / 100), 0), total = capV + rsV, bonus = total - plain;
    const row = (o, isCap) => `<div class="gth-or gth-rc2${isCap ? ' cap' : ''}${tgv === o.name ? ' hit' : ''}" data-n="${o.name.replace(/"/g, '&quot;')}"><span class="pa pa-${o.pos}">${isCap ? 'C' : o.pos}</span><div class="l"><b>${o.name}</b><small>${o.pos} · last week ${(o.last || 0).toFixed(1)}</small></div>${frz && !locked ? `<button type="button" class="gth-ofz ${tgv === o.name ? 'on' : ''}" data-n="${o.name.replace(/"/g, '&quot;')}">${tgv === o.name ? 'Frozen' : 'Freeze'}</button>` : ''}<div class="pv"><span class="s">${(isCap ? o.v * M : o.v * (1 + dp / 100)).toFixed(1)}</span><small>${isCap ? '\u00D7' + M + ' captain' : o.v.toFixed(1) + ' proj'}</small></div></div>`;
    const empty = st.length && !st.some(o => o.v > 0) ? '<p class="td">Projections for this week are not out yet, so the order is a guess.</p>' : '';
    const rows = `<div class="gth-tot"><div><i>Their best projected lineup</i><small>Tap a starter to make him a captain (up to ${LLD_GTH_CAP.max}). It is only for you to see.</small></div><b>${total.toFixed(1)}</b></div>${empty}<div class="gth-sec"><b>Captains</b><span>${caps.length}/${LLD_GTH_CAP.max}</span><em>${bonus >= 0.05 ? '+' + bonus.toFixed(1) + ' bonus' : ''}</em>${caps.length ? '<button type="button" class="gth-occ">Clear</button>' : ''}</div>${caps.map(o => row(o, true)).join('') || '<div class="gth-emp">No captains picked. Tap a player below.</div>'}<div class="gth-sec"><b>Reserves</b><span>${rs.length}</span><em>${rsV.toFixed(1)}</em></div>${rs.map(o => row(o, false)).join('')}`;
    const chs = locked
        ? [['🧊', 'Mr. Freeze', 'Revealed: started this week'], ['🎯', 'Deadshot', 'Revealed: started this week']].map(c => `<div class="gth-och"><span class="av">${c[0]}</span><div><b>${c[1]}</b><small>${c[2]}</small></div><em class="r">Started</em></div>`).join('')
        : [['🧊', 'Mr. Freeze', 'Leader'], ['🎎', 'Ventriloquist', 'Sidekick'], ['🎯', 'Deadshot', 'Sidekick']].map(c => `<div class="gth-och"><span class="av">${c[0]}</span><div><b>${c[1]}</b><small>${c[2]}</small></div><em>Owned</em></div>`).join('');
    pan.innerHTML = `<div class="gth-oc"><div class="h"><b>${(window._gthRealOpp && window._gthRealOpp.name) || 'Their squad'}</b><small>${locked ? 'Lineup revealed' : 'Roster. Lineup hidden until Thursday'}</small></div>${rows}${frz && !locked ? '<p>Tap Freeze on a player to target him with Mr. Freeze.</p>' : ''}<div class="hd2">${locked ? 'Characters they started' : 'Characters they could use'}</div>${chs}${ctx.real ? '' : '<p class="td">TEST DATA</p>'}</div>`;
}
$(document).on('click', '#gth-ot button', function () { window._gthOv = this.dataset.v; lldGthOppRender(); });
$(document).on('click', '#gth-opp .gth-rc2', function (e) { if ($(e.target).closest('.gth-ofz').length) return; const n = this.dataset.n, a = (window._gthOppCaps || []).slice(), at = a.indexOf(n); if (at >= 0) a.splice(at, 1); else { if (a.length >= LLD_GTH_CAP.max) a.shift(); a.push(n); } window._gthOppCaps = a; lldGthOppRender(); });
$(document).on('click', '#gth-opp .gth-occ', function (e) { e.stopPropagation(); window._gthOppCaps = []; lldGthOppRender(); });
$(document).on('click', '.gth-ofz', function (e) { e.stopPropagation(); lldSet(lldGthPkKey('mrfreeze'), this.dataset.n); lldGthCapRender(); });
$(document).on('click', '.gth-opp-btn', function () { lldSet('lld_gth_opp', this.dataset.v); $('.gth-opp-btn').removeClass('on'); $(this).addClass('on'); lldGthCapRender(); });

// ---- Try a character on your lineup (or sample players) from the Rules tab ----
function lldGthTryOpen(name, key) {
    const cc = lldChSlug(name), L = window._gthLast, M = LLD_GTH_CAP.mult;
    const mk = (n, pos, v, pj, slot, night) => ({ pid: 'try_' + n.replace(/\W/g, ''), name: n, pos, v, pj, slot: slot, night: !!night, played: false, ko: '' });
    let caps, rs, bn, real = false;
    const cl = (i, k) => { const el = document.createElement('div'); el.innerHTML = '<div class="lld-det"></div><div class="proj-popup-trigger"></div>'; return Object.assign({}, i, { row: el }); };
    if (L && (L.caps.length + L.rs.length) >= 3) { real = true; caps = L.caps.map(cl); rs = L.rs.map(cl); bn = L.bn.map(cl); }
    else { caps = [mk('Josh Allen', 'QB', 24.1, 24.1, 2)]; rs = [mk('Bijan Robinson', 'RB', 17, 17, 1), mk('Josh Jacobs', 'RB', 12.4, 12.4, 1), mk('CeeDee Lamb', 'WR', 15.2, 15.2, 2), mk('Puka Nacua', 'WR', 16.8, 16.8, 3, 1), mk('Trey McBride', 'TE', 11.9, 11.9, 1), mk('Amon-Ra St. Brown', 'WR', 14.6, 14.6, 1), mk('Kyren Williams', 'RB', 13.1, 13.1, 2), mk('Sam LaPorta', 'TE', 9.8, 9.8, 4, 1), mk('Garrett Wilson', 'WR', 12.9, 12.9, 0, 1)].map(cl); bn = [mk('Tyler Allgeier', 'RB', 7.4, 7.4, 1), mk('Jaylen Waddle', 'WR', 10.2, 10.2, 2)].map(cl); caps = caps.map(cl); }
    const fit = lldGthFit(caps, rs), dp = Math.min(Math.max(0, LLD_GTH_CAP.base - rs.length) * LLD_GTH_CAP.dep, (M - 1) * 50);
    const sv = { n: window._gthNeed, pk: window._gthPk }; window._gthTry = true; window._gthTryName = name; window._lldGthPv = false; window._lldGthFxOff = false;
    const box = document.createElement('div'); let d = 0;
    try { const ch = (window.LLD_CONFIG || {}).characters || {}; const c0 = ch[key] || {}; window._lldGthFxImg = c0.img || ''; d = lldGthAbil1(box, cc, caps, rs, fit, dp, M, bn) || 0; } catch (e) { console.warn('gth try', e); box.innerHTML = '<div class="gth-ab"><p>This ability cannot be tried yet.</p></div>'; }
    window._gthTry = false; window._gthTryName = ''; window._lldGthFxImg = ''; window._gthNeed = sv.n; window._gthPk = sv.pk;
    const A = lldGthAbd(name) || [], base = caps.reduce((a, i) => a + i.v * M, 0) + rs.filter(i => fit.slot[i.pid]).reduce((a, i) => a + i.v * (1 + dp / 100), 0);
    const row = (i, tag) => { const r = i.row; return `<div class="gth-tr"><span class="pa pa-${i.pos}">${i.pos}</span><div class="l"><b>${i.name}</b><small>${tag}</small></div><span class="s">${(tag === 'Captain' ? i.v * M : i.v).toFixed(1)}</span><div class="fx">${$(r).find('.lld-det').html() || ''}</div></div>`; };
    $('#gth-pk').remove();
    $('body').append(`<div id="gth-pk" class="try"><div class="gth-pks"><div class="h"><b>Try ${name}</b><button type="button" class="x">✕</button></div>
      <div class="ph">${lldChAv(key, name)}<div><b>${name}</b><small>${A[0] ? A[0][0] : ''}</small><p>${A[0] ? A[0][1] : ''}</p></div></div>
      <div class="n">${real ? 'Using your current lineup.' : 'You have no lineup yet, so this uses sample players.'} Opponent numbers are made up.</div>
      <div class="gth-trs"><div><i>Without him</i><b>${base.toFixed(1)}</b></div><div><i>With him</i><b>${(base + d).toFixed(1)}</b></div><div><i>Change</i><b class="${d >= 0 ? 'up' : 'dn'}">${d >= 0 ? '+' : ''}${d.toFixed(1)}</b></div></div>
      <div class="gth-trb">${box.innerHTML}</div>
      <div class="hd2">Your starters</div>${caps.map(i => row(i, 'Captain')).join('')}${rs.map(i => row(i, fit.slot[i.pid] ? 'Reserve' : 'Not counting')).join('')}</div></div>`);
}

function lldGthTryExit() { window._gthTryChar = null; window._gthTry = false; document.body.classList.remove('gth-trying'); $('#gth-trybar').remove(); try { lldGthCapRender(); } catch (e) { } }
function lldGthTryBar() { const T = window._gthTryChar; if (!T) { $('#gth-trybar').remove(); return; } const lay = document.getElementById('gth-lay'); if (!lay) return; if (!document.getElementById('gth-trybar')) lay.insertAdjacentHTML('beforebegin', `<div id="gth-trybar"><span>Testing <b>${T.name}</b> on your lineup. Nothing is saved.</span><button type="button">Exit test</button></div>`); }
$(document).on('click', '#gth-trybar button', lldGthTryExit);
function lldGthTryReal(name, key, role) {
    window._gthTryChar = { id: lldChSlug(name), name, key, role }; window._gthTry = true; document.body.classList.add('gth-trying');
    try { const b = document.querySelector('.tab-btn[onclick*="tab-team"]'); if (b) b.click(); setTimeout(() => { const l = Array.from(document.querySelectorAll('#subtabs-team .sub-tab-btn')).find(x => /lineup/i.test(x.textContent)); if (l) l.click(); }, 150); } catch (e) { }
    [600, 1500].forEach(t => setTimeout(() => { try { lldGthCapRender(); lldGthTryBar(); } catch (e) { } }, t));
    setTimeout(() => { const L = window._gthLast; if (!(L && (L.caps.length + L.rs.length) >= 3)) { lldGthTryExit(); const b = document.querySelector('.tab-btn[onclick*="tab-rules"]'); if (b) b.click(); setTimeout(() => lldGthTryOpen(name, key), 300); } }, 2600);
}
$(document).on('click', '.gth-try', function () { const ch = ((window.LLD_CONFIG || {}).characters || {})[this.dataset.k] || {}; lldGthTryReal(this.dataset.n, this.dataset.k, ch.role); });
$(document).on('click', '.gth-tgb', function (e) { e.stopPropagation(); lldGthPkOpen(this.dataset.cc); });
$(document).on('click', '#gth-pk .x', function () { $('#gth-pk').remove(); });
$(document).on('click', '#gth-pk', function (e) { if (e.target.id === 'gth-pk') $('#gth-pk').remove(); });
$(document).on('click', '#gth-pk .gth-pkr', function () { const cc = $('#gth-pk').data('cc'); lldSet(lldGthPkKey(cc), this.dataset.v); $('#gth-pk').remove(); lldGthCapRender(); });
document.addEventListener('click', function (e) { // no submitting until every pick is made
    const b = e.target.closest && e.target.closest('#lineup-submit-float'); if (!b) return;
    const n = Object.keys(window._gthNeed || {}); if (!n.length || !(window.lldGthOn && window.lldGthOn())) return;
    e.stopPropagation(); e.preventDefault(); lldPlayedToast('Make your character pick first.'); lldGthPkOpen(n[0]);
}, true);
$(document).on('change', '.gth-tg', function () { lldSet('lld_gth_tg_' + String(fid).padStart(4, '0') + '_' + this.dataset.cc, this.value); lldGthCapRender(); });
$(document).on('change', '#gth-copy', function () { lldSet('lld_gth_copy_' + String(fid).padStart(4, '0'), this.value); lldGthCapRender(); });
function lldGthJoker(caps, rs, fit, dp, M, bn) { // runs the ability of every character you are starting
    const box = document.getElementById('gth-abil'); if (!box) return 0;
    const act = lldGthCharList(); let tot = 0; box.innerHTML = ''; window._gthNeed = {};
    act.forEach(c => {
        const slot = document.querySelector('#gth-chars .gth-cr[data-ch="' + c.id + '"] .gth-crd'), d = document.createElement('div'); d.className = 'gth-one' + (c.on ? '' : ' off'); (slot || box).appendChild(d);
        window._lldGthPv = window._lldGthFxOff = !c.on;
        let v = 0; try { v = lldGthAbil1(d, c.id, caps, rs, fit, dp, M, bn) || 0; } catch (e) { console.warn('gth ability', c.id, e); }
        window._lldGthPv = window._lldGthFxOff = false;
        if (c.on) tot += v;
        const bb = document.querySelector('#gth-chars .gth-cr[data-ch="' + c.id + '"] .gth-crb'); if (bb) bb.textContent = c.on ? (v ? '+' + v.toFixed(1) : '0.0') : '';
    });
    try { const n = Object.keys(window._gthNeed || {}); window._gthAuto = window._gthAuto || {}; const k = n.find(x => !window._gthAuto[x + (window._lldServedWeek || '')]); if (k && !document.getElementById('gth-pk')) { window._gthAuto[k + (window._lldServedWeek || '')] = 1; setTimeout(() => lldGthPkOpen(k), 400); } } catch (e) { }
    return tot;
}
function lldGthAbil1(box, cc, caps, rs, fit, dp, M, bn) {
    try { const ch0 = lldGthCharList().find(c => c.id === cc); window._lldGthFxImg = ch0 ? (lldChCfg(ch0.pid, ch0.name).img || '') : ''; } catch (e) { window._lldGthFxImg = ''; } // the character's portrait replaces the emoji on rows his ability affects
    if (cc === 'robin' || cc === 'nightwing' || cc === 'maxiezeus' || cc === 'batman') { // lineup-only abilities (no opponent or history data needed)
        const nm = { robin: 'Robin', nightwing: 'Nightwing', maxiezeus: 'Maxie Zeus', batman: 'Batman' }[cc], ab = lldGthAbd(nm)[0], ic = { robin: '\uD83D\uDC26', nightwing: '\uD83E\uDD85', maxiezeus: '\u26A1', batman: '\uD83E\uDD87' }[cc];
        const cnt3 = caps.concat(rs.filter(i => fit.slot[i.pid])), pts = i => caps.indexOf(i) >= 0 ? i.v * M : i.v * (1 + dp / 100), benchBest = bn.slice().sort((a, b) => b.v - a.v)[0];
        let delta = 0, status = '', desc = ab[1];
        if (cc === 'robin') { const top = cnt3.slice().sort((a, b) => pts(b) - pts(a)).slice(0, 2); desc = 'If your top two scoring players both beat their projections, each gets +10%.'; const done = top.length === 2 && top.every(i => i.played), ok = done && top.every(i => i.pj > 0 && i.v >= i.pj);
            top.forEach(i => lldGthFx(i.row, ic, 'Partners in Crime: top two', ok ? `+${(pts(i) * .1).toFixed(1)} ability` : 'if both beat proj')); if (ok) delta = top.reduce((a, i) => a + pts(i) * .1, 0);
            status = top.length < 2 ? 'Needs two counting players.' : !done ? `Waiting on the games: ${top.map(i => i.name).join(' and ')} both need to beat their projections.` : ok ? `Both beat their projections: <b class="up">+${delta.toFixed(1)}</b>` : 'They did not both beat their projections: no bonus.'; }
        if (cc === 'nightwing') { desc = 'Your best bench player adds 20% of his points to your total.'; if (benchBest) { delta = benchBest.v * .2; lldGthFx(benchBest.row, ic, 'Backup Plan: best bench player', `+${delta.toFixed(1)} ability`); } status = benchBest ? `${benchBest.name} adds <b class="up">+${delta.toFixed(1)}</b>` : 'No bench players.'; }
        if (cc === 'maxiezeus') { desc = 'You get 10% of every point your bench players score.'; bn.forEach(i => { const b = i.v * .1; delta += b; if (b) lldGthFx(i.row, ic, 'Offerings to Olympus', `+${b.toFixed(1)} ability`); }); status = `${bn.length} bench players: <b class="up">+${delta.toFixed(1)}</b>`; }
        if (cc === 'batman') { desc = 'After lock, your lowest-scoring counting player swaps for your best bench player if the bench player scored more.'; const worst = cnt3.slice().sort((a, b) => a.v - b.v)[0]; if (worst && benchBest) { const both = worst.played && benchBest.played; lldGthFx(worst.row, ic, 'Utility Belt: may swap out', both && benchBest.v > worst.v ? `-${worst.v.toFixed(1)} swapped` : 'if bench scores more', both && benchBest.v > worst.v); lldGthFx(benchBest.row, ic, 'Utility Belt: may swap in', both && benchBest.v > worst.v ? `+${benchBest.v.toFixed(1)} swapped` : 'if he scores more'); if (both && benchBest.v > worst.v) delta = benchBest.v - worst.v; status = !both ? `Waiting on the games: ${worst.name} could swap for ${benchBest.name}.` : delta > 0 ? `${benchBest.name} replaces ${worst.name}: <b class="up">+${delta.toFixed(1)}</b>` : 'No swap: the bench player did not score more.'; } else status = 'Needs a counting player and a bench player.'; }
        box.innerHTML = `<div class="gth-ab"><div class="h"><b>${ic} ${ab[0]}</b></div><p>${desc}</p><div class="st">${status}</div></div>`;
        return delta;
    }
    if (cc === 'calendarman') { // Full Calendar: every different kickoff slot your counting players cover adds a % to every counting player
        const ab = lldGthAbd('Calendar Man')[0], K = LLD_GTH_CAL, cnt2 = caps.concat(rs.filter(i => fit.slot[i.pid])), by = K.slots.map((n, k) => cnt2.filter(i => i.slot === k)), nSl = by.filter(a => a.length).length, pct = nSl * K.pct;
        let delta = 0; cnt2.forEach(i => { const c = caps.indexOf(i) >= 0 ? i.v * M : i.v * (1 + dp / 100), b = c * pct / 100; delta += b; if (pct && i.slot >= 0) lldGthFx(i.row, '\uD83D\uDCC5', `${K.slots[i.slot]} \u00B7 ${nSl} of 5 slots`, `+${b.toFixed(1)} ability`); });
        box.innerHTML = `<div class="gth-ab"><div class="h"><b>\uD83D\uDCC5 ${ab[0]}</b></div><p>Each different kickoff slot your counting players cover adds +${K.pct}% to every counting player.</p>${K.slots.map((n, k) => `<div class="gth-sl${by[k].length ? ' hit' : ''}"><b>${n}</b><span>${by[k].length ? by[k].map(i => i.name).join(', ') : 'nobody counting'}</span>${by[k].length ? `<em>+${K.pct}%</em>` : ''}</div>`).join('')}<div class="st">${nSl} of 5 slots = <b>+${pct}%</b> on every counting player: adds <b class="up">+${delta.toFixed(1)}</b></div></div>`;
        return delta;
    }
    if (cc === 'manbat') { // Night Flight: starters whose game kicks off at 7 PM or later (read from the kickoff time on each row)
        const ab = lldGthAbd('Man-Bat')[0], N = LLD_GTH_NIGHT, hit = caps.concat(rs.filter(i => fit.slot[i.pid])).filter(i => i.night);
        let delta = 0; hit.forEach(i => { const c = caps.indexOf(i) >= 0 ? i.v * M : i.v * (1 + dp / 100), b = c * N.pct / 100; delta += b; lldGthFx(i.row, '\uD83C\uDF19', `Night game +${N.pct}%`, `+${b.toFixed(1)} ability`); });
        box.innerHTML = `<div class="gth-ab"><div class="h"><b>\uD83C\uDF19 ${ab[0]}</b></div><p>Each of your counting players whose game kicks off at 7 PM or later gets +${N.pct}%.</p><div class="st">${hit.length ? `${hit.length} night player${hit.length === 1 ? '' : 's'}: <b class="up">+${delta.toFixed(1)}</b> (${hit.map(i => i.name).join(', ')})` : 'No counting players in a night game yet.'}</div></div>`;
        return delta;
    }
    if (cc === 'clayface') return lldGthClayface(box, caps, rs, fit, dp, M, bn);
    if (LLD_GTH_XA[cc]) return lldGthExtra(cc, caps, rs, fit, dp, M, bn, box, window._lldGthPv);
    if (cc !== 'joker' && cc !== 'twoface') { // (Calendar Man and Man-Bat are handled above)
        const ch = lldGthCharList().find(c => c.id === cc), ab = ch ? lldGthAbd(ch.name) : null;
        box.innerHTML = ab ? ab.map(x => `<div class="gth-ab"><div class="h"><b>${x[0]}</b></div><p>${x[1]}</p><div class="st">Scoring for this ability is coming soon.</div></div>`).join('') : '';
        return 0;
    }
    const cnt = caps.concat(rs.filter(i => fit.slot[i.pid]));
    if (cc === 'joker') { // random Wild Card: the same roll all week (seeded by league, team and week), so it never changes on refresh
        const ab = LLD_GTH_ABIL.joker, wk = parseInt(window._lldServedWeek, 10) || 0; let h = 2166136261; const sd = [lid, fid, wk].join('-');
        for (let q = 0; q < sd.length; q++) { h ^= sd.charCodeAt(q); h = Math.imul(h, 16777619) >>> 0; }
        const SO = ['QB', 'RB', 'WR', 'TE', 'FLEX', 'extra'], slotN = cnt.length ? h % cnt.length : 0, pct = LLD_GTH_WILD.min + ((h >>> 8) % (LLD_GTH_WILD.max - LLD_GTH_WILD.min + 1)), order = cnt.slice().sort((a, b) => SO.indexOf(fit.slot[a.pid]) - SO.indexOf(fit.slot[b.pid]) || a.pid.localeCompare(b.pid)), w = order[slotN];
        let delta = 0, status = 'Set your lineup first. The roll happens once your players are in.';
        if (w) { const c = caps.indexOf(w) >= 0 ? w.v * M : w.v * (1 + dp / 100); delta = c * pct / 100; status = `This week's roll: <b>${w.name}</b> gets <b class="up">+${pct}%</b> (<b class="up">+${delta.toFixed(1)}</b>)`; lldGthFx(w.row, '\uD83C\uDCCF', `Wild Card +${pct}%`, `+${delta.toFixed(1)} ability`); }
        box.innerHTML = `<div class="gth-ab"><div class="h"><b>\uD83C\uDCCF ${ab.name}</b></div><p>${ab.desc}</p><div class="st">${status}</div></div>`;
        return delta;
    }
    const ab = LLD_GTH_ABIL.twoface, J = LLD_GTH_JOKER;
    let wid = lldGet(lldGthWildKey(), ''); if (!cnt.some(i => i.pid === wid)) wid = '';
    const opts = `<option value="">Choose your player</option>` + cnt.map(i => `<option value="${i.pid}" ${i.pid === wid ? 'selected' : ''}>${i.name} (${i.pos})</option>`).join('');
    const w = cnt.find(i => i.pid === wid);
    let delta = 0, status = cnt.length ? 'Pick a player below.' : 'Set your lineup first, then pick a player.';
    if (w) {
        const c = caps.indexOf(w) >= 0 ? w.v * M : w.v * (1 + dp / 100), up = c * (J.win - 1), down = c * (J.lose - 1);
        if (w.played) { const hit2 = w.pj > 0 ? w.v >= w.pj : false; lldGthFx(w.row, '\uD83E\uDE99', hit2 ? 'Double: beat his projection' : 'Half: fell short', (hit2 ? '+' + up.toFixed(1) : down.toFixed(1)) + ' ability', !hit2); }
        else lldGthFx(w.row, '\uD83E\uDE99', `Double or Half: beat ${w.pj ? w.pj.toFixed(1) : 'proj'}`, `+${up.toFixed(1)} / ${down.toFixed(1)}`);
        if (w.played) { const hit = w.pj > 0 ? w.v >= w.pj : false; delta = hit ? up : down; status = hit ? `Hit! ${w.name} beat his projection of ${w.pj.toFixed(1)}: <b class="up">+${up.toFixed(1)}</b>` : `Missed. ${w.name} fell short of ${w.pj.toFixed(1)}: <b class="dn">${down.toFixed(1)}</b>`; }
        else status = `Beat ${w.pj ? w.pj.toFixed(1) : 'his projection'}: <b class="up">+${up.toFixed(1)}</b> \u00B7 fall short: <b class="dn">${down.toFixed(1)}</b>`;
    }
    box.innerHTML = `<div class="gth-ab"><div class="h"><b>\uD83E\uDE99 ${ab.name}</b></div><p>${ab.desc}</p><select id="gth-wild">${opts}</select><div class="st">${status}</div></div>`;
    return delta;
}
// Free agents: show the same character icons and bonus a player would earn if you added him to the lineup you have now
// abilities that depend on a player's history with YOUR team (streaks, bench weeks) or on a pick: a free agent has none, so he gets no icon for them
function lldGthTryOpen(name, key) {
    const cc = lldChSlug(name), L = window._gthLast, M = LLD_GTH_CAP.mult;
    const mk = (n, pos, v, pj, slot, night) => ({ pid: 'try_' + n.replace(/\W/g, ''), name: n, pos, v, pj, slot: slot, night: !!night, played: false, ko: '' });
    let caps, rs, bn, real = false;
    const cl = (i, k) => { const el = document.createElement('div'); el.innerHTML = '<div class="lld-det"></div><div class="proj-popup-trigger"></div>'; return Object.assign({}, i, { row: el }); };
    if (L && (L.caps.length + L.rs.length) >= 3) { real = true; caps = L.caps.map(cl); rs = L.rs.map(cl); bn = L.bn.map(cl); }
    else { caps = [mk('Josh Allen', 'QB', 24.1, 24.1, 2)]; rs = [mk('Bijan Robinson', 'RB', 17, 17, 1), mk('Josh Jacobs', 'RB', 12.4, 12.4, 1), mk('CeeDee Lamb', 'WR', 15.2, 15.2, 2), mk('Puka Nacua', 'WR', 16.8, 16.8, 3, 1), mk('Trey McBride', 'TE', 11.9, 11.9, 1), mk('Amon-Ra St. Brown', 'WR', 14.6, 14.6, 1), mk('Kyren Williams', 'RB', 13.1, 13.1, 2), mk('Sam LaPorta', 'TE', 9.8, 9.8, 4, 1), mk('Garrett Wilson', 'WR', 12.9, 12.9, 0, 1)].map(cl); bn = [mk('Tyler Allgeier', 'RB', 7.4, 7.4, 1), mk('Jaylen Waddle', 'WR', 10.2, 10.2, 2)].map(cl); caps = caps.map(cl); }
    const fit = lldGthFit(caps, rs), dp = Math.min(Math.max(0, LLD_GTH_CAP.base - rs.length) * LLD_GTH_CAP.dep, (M - 1) * 50);
    const sv = { n: window._gthNeed, pk: window._gthPk }; window._gthTry = true; window._gthTryName = name; window._lldGthPv = false; window._lldGthFxOff = false;
    const box = document.createElement('div'); let d = 0;
    try { const ch = (window.LLD_CONFIG || {}).characters || {}; const c0 = ch[key] || {}; window._lldGthFxImg = c0.img || ''; d = lldGthAbil1(box, cc, caps, rs, fit, dp, M, bn) || 0; } catch (e) { console.warn('gth try', e); box.innerHTML = '<div class="gth-ab"><p>This ability cannot be tried yet.</p></div>'; }
    window._gthTry = false; window._gthTryName = ''; window._lldGthFxImg = ''; window._gthNeed = sv.n; window._gthPk = sv.pk;
    const A = lldGthAbd(name) || [], base = caps.reduce((a, i) => a + i.v * M, 0) + rs.filter(i => fit.slot[i.pid]).reduce((a, i) => a + i.v * (1 + dp / 100), 0);
    const row = (i, tag) => { const r = i.row; return `<div class="gth-tr"><span class="pa pa-${i.pos}">${i.pos}</span><div class="l"><b>${i.name}</b><small>${tag}</small></div><span class="s">${(tag === 'Captain' ? i.v * M : i.v).toFixed(1)}</span><div class="fx">${$(r).find('.lld-det').html() || ''}</div></div>`; };
    $('#gth-pk').remove();
    $('body').append(`<div id="gth-pk" class="try"><div class="gth-pks"><div class="h"><b>Try ${name}</b><button type="button" class="x">✕</button></div>
      <div class="ph">${lldChAv(key, name)}<div><b>${name}</b><small>${A[0] ? A[0][0] : ''}</small><p>${A[0] ? A[0][1] : ''}</p></div></div>
      <div class="n">${real ? 'Using your current lineup.' : 'You have no lineup yet, so this uses sample players.'} Opponent numbers are made up.</div>
      <div class="gth-trs"><div><i>Without him</i><b>${base.toFixed(1)}</b></div><div><i>With him</i><b>${(base + d).toFixed(1)}</b></div><div><i>Change</i><b class="${d >= 0 ? 'up' : 'dn'}">${d >= 0 ? '+' : ''}${d.toFixed(1)}</b></div></div>
      <div class="gth-trb">${box.innerHTML}</div>
      <div class="hd2">Your starters</div>${caps.map(i => row(i, 'Captain')).join('')}${rs.map(i => row(i, fit.slot[i.pid] ? 'Reserve' : 'Not counting')).join('')}</div></div>`);
}
