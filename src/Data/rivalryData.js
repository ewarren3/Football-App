// src/Data/rivalryData.js
//
// Rivalry and series history for each 2026 opponent. Keys must match the text
// stored in the Game class's "opponent" column exactly.
//
// Series records are ON-FIELD results entering the 2026 season. The NCAA
// vacated Notre Dame's 2012 and 2013 wins (and North Carolina's 2008 win), so
// the NCAA's official totals are slightly different for some opponents.

export const teamLogo = (espnTeamId) =>
  `https://a.espncdn.com/i/teamlogos/ncaa/500/${espnTeamId}.png`;

export const NOTRE_DAME_ESPN_ID = 87;

export const RIVALRY_DATA = {
  Wisconsin: {
    espnTeamId: 275,
    nickname: null,
    hook: "Two Midwest powers, 57 years apart, and a Sunday night at Lambeau Field.",
    overview: [
      "Notre Dame and Wisconsin first played in 1900, and the Badgers won the first three meetings, including a 58–0 rout in 1904. The Irish earned their first win in 1924, 38–3 at Camp Randall Stadium, and lead the overall series today, though the teams have rarely met.",
      "After a 31–7 Notre Dame win in 1964, the series went quiet for 57 years, until a Shamrock Series game at Soldier Field in 2021. The 2026 season opener at Lambeau Field completes a two-game deal announced in 2017, which originally called for Lambeau in 2020 and Soldier Field in 2021.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 9–6–2 (17 meetings)" },
      { label: "First meeting", value: "1900 · Wisconsin 54, ND 0" },
      { label: "Last meeting", value: "2021 · ND 41, Wisconsin 13 (Soldier Field)" },
      { label: "Recent results", value: "ND won the last two (1964, 2021)" },
    ],
    trophy: null,
    moments: [
      {
        year: "1924",
        title: "The Irish break through",
        detail:
          "After losing the first three meetings, Notre Dame earned its first win over Wisconsin, 38–3 at Camp Randall Stadium.",
      },
      {
        year: "1964",
        title: "Ara's debut",
        detail:
          "Ara Parseghian won his first game as Notre Dame's head coach, 31–7, in what turned out to be the last meeting for 57 years.",
      },
      {
        year: "2021",
        title: "Shamrock Series at Soldier Field",
        detail:
          "No. 12 Notre Dame beat No. 18 Wisconsin 41–13 in Chicago. It was Brian Kelly's 106th win at Notre Dame, passing Knute Rockne for the most in school history. Quarterback Jack Coan, who spent his first four seasons at Wisconsin, started for the Irish.",
      },
      {
        year: "2026",
        title: "Opening night at Lambeau",
        detail:
          "The Irish open the season on a Sunday night at Lambeau Field in Green Bay, home of the Packers, in a neutral-site game.",
      },
    ],
    facts: [
      "Pat O'Dea, known as 'The Kangaroo Kicker,' was a two-time captain at Wisconsin (1896–99) and then coached Notre Dame in 1900 and 1901.",
      "Barry Alvarez was a Notre Dame assistant from 1987 to 1989 before becoming Wisconsin's coach and athletic director. According to the Chicago Tribune, he floated the idea of a two-game series to Notre Dame athletic director Jack Swarbrick in 2009.",
      "Notre Dame had never lost at Soldier Field before the 2021 game and left it at 11–0–2.",
    ],
  },

  Rice: {
    espnTeamId: 242,
    nickname: null,
    hook: "A series that skipped 58 years, and Notre Dame has never lost to the Owls.",
    overview: [
      "Notre Dame has played Rice only five times and won every game. The series began in 1915 in Houston, then paused for 58 years before the teams met again in 1973, when the Irish won 28–0 in the only series game ever played at Rice Stadium.",
      "In the first four games Notre Dame outscored the Owls 147–16. The most recent meeting was the 2014 season opener in South Bend, and the 2026 game is the sixth meeting overall.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 5–0" },
      { label: "First meeting", value: "1915 · ND 55, Rice 2 (Houston)" },
      { label: "Last meeting", value: "2014 · ND 48, Rice 17 (South Bend)" },
      { label: "Recent results", value: "ND has won all five" },
    ],
    trophy: null,
    moments: [
      {
        year: "1915",
        title: "The first meeting",
        detail: "Notre Dame won 55–2 in Houston, still the largest margin in the series.",
      },
      {
        year: "1973",
        title: "Back to Houston",
        detail:
          "After a 58-year gap, the Irish won 28–0 at Rice Stadium, the only series game ever played there.",
      },
      {
        year: "1974",
        title: "The closest call",
        detail: "Notre Dame's 10–3 win is the narrowest result in the series.",
      },
      {
        year: "1988",
        title: "On the way to a title",
        detail:
          "The Irish won 54–11 during the season that ended with a national championship.",
      },
      {
        year: "2014",
        title: "Season opener",
        detail: "Notre Dame won 48–17 at Notre Dame Stadium on Aug. 30.",
      },
    ],
    facts: [
      "Rice joined the American Conference in 2023 after leaving Conference USA.",
      "When the 2026 game was announced, Rice coach Scott Abell described Notre Dame as one of college football's blue-blood programs.",
      "Notre Dame has held Rice to 17 points or fewer in every meeting.",
    ],
  },

  "Michigan State": {
    espnTeamId: 127,
    nickname: "The Battle for the Megaphone",
    hook: "The Megaphone Trophy returns, and 2026 is the 60th anniversary of the 'Game of the Century.'",
    overview: [
      "This is one of Notre Dame's oldest series. The teams first met in 1897, and the Irish won 34–6. Since 1949 the winner has taken home the Megaphone Trophy. Michigan State has beaten Notre Dame 29 times, more than any opponent except USC.",
      "The teams played every year from 1969 through 1994. After a 2017 game in East Lansing the series paused for years, and a home-and-home deal brings it back in 2026 (South Bend) and 2027 (East Lansing).",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 49–29–1 (79 meetings)" },
      { label: "First meeting", value: "1897 · ND 34, MSU 6" },
      { label: "Last meeting", value: "2017 · ND 38, MSU 18 (East Lansing)" },
      { label: "Recent results", value: "ND won 2017; MSU won 2016" },
    ],
    trophy: {
      name: "Megaphone Trophy",
      blurb:
        "Introduced in 1949 by the Notre Dame and Michigan State alumni clubs in Detroit, the trophy goes to the winner each time the teams meet. The megaphone is half Notre Dame blue with a gold monogram and half Michigan State green and white, and the scores of the earlier games are listed on it, including those played before 1949.",
    },
    moments: [
      {
        year: "1897",
        title: "The first meeting",
        detail: "Notre Dame won 34–6 on Nov. 25, the start of a series that has lasted well over a century.",
      },
      {
        year: "1966",
        title: "The 'Game of the Century'",
        detail:
          "No. 1 Notre Dame and No. 2 Michigan State played to a 10–10 tie in East Lansing on Nov. 19. The 60th anniversary falls in 2026.",
      },
      {
        year: "2005",
        title: "The missing trophy",
        detail:
          "After Michigan State beat the Irish, the Spartans were upset that Notre Dame did not present them with the Megaphone right after the game. Notre Dame coach Charlie Weis said he did not know the trophy existed.",
      },
      {
        year: "2016",
        title: "A Spartan win in South Bend",
        detail:
          "Michigan State's 36–28 victory was its first over Notre Dame since 2010 and its first at Notre Dame Stadium since 2007.",
      },
      {
        year: "2017",
        title: "The last game before a long break",
        detail: "Notre Dame won 38–18 in East Lansing. The teams did not meet again until 2026.",
      },
    ],
    facts: [
      "Michigan State's 29 wins over Notre Dame are second only to USC's 38.",
      "From 1969 through 1994 the teams met every year, and Notre Dame went 22–3.",
      "Jim Crowley, one of Notre Dame's Four Horsemen, coached Michigan State from 1929 to 1932.",
    ],
  },

  Purdue: {
    espnTeamId: 2509,
    nickname: "The Battle for the Shillelagh",
    hook: "In-state rivals since 1896, playing for the Shillelagh.",
    overview: [
      "Only Navy and USC have played Notre Dame more often than Purdue. The teams first met in 1896, when Purdue won 28–22, and the series was an annual event for decades. Purdue's best stretch came in the 1950s and 1960s, when it won 11 of 16 meetings between 1954 and 1969.",
      "More recently the series has been all Notre Dame. The Irish have won nine straight, and Purdue has not beaten Notre Dame since 2007. A 66–7 win at Ross-Ade Stadium in 2024 was the biggest margin in series history.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 59–26–2 (NCAA count; 2012 & 2013 wins vacated)" },
      { label: "First meeting", value: "1896 · Purdue 28, ND 22" },
      { label: "Last meeting", value: "2025 · ND 56, Purdue 30 (South Bend)" },
      { label: "Recent results", value: "ND has won 9 straight" },
    ],
    trophy: {
      name: "Shillelagh Trophy",
      blurb:
        "Since 1957 the winner of the game has taken home a shillelagh, an Irish walking stick. Results are marked on the trophy with an 'ND' for Irish wins and a 'P' for Purdue wins. Notre Dame won the first Shillelagh game in 1957.",
    },
    moments: [
      {
        year: "1896",
        title: "The first game",
        detail: "Purdue won 28–22 in the opening meeting of the series.",
      },
      {
        year: "1954–69",
        title: "Purdue's golden stretch",
        detail: "The Boilermakers won 11 of the 16 meetings in those years.",
      },
      {
        year: "1965",
        title: "Griese's big day",
        detail:
          "Purdue won 25–21, and quarterback Bob Griese completed 19 of 22 passes, a record against Notre Dame that stood until 1991.",
      },
      {
        year: "1966",
        title: "Seymour's debut",
        detail:
          "In the season opener, wide receiver Jim Seymour caught 13 passes for 276 yards and three touchdowns in a 26–14 Notre Dame win.",
      },
      {
        year: "2003–07",
        title: "The Boilermaker run",
        detail:
          "Purdue won three of five meetings and took the Shillelagh in 2003, 2004 and 2007.",
      },
      {
        year: "2024",
        title: "The biggest blowout",
        detail:
          "Notre Dame won 66–7 at Ross-Ade Stadium, the largest margin in the series. The Irish followed it with a 56–30 win in South Bend in 2025.",
      },
    ],
    facts: [
      "Notre Dame has played Purdue more than any other opponent except Navy and USC.",
      "Notre Dame's longest winning streak in the series is 11 games, from 1986 to 1996.",
      "The schools are about two hours apart, and the series was played every year from 1946 through 2013 before becoming occasional.",
    ],
  },

  "North Carolina": {
    espnTeamId: 153,
    nickname: null,
    hook: "A lopsided record, but the ACC-era games have been shootouts.",
    overview: [
      "Notre Dame and North Carolina first met in 1949 and played in 12 of 14 seasons between 1949 and 1962, and the Irish won every one except 1960. After that the teams met only occasionally until Notre Dame began scheduling ACC opponents in 2014.",
      "North Carolina has only two wins in the series, 1960 and 2008, both at home in Chapel Hill. UNC later vacated the 2008 win, so the NCAA officially counts the series as 21–1 for Notre Dame.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 21–2 (23 meetings)" },
      { label: "First meeting", value: "1949 · ND 42, UNC 6" },
      { label: "Last meeting", value: "2022 · ND 45, UNC 32 (Chapel Hill)" },
      { label: "Recent results", value: "ND has won 5 straight" },
    ],
    trophy: null,
    moments: [
      {
        year: "1949",
        title: "The first meeting",
        detail: "Notre Dame won 42–6 on Nov. 12, starting a run of frequent matchups through 1962.",
      },
      {
        year: "1960",
        title: "UNC's first win",
        detail: "The Tar Heels beat Notre Dame 12–7 in Chapel Hill.",
      },
      {
        year: "2008",
        title: "The vacated upset",
        detail:
          "North Carolina won 29–24, ending a six-game Notre Dame winning streak in the series. The win was later vacated.",
      },
      {
        year: "2014",
        title: "A series-record shootout",
        detail:
          "Notre Dame won 50–43, the highest-scoring game in series history.",
      },
      {
        year: "2020",
        title: "No. 2 at No. 25",
        detail: "No. 2 Notre Dame won 31–17 at No. 25 North Carolina in Chapel Hill.",
      },
      {
        year: "2021–22",
        title: "Back-to-back wins",
        detail:
          "Notre Dame won 44–34 in South Bend in 2021 and 45–32 in Chapel Hill in 2022.",
      },
    ],
    facts: [
      "North Carolina's two wins in the series both came at home. As of 2022, the Tar Heels were 0–13 against Notre Dame in games played away from Chapel Hill.",
      "Notre Dame stays a football independent but plays five ACC opponents every season.",
      "The 2026 game is the 24th meeting. The previous one was in 2022.",
    ],
  },

  Stanford: {
    espnTeamId: 24,
    nickname: "The Battle for the Legends Trophy",
    hook: "A rivalry born in the 1925 Rose Bowl.",
    overview: [
      "The teams first met on Jan. 1, 1925, in the Rose Bowl, where Knute Rockne's Notre Dame team with the Four Horsemen beat Pop Warner's Stanford team led by Ernie Nevers, 27–10, to claim the Irish's first national title. They did not play again until 1942 and met only a few more times before the modern series began in 1988.",
      "The game is now played every year. It alternates between Notre Dame Stadium (even years, early in the season) and Stanford Stadium (odd years, the weekend after Thanksgiving), and the winner takes home the Legends Trophy.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 24–14 (38 meetings; 2012 win vacated)" },
      { label: "First meeting", value: "1925 · ND 27, Stanford 10 (Rose Bowl)" },
      { label: "Last meeting", value: "2025 · ND 49, Stanford 20 (Stanford)" },
      { label: "Recent results", value: "ND has won 3 straight" },
    ],
    trophy: {
      name: "Legends Trophy",
      blurb:
        "A Dublin Irish crystal bowl resting on a California redwood base, first presented in 1989 by the Notre Dame Club of the San Francisco Bay Area. It honors the 1925 Rose Bowl matchup that started the series.",
    },
    moments: [
      {
        year: "1925",
        title: "The Rose Bowl",
        detail:
          "Notre Dame beat Stanford 27–10 in Pasadena and won its first national championship.",
      },
      {
        year: "1988",
        title: "The modern series begins",
        detail: "Notre Dame won 42–14 in South Bend, the first of the annual meetings.",
      },
      {
        year: "2009",
        title: "A shootout and a firing",
        detail:
          "Stanford won 45–38 behind a huge game from running back Toby Gerhart. Notre Dame fired coach Charlie Weis two days later.",
      },
      {
        year: "2012",
        title: "The goal-line stand",
        detail:
          "Notre Dame won 20–13 in overtime after a controversial ruling that Stanford running back Stepfan Taylor was stopped short. The win was later vacated by the NCAA.",
      },
      {
        year: "2015",
        title: "A playoff hope falls short",
        detail:
          "Stanford won 38–36, ending Notre Dame's first real chance at a College Football Playoff berth.",
      },
      {
        year: "2023–25",
        title: "Three straight Irish wins",
        detail:
          "Notre Dame won 56–23, 49–7 and 49–20 after a 16–14 loss to Stanford in 2022.",
      },
    ],
    facts: [
      "Brian Kelly went 5–6 against Stanford during his time at Notre Dame.",
      "Before 2026, Notre Dame's biggest win in the series was 57–7 in 2003.",
      "Stanford's 37–14 win in South Bend in 2010 was its first at Notre Dame since 1992.",
    ],
  },

  BYU: {
    espnTeamId: 252,
    nickname: null,
    hook: "Notre Dame's first trip back to Provo since 2004.",
    overview: [
      "The series began in 1992 and has mostly been played in South Bend. Notre Dame won the first two meetings, then BYU won in 1994 for its first win over the Irish and again in 2004 in Provo. Notre Dame has won the last four meetings, including a 28–20 Shamrock Series win over No. 16 BYU in Las Vegas in 2022.",
      "The 2026 game in Provo is the first half of a home-and-home deal, with BYU visiting Notre Dame Stadium in 2027. Notre Dame has played BYU more than any other current Big 12 team.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 7–2 (9 meetings)" },
      { label: "First meeting", value: "1992 · ND 42, BYU 16 (South Bend)" },
      { label: "Last meeting", value: "2022 · ND 28, BYU 20 (Las Vegas)" },
      { label: "Recent results", value: "ND has won the last four" },
    ],
    trophy: null,
    moments: [
      {
        year: "1992",
        title: "The first meeting",
        detail: "Notre Dame won 42–16 at Notre Dame Stadium on Oct. 24.",
      },
      {
        year: "1993",
        title: "A record crowd in Provo",
        detail:
          "No. 3 Notre Dame beat BYU 45–20 in front of 66,247 fans, the largest crowd for a college sporting event in Utah history.",
      },
      {
        year: "1994",
        title: "BYU's first win",
        detail: "The Cougars beat Notre Dame 21–14 in South Bend.",
      },
      {
        year: "2004",
        title: "The Cougars win in Provo",
        detail: "BYU won 20–17 at LaVell Edwards Stadium.",
      },
      {
        year: "2005",
        title: "Brady Quinn's record day",
        detail:
          "Quinn threw six touchdown passes, a Notre Dame single-game record, and 467 yards in a 49–23 win.",
      },
      {
        year: "2022",
        title: "Shamrock Series in Las Vegas",
        detail:
          "Notre Dame won 28–20 in front of 62,742 fans at Allegiant Stadium, a Nevada record for a college game. It was the Irish's 11th straight Shamrock Series win and the first neutral-site meeting between the teams.",
      },
    ],
    facts: [
      "Before 2026, the series was tied 1–1 in Provo and Notre Dame was 5–1 at home against BYU.",
      "BYU announced it would become a football independent around the time a multi-game series with Notre Dame was announced in 2010, and it joined the Big 12 in 2023.",
      "Both teams were unbeaten and ranked in the top 10 heading into the 2026 game.",
    ],
  },

  Navy: {
    espnTeamId: 2426,
    nickname: "College Football's Longest Intersectional Rivalry",
    hook: "Played every year from 1927 to 2019, and built on a World War II debt of honor.",
    overview: [
      "Navy–Notre Dame is the longest uninterrupted intersectional rivalry in college football, played every season from 1927 to 2019 until the 2020 game was canceled because of COVID-19. The bond goes well beyond football. During World War II, Navy made Notre Dame a training center for V-12 officer candidates, and the payments helped keep the university afloat. Notre Dame treats the annual game as repayment of a debt of honor.",
      "Navy hosts the game in even-numbered years, usually at a large neutral-site stadium, because the stadium in Annapolis is too small. The series has been played in cities including Baltimore, Philadelphia, Cleveland, Jacksonville, San Diego and Dublin, and in 2026 it makes its first stop in New England.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads about 83–13–1 (counts vary slightly by source)" },
      { label: "First meeting", value: "1927 · ND 19, Navy 6 (Baltimore)" },
      { label: "Last meeting", value: "2025 · ND 49, Navy 10 (South Bend)" },
      { label: "Recent results", value: "ND has won 8 straight" },
    ],
    trophy: {
      name: "Rip Miller Trophy",
      blurb:
        "Awarded to the winner since 2011 and named for Edgar 'Rip' Miller, who played at Notre Dame and later coached and worked as an administrator at Navy. Since 2005 both teams also stand at attention for the other's alma mater after the game.",
    },
    moments: [
      {
        year: "1963",
        title: "Staubach's Navy",
        detail:
          "Navy beat Notre Dame 35–14 behind Heisman Trophy winner Roger Staubach. It was Navy's last win in the series for 44 years.",
      },
      {
        year: "1964–2006",
        title: "The 43-game streak",
        detail:
          "Notre Dame won 43 straight against Navy, the longest streak by one team over another in FBS history.",
      },
      {
        year: "2007",
        title: "Navy ends the streak",
        detail:
          "Navy beat Notre Dame 46–44 in triple overtime, snapping the streak. Navy also won in 2009, 2010 and 2016.",
      },
      {
        year: "2023",
        title: "Dublin again",
        detail:
          "Notre Dame won 42–3 at Aviva Stadium. The series has been played three times in Ireland (1996, 2012, 2023), and the Irish won each one.",
      },
      {
        year: "2025",
        title: "A rout in South Bend",
        detail: "Notre Dame won 49–10 on Nov. 8 for its eighth straight win in the series.",
      },
      {
        year: "2026",
        title: "First trip to New England",
        detail:
          "The 99th meeting is the first played in New England and the first time Notre Dame plays at Gillette Stadium, home of the NFL's New England Patriots. Navy is the designated home team.",
      },
    ],
    facts: [
      "In 1969 Notre Dame beat Navy 47–0 and gained 720 yards, still a school record for a single game.",
      "In 1964, Notre Dame's 40–0 win pitted 1963 Heisman winner Roger Staubach against 1964 winner John Huarte.",
      "The last Navy win in the series came in 2016, a 28–27 result in Jacksonville.",
    ],
  },

  "Miami (FL)": {
    espnTeamId: 2390,
    nickname: "Catholics vs. Convicts",
    hook: "The fiercest rivalry of the late '80s, with a playoff grudge added in 2025.",
    overview: [
      "Notre Dame and Miami first played in 1955, but the rivalry took off in the 1980s when both programs were national contenders. The 1988 meeting, nicknamed 'Catholics vs. Convicts' after T-shirts made by Notre Dame students, became one of the most famous games in college football history. Home teams have dominated: Notre Dame has not won in Miami since 1977, and Miami had just one win at Notre Dame Stadium entering 2026, in 1984.",
      "The rivalry heated up again in 2025, when Miami won the opener 27–24 and later got a College Football Playoff spot that Notre Dame fans felt belonged to the Irish.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 18–9–1 (28 meetings)" },
      { label: "First meeting", value: "1955 · ND 14, Miami 0 (Miami)" },
      { label: "Last meeting", value: "2025 · Miami 27, ND 24 (Miami Gardens)" },
      { label: "Recent results", value: "Miami won the last meeting" },
    ],
    trophy: null,
    moments: [
      {
        year: "1955",
        title: "The first meeting",
        detail: "Notre Dame won 14–0 in Miami on Oct. 7.",
      },
      {
        year: "1965",
        title: "The only tie",
        detail: "The teams played to a 0–0 tie in Miami on Nov. 27, the only tie in the series.",
      },
      {
        year: "1985",
        title: "A 51-point blowout",
        detail:
          "Miami won 58–7 in Gerry Faust's final season as Notre Dame's coach, the largest margin in the series. Miami coach Jimmy Johnson was criticized for running up the score.",
      },
      {
        year: "1988",
        title: "Catholics vs. Convicts",
        detail:
          "Notre Dame beat top-ranked Miami 31–30 in South Bend. Notre Dame's Pat Terrell knocked down Miami's late two-point try, ending the Hurricanes' 36-game regular-season win streak.",
      },
      {
        year: "2012",
        title: "Shamrock Series in Chicago",
        detail: "Notre Dame beat Miami 41–3 at Soldier Field. The win was later vacated by the NCAA.",
      },
      {
        year: "2025",
        title: "A new chapter",
        detail:
          "Miami won the season opener 27–24, and the Hurricanes later got into the College Football Playoff over Notre Dame. Irish fans revived the old T-shirt idea with new slogans.",
      },
    ],
    facts: [
      "The original 'Catholics vs. Convicts' shirts were made and sold by Notre Dame students Pat Walsh and Joe Fredrick without the university's permission.",
      "Former Notre Dame coach Lou Holtz has said he never liked the 'Catholics vs. Convicts' slogan.",
      "ESPN's 30 for 30 series made a documentary about the 1988 game, called Catholics vs. Convicts, that aired in December 2016.",
    ],
  },

  "Boston College": {
    espnTeamId: 103,
    nickname: "The Holy War",
    hook: "The only two Catholic schools in FBS football.",
    overview: [
      "Notre Dame and Boston College are the only two Catholic universities that play FBS football, which is where the 'Holy War' nickname comes from. Football is old at both schools, but the series is young. They first met in 1975 at Foxboro Stadium, then played every year from 1992 to 2004 before the schedule became less regular.",
      "Boston College has had some of the series' biggest moments, including a 1993 upset that wrecked Notre Dame's national-title hopes and four straight wins from 2001 to 2004. But the Irish have won 10 straight since 2008.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 18–9 (27 meetings)" },
      { label: "First meeting", value: "1975 · ND 17, BC 3 (Foxborough)" },
      { label: "Last meeting", value: "2025 · ND 25, BC 10 (Chestnut Hill)" },
      { label: "Recent results", value: "ND has won 10 straight" },
    ],
    trophy: {
      name: "Frank Leahy Memorial Bowl & Ireland Trophy",
      blurb:
        "The winner receives the Frank Leahy Memorial Bowl, a cut-crystal bowl presented by the Notre Dame Club of Boston and named for Leahy, who coached both schools. Notre Dame's student government also created the Ireland Trophy in 1994 as a goodwill prize for the winner.",
    },
    moments: [
      {
        year: "1975",
        title: "The first Holy War",
        detail: "Notre Dame won 17–3 at Foxboro Stadium in Massachusetts.",
      },
      {
        year: "1983",
        title: "Liberty Bowl",
        detail:
          "Notre Dame edged Doug Flutie and Boston College 19–18 in Memphis, even though Flutie threw for 287 yards and three touchdowns.",
      },
      {
        year: "1992",
        title: "A 47-point win",
        detail:
          "Notre Dame won 54–7, the largest margin in series history. Crowd scenes for the 1993 film Rudy were shot at halftime of the game.",
      },
      {
        year: "1993",
        title: "The upset of the decade",
        detail:
          "Boston College led 38–17 in the fourth quarter. Notre Dame rallied from 22 points down, but David Gordon's 41-yard field goal as time expired gave BC a 41–39 win over the unbeaten, top-ranked Irish and cost them the No. 1 spot in the polls. It was BC's first win in the series.",
      },
      {
        year: "2008",
        title: "The first shutout",
        detail: "Boston College won 17–0, the first shutout in the series.",
      },
      {
        year: "2015",
        title: "Football at Fenway",
        detail:
          "Notre Dame won 19–16 in a Shamrock Series game at Fenway Park, the first football game there in 47 years.",
      },
    ],
    facts: [
      "BC's wins in 1993 and 1999 both came on Nov. 20.",
      "The 'Holy War on Ice' hockey series between the schools began in 1969, six years before the football series.",
      "In 2002, Boston College's 14–7 win in South Bend was its first over a top-five team since 1993, and Notre Dame wore green jerseys at home for the first time in 17 years.",
    ],
  },

  SMU: {
    espnTeamId: 2567,
    nickname: null,
    hook: "The first meeting in 37 years, and a reunion made possible by SMU joining the ACC.",
    overview: [
      "SMU and Notre Dame have met 13 times, and the Irish lead 10–3. They played eight times between 1949 and 1958, and then not again until the 1984 Aloha Bowl, their first meeting in 26 years. SMU won that game 27–20.",
      "The last meeting was in 1989, when No. 1 Notre Dame beat SMU 59–6 in the Mustangs' first season back after the NCAA's 'Death Penalty.' The 2026 game, the 14th overall, was added to the schedule after SMU joined the ACC and replaced a previously scheduled game with Virginia.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 10–3 (13 meetings)" },
      { label: "Early years", value: "Eight games between 1949 and 1958" },
      { label: "Last meeting", value: "1989 · ND 59, SMU 6 (South Bend)" },
      { label: "Recent results", value: "ND won the last meeting" },
    ],
    trophy: null,
    moments: [
      {
        year: "1949–58",
        title: "Eight games in a decade",
        detail: "The teams met eight times in these years, the busiest stretch in the series.",
      },
      {
        year: "1984",
        title: "Aloha Bowl",
        detail:
          "SMU won 27–20 in Hawaii behind a big day from running back Reggie Dupard. It was SMU's last bowl win before the Death Penalty shut down the program in 1987.",
      },
      {
        year: "1987–88",
        title: "The Death Penalty",
        detail:
          "The NCAA shut down SMU football for the 1987 season, and the program did not play again until 1989.",
      },
      {
        year: "1989",
        title: "Notre Dame 59, SMU 6",
        detail:
          "No. 1 Notre Dame scored 35 points in the second quarter alone against an SMU team playing in its first season back.",
      },
      {
        year: "2026",
        title: "A reunion",
        detail:
          "SMU, now an ACC member, visits Notre Dame Stadium for the first meeting since 1989, replacing a previously scheduled game with Virginia.",
      },
    ],
    facts: [
      "SMU's coach in 1989 was Forrest Gregg, the Hall of Fame offensive lineman who starred for the Green Bay Packers.",
      "Notre Dame went 12–1 in 1989 under Lou Holtz.",
      "SMU's first football game was in 1915, a 43–0 loss to TCU.",
    ],
  },

  Syracuse: {
    espnTeamId: 183,
    nickname: null,
    hook: "From Thanksgiving at Yankee Stadium to a 70–7 rout in 2025.",
    overview: [
      "The teams first met in 1914, and Notre Dame won 20–0. Syracuse has only three wins in the series: 14–7 on Thanksgiving Day 1963 at Yankee Stadium, 38–12 at home in 2003, and 24–23 at Notre Dame Stadium on Senior Day in 2008.",
      "Since that 2008 loss Notre Dame has won every meeting, six straight, including a 70–7 win in 2025, the most lopsided result in the series.",
    ],
    stats: [
      { label: "All-time series", value: "ND leads 9–3 (12 meetings)" },
      { label: "First meeting", value: "1914 · ND 20, Syracuse 0" },
      { label: "Last meeting", value: "2025 · ND 70, Syracuse 7 (South Bend)" },
      { label: "Recent results", value: "ND has won 6 straight" },
    ],
    trophy: null,
    moments: [
      {
        year: "1914",
        title: "The first meeting",
        detail: "Notre Dame won 20–0 under coach Jesse Harper.",
      },
      {
        year: "1963",
        title: "Thanksgiving at Yankee Stadium",
        detail: "Syracuse beat Notre Dame 14–7 in the Bronx, the Orange's first win in the series.",
      },
      {
        year: "2003",
        title: "Orange win at home",
        detail: "Syracuse won 38–12 in Syracuse on Dec. 6.",
      },
      {
        year: "2008",
        title: "Senior Day heartbreak",
        detail:
          "Syracuse won 24–23 in South Bend on Notre Dame's Senior Day, its last win in the series.",
      },
      {
        year: "2018",
        title: "Shamrock Series at Yankee Stadium",
        detail:
          "No. 3 Notre Dame won 36–3 in the Bronx on the way to an unbeaten regular season.",
      },
      {
        year: "2025",
        title: "A 70–7 rout",
        detail:
          "Notre Dame led 21–0 about five minutes into the game, including a 46-yard interception return for a touchdown by Leonard Moore, and cruised to a 70–7 win.",
      },
    ],
    facts: [
      "The 2022 meeting, a 41–24 Notre Dame win, was played at Syracuse's JMA Wireless Dome, the same indoor stadium that hosts the 2026 game.",
      "Notre Dame is 17–6–3 all-time at Yankee Stadium, including the 2018 win over Syracuse.",
      "Notre Dame went 4–0 against Syracuse under Brian Kelly.",
    ],
  },
};

export const getRivalry = (opponentName) => RIVALRY_DATA[opponentName] || null;