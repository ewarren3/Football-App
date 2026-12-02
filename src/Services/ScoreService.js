// const ND_TEAM_ID = "87";
// const SCOREBOARD_URL =
//   "https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard";

// const logoUrl = (teamId) =>
//   `https://a.espncdn.com/i/teamlogos/ncaa/500/${teamId}.png`;

// // Only used by demo mode. Live mode gets names and logos straight from ESPN.
// const OPPONENTS = {
//   "Wisconsin": { id: 275, abbr: "WIS" },
//   "Rice": { id: 242, abbr: "RICE" },
//   "Michigan State": { id: 127, abbr: "MSU" },
//   "Purdue": { id: 2509, abbr: "PUR" },
//   "North Carolina": { id: 153, abbr: "UNC" },
//   "Stanford": { id: 24, abbr: "STAN" },
//   "BYU": { id: 252, abbr: "BYU" },
//   "Navy": { id: 2426, abbr: "NAVY" },
//   "Miami (FL)": { id: 2390, abbr: "MIA" },
//   "Boston College": { id: 103, abbr: "BC" },
//   "SMU": { id: 2567, abbr: "SMU" },
//   "Syracuse": { id: 183, abbr: "SYR" },
// };

// /* ---------- LIVE MODE (ESPN) ---------- */

// // ESPN groups games by Eastern-time day, so format the date that way (YYYYMMDD)
// function espnDateString(date) {
//   return new Intl.DateTimeFormat("en-CA", {
//     timeZone: "America/New_York",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   })
//     .format(date)
//     .replaceAll("-", "");
// }

// function liveStatusText(period, clock) {
//   return period > 4 ? `OT - ${clock}` : `Q${period} - ${clock}`;
// }

// function statusTextFor(status) {
//   const { state, name, shortDetail } = status.type;
//   if (state === "post") return status.period > 4 ? "Final/OT" : "Final";
//   if (state === "in") {
//     if (name === "STATUS_HALFTIME") return "Halftime";
//     return liveStatusText(status.period, status.displayClock);
//   }
//   return shortDetail; // e.g. "11/28 - 10:30 AM EST"
// }

// function toTeam(competitor, timeouts) {
//   const record =
//     competitor.records?.find((r) => r.type === "total") ||
//     competitor.records?.[0];
//   const rank = competitor.curatedRank?.current;

//   return {
//     name: competitor.team.shortDisplayName || competitor.team.displayName,
//     abbreviation: competitor.team.abbreviation,
//     logo: competitor.team.logo,
//     score: Number(competitor.score) || 0,
//     rank: rank && rank <= 25 ? rank : null, // ESPN uses 99 for unranked
//     record: record?.summary || "",
//     timeouts,
//   };
// }

// function normalizeEspnEvent(event) {
//   const comp = event.competitions[0];
//   const ndC = comp.competitors.find((c) => c.team.id === ND_TEAM_ID);
//   const oppC = comp.competitors.find((c) => c.team.id !== ND_TEAM_ID);
//   const sit = comp.situation;

//   const timeoutsFor = (c) =>
//     (c.homeAway === "home" ? sit?.homeTimeouts : sit?.awayTimeouts) ?? 3;

//   let possession = null;
//   if (sit?.possession === ndC.team.id) possession = "nd";
//   else if (sit?.possession === oppC.team.id) possession = "opp";

//   return {
//     state: event.status.type.state, // "pre" | "in" | "post"
//     statusText: statusTextFor(event.status),
//     nd: toTeam(ndC, timeoutsFor(ndC)),
//     opp: toTeam(oppC, timeoutsFor(oppC)),
//     downDistance: sit?.downDistanceText || "",
//     possession,
//   };
// }

// // Returns a normalized score object, or null if ESPN has no Notre Dame game that day
// export async function fetchLiveScore(gameDate) {
//   const url = `${SCOREBOARD_URL}?dates=${espnDateString(gameDate)}&groups=80&limit=400`;
//   const response = await fetch(url);
//   if (!response.ok) {
//     throw new Error(`ESPN request failed (${response.status})`);
//   }

//   const data = await response.json();
//   const event = data.events?.find((e) =>
//     e.competitions?.[0]?.competitors?.some((c) => c.team.id === ND_TEAM_ID)
//   );

//   return event ? normalizeEspnEvent(event) : null;
// }

// /* ---------- DEMO MODE (simulated game) ---------- */

// const DOWNS = ["1st & 10", "2nd & 4", "3rd & 1", "1st & 10", "2nd & 8", "3rd & 3"];

// export function createDemoScore(opponentName) {
//   const opp = OPPONENTS[opponentName];
//   return {
//     state: "pre",
//     statusText: "Kickoff soon",
//     period: 1,
//     clock: "15:00",
//     play: 0,
//     yardLine: 44,
//     possession: null,
//     downDistance: "",
//     nd: {
//       name: "Notre Dame",
//       abbreviation: "ND",
//       logo: logoUrl(87),
//       score: 0,
//       rank: 4,
//       record: "10-1",
//       timeouts: 3,
//     },
//     opp: {
//       name: opponentName,
//       abbreviation: opp?.abbr || opponentName.slice(0, 3).toUpperCase(),
//       logo: opp ? logoUrl(opp.id) : null,
//       score: 0,
//       rank: null,
//       record: "5-6",
//       timeouts: 3,
//     },
//   };
// }

// function subtractMinute(clock) {
//   const [m, s] = clock.split(":").map(Number);
//   const total = Math.max(0, m * 60 + s - 60);
//   return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
// }

// // Recomputes the display text after every demo action
// function refresh(s) {
//   return {
//     ...s,
//     statusText:
//       s.state === "pre"
//         ? "Kickoff soon"
//         : s.state === "post"
//         ? "Final"
//         : liveStatusText(s.period, s.clock),
//     downDistance:
//       s.state === "in"
//         ? `${DOWNS[s.play % DOWNS.length]} at ${s.opp.abbreviation} ${s.yardLine}`
//         : "",
//   };
// }

// const addPoints = (s, team, points) =>
//   refresh({
//     ...s,
//     [team]: { ...s[team], score: s[team].score + points },
//     possession: team === "nd" ? "opp" : "nd", // ball goes to the other team
//   });

// // Each action takes the current demo score and returns the new one
// export const demoActions = {
//   kickoff: (s) =>
//     refresh({ ...s, state: "in", period: 1, clock: "15:00", possession: "nd" }),
//   ndTouchdown: (s) => addPoints(s, "nd", 7),
//   ndFieldGoal: (s) => addPoints(s, "nd", 3),
//   oppTouchdown: (s) => addPoints(s, "opp", 7),
//   oppFieldGoal: (s) => addPoints(s, "opp", 3),
//   nextPlay: (s) =>
//     refresh({ ...s, play: s.play + 1, yardLine: Math.max(3, s.yardLine - 7) }),
//   tickClock: (s) => refresh({ ...s, clock: subtractMinute(s.clock) }),
//   switchPossession: (s) =>
//     refresh({ ...s, possession: s.possession === "nd" ? "opp" : "nd" }),
//   ndTimeout: (s) =>
//     refresh({ ...s, nd: { ...s.nd, timeouts: Math.max(0, s.nd.timeouts - 1) } }),
//   oppTimeout: (s) =>
//     refresh({ ...s, opp: { ...s.opp, timeouts: Math.max(0, s.opp.timeouts - 1) } }),
//   nextQuarter: (s) => {
//     if (s.period >= 4) return s;
//     const period = s.period + 1;
//     const reset = period === 3 ? { timeouts: 3 } : {}; // new half, new timeouts
//     return refresh({
//       ...s,
//       period,
//       clock: "15:00",
//       nd: { ...s.nd, ...reset },
//       opp: { ...s.opp, ...reset },
//     });
//   },
//   finalScore: (s) => refresh({ ...s, state: "post", possession: null }),
//   reset: (s) => createDemoScore(s.opp.name),
// };

const ND_TEAM_ID = "87";
const ESPN_BASE =
  "https://site.api.espn.com/apis/site/v2/sports/football/college-football";
const SCOREBOARD_URL = `${ESPN_BASE}/scoreboard`;
const SUMMARY_URL = `${ESPN_BASE}/summary`;

const logoUrl = (teamId) =>
  `https://a.espncdn.com/i/teamlogos/ncaa/500/${teamId}.png`;

// Only used by demo mode. Live mode gets names and logos straight from ESPN.
const OPPONENTS = {
  "Wisconsin": { id: 275, abbr: "WIS" },
  "Rice": { id: 242, abbr: "RICE" },
  "Michigan State": { id: 127, abbr: "MSU" },
  "Purdue": { id: 2509, abbr: "PUR" },
  "North Carolina": { id: 153, abbr: "UNC" },
  "Stanford": { id: 24, abbr: "STAN" },
  "BYU": { id: 252, abbr: "BYU" },
  "Navy": { id: 2426, abbr: "NAVY" },
  "Miami (FL)": { id: 2390, abbr: "MIA" },
  "Boston College": { id: 103, abbr: "BC" },
  "SMU": { id: 2567, abbr: "SMU" },
  "Syracuse": { id: 183, abbr: "SYR" },
};

/* ---------- WIN PROBABILITY ESTIMATE (demo mode + live fallback) ---------- */

const PREGAME_EDGE = 10; // points Notre Dame is favored by before kickoff (edit freely)
const GAME_STD_DEV = 13.5; // typical spread of a football game's final margin

// Standard normal CDF (Abramowitz-Stegun approximation)
function normalCdf(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp((-x * x) / 2);
  const p =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - p : p;
}

function clockToSeconds(clock) {
  const [m, s] = String(clock).split(":").map(Number);
  return (m || 0) * 60 + (s || 0);
}

// Returns Notre Dame's win chance as a whole number from 0 to 100
export function estimateWinProbability({ state, period, clock, nd, opp }) {
  const margin = nd.score - opp.score;
  if (state === "post") return margin > 0 ? 100 : margin < 0 ? 0 : 50;

  const secondsLeft =
    state === "pre"
      ? 3600
      : period > 4
      ? clockToSeconds(clock)
      : (4 - period) * 900 + clockToSeconds(clock);

  const fractionLeft = Math.max(secondsLeft, 30) / 3600;
  // The pregame edge fades out as the game goes on
  const expectedMargin = margin + PREGAME_EDGE * fractionLeft;
  const probability = normalCdf(
    expectedMargin / (GAME_STD_DEV * Math.sqrt(fractionLeft))
  );
  return Math.round(Math.min(99, Math.max(1, probability * 100)));
}

/* ---------- LIVE MODE (ESPN) ---------- */

// ESPN groups games by Eastern-time day, so format the date that way (YYYYMMDD)
function espnDateString(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replaceAll("-", "");
}

function liveStatusText(period, clock) {
  return period > 4 ? `OT - ${clock}` : `Q${period} - ${clock}`;
}

function statusTextFor(status) {
  const { state, name, shortDetail } = status.type;
  if (state === "post") return status.period > 4 ? "Final/OT" : "Final";
  if (state === "in") {
    if (name === "STATUS_HALFTIME") return "Halftime";
    return liveStatusText(status.period, status.displayClock);
  }
  return shortDetail; // e.g. "11/28 - 10:30 AM EST"
}

function toTeam(competitor, timeouts) {
  const record =
    competitor.records?.find((r) => r.type === "total") ||
    competitor.records?.[0];
  const rank = competitor.curatedRank?.current;

  return {
    name: competitor.team.shortDisplayName || competitor.team.displayName,
    abbreviation: competitor.team.abbreviation,
    logo: competitor.team.logo,
    score: Number(competitor.score) || 0,
    rank: rank && rank <= 25 ? rank : null, // ESPN uses 99 for unranked
    record: record?.summary || "",
    timeouts,
  };
}

function normalizeEspnEvent(event) {
  const comp = event.competitions[0];
  const ndC = comp.competitors.find((c) => c.team.id === ND_TEAM_ID);
  const oppC = comp.competitors.find((c) => c.team.id !== ND_TEAM_ID);
  const sit = comp.situation;

  const timeoutsFor = (c) =>
    (c.homeAway === "home" ? sit?.homeTimeouts : sit?.awayTimeouts) ?? 3;

  let possession = null;
  if (sit?.possession === ndC.team.id) possession = "nd";
  else if (sit?.possession === oppC.team.id) possession = "opp";

  return {
    state: event.status.type.state, // "pre" | "in" | "post"
    statusText: statusTextFor(event.status),
    period: event.status.period,
    clock: event.status.displayClock,
    nd: toTeam(ndC, timeoutsFor(ndC)),
    opp: toTeam(oppC, timeoutsFor(oppC)),
    downDistance: sit?.downDistanceText || "",
    possession,
    winProbability: null,
  };
}

// ESPN's win probability lives in the game summary, as the home team's chance (0-1)
async function fetchWinProbability(eventId, ndIsHome) {
  try {
    const response = await fetch(`${SUMMARY_URL}?event=${eventId}`);
    if (!response.ok) return null;
    const data = await response.json();
    const latest = data.winprobability?.at(-1);
    if (!latest) return null;
    const home = latest.homeWinPercentage;
    return Math.round((ndIsHome ? home : 1 - home) * 100);
  } catch {
    return null;
  }
}

// Returns a normalized score object, or null if ESPN has no Notre Dame game that day
export async function fetchLiveScore(gameDate) {
  const url = `${SCOREBOARD_URL}?dates=${espnDateString(gameDate)}&groups=80&limit=400`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`ESPN request failed (${response.status})`);
  }

  const data = await response.json();
  const event = data.events?.find((e) =>
    e.competitions?.[0]?.competitors?.some((c) => c.team.id === ND_TEAM_ID)
  );
  if (!event) return null;

  const score = normalizeEspnEvent(event);
  if (score.state === "pre") return score; // no win probability until kickoff

  const ndIsHome =
    event.competitions[0].competitors.find((c) => c.team.id === ND_TEAM_ID)
      .homeAway === "home";
  const espnProbability = await fetchWinProbability(event.id, ndIsHome);
  score.winProbability = espnProbability ?? estimateWinProbability(score);
  return score;
}

/* ---------- DEMO MODE (simulated game) ---------- */

const DOWNS = ["1st & 10", "2nd & 4", "3rd & 1", "1st & 10", "2nd & 8", "3rd & 3"];

export function createDemoScore(opponentName) {
  const opp = OPPONENTS[opponentName];
  return refresh({
    state: "pre",
    period: 1,
    clock: "15:00",
    play: 0,
    yardLine: 44,
    possession: null,
    nd: {
      name: "Notre Dame",
      abbreviation: "ND",
      logo: logoUrl(87),
      score: 0,
      rank: 4,
      record: "10-1",
      timeouts: 3,
    },
    opp: {
      name: opponentName,
      abbreviation: opp?.abbr || opponentName.slice(0, 3).toUpperCase(),
      logo: opp ? logoUrl(opp.id) : null,
      score: 0,
      rank: null,
      record: "5-6",
      timeouts: 3,
    },
  });
}

function subtractMinute(clock) {
  const [m, s] = clock.split(":").map(Number);
  const total = Math.max(0, m * 60 + s - 60);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

// Recomputes the display text and win probability after every demo action
function refresh(s) {
  return {
    ...s,
    statusText:
      s.state === "pre"
        ? "Kickoff soon"
        : s.state === "post"
        ? "Final"
        : liveStatusText(s.period, s.clock),
    downDistance:
      s.state === "in"
        ? `${DOWNS[s.play % DOWNS.length]} at ${s.opp.abbreviation} ${s.yardLine}`
        : "",
    winProbability: estimateWinProbability(s),
  };
}

const addPoints = (s, team, points) =>
  refresh({
    ...s,
    [team]: { ...s[team], score: s[team].score + points },
    possession: team === "nd" ? "opp" : "nd", // ball goes to the other team
  });

// Each action takes the current demo score and returns the new one
export const demoActions = {
  kickoff: (s) =>
    refresh({ ...s, state: "in", period: 1, clock: "15:00", possession: "nd" }),
  ndTouchdown: (s) => addPoints(s, "nd", 7),
  ndFieldGoal: (s) => addPoints(s, "nd", 3),
  oppTouchdown: (s) => addPoints(s, "opp", 7),
  oppFieldGoal: (s) => addPoints(s, "opp", 3),
  nextPlay: (s) =>
    refresh({ ...s, play: s.play + 1, yardLine: Math.max(3, s.yardLine - 7) }),
  tickClock: (s) => refresh({ ...s, clock: subtractMinute(s.clock) }),
  switchPossession: (s) =>
    refresh({ ...s, possession: s.possession === "nd" ? "opp" : "nd" }),
  ndTimeout: (s) =>
    refresh({ ...s, nd: { ...s.nd, timeouts: Math.max(0, s.nd.timeouts - 1) } }),
  oppTimeout: (s) =>
    refresh({ ...s, opp: { ...s.opp, timeouts: Math.max(0, s.opp.timeouts - 1) } }),
  nextQuarter: (s) => {
    if (s.period >= 4) return s;
    const period = s.period + 1;
    const reset = period === 3 ? { timeouts: 3 } : {}; // new half, new timeouts
    return refresh({
      ...s,
      period,
      clock: "15:00",
      nd: { ...s.nd, ...reset },
      opp: { ...s.opp, ...reset },
    });
  },
  finalScore: (s) => refresh({ ...s, state: "post", possession: null }),
  reset: (s) => createDemoScore(s.opp.name),
};