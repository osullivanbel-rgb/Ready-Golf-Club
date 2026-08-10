// Global error handler -- shows error on screen instead of blank
window.onerror = function(msg, src, line, col, err) {
  document.body.innerHTML = '<div style="padding:20px;background:#1a3a0a;color:#fff;font-family:monospace;min-height:100vh">' +
    '<div style="color:#FACC15;font-size:18px;font-weight:bold;margin-bottom:16px">⚠️ App Error</div>' +
    '<div style="color:#ef4444;font-size:16px;margin-bottom:8px">' + msg + '</div>' +
    '<div style="color:#c3cfdd;font-size:15px">Line: ' + line + ' Col: ' + col + '</div>' +
    '<div style="color:#c3cfdd;font-size:14px;margin-top:8px;word-break:break-all">' + (src||'') + '</div>' +
    '</div>';
  return false;
};
const EMPEROR_COURSE = {
  id: 'empereur',
  name: "Golf de L'Empereur",
  greenCentres: [
    null,
    {lat:50.639012,lon:4.475838}, // hole 1
    {lat:50.643762,lon:4.475114}, // hole 2
    {lat:50.643414,lon:4.473178}, // hole 3
    {lat:50.640304,lon:4.476009}, // hole 4
    {lat:50.641315,lon:4.471839}, // hole 5
    {lat:50.637470,lon:4.468983}, // hole 6
    {lat:50.634556,lon:4.470358}, // hole 7
    {lat:50.632284,lon:4.471108}, // hole 8
    {lat:50.633012,lon:4.477011}, // hole 9
    {lat:50.630695,lon:4.474574}, // hole 10
    {lat:50.631326,lon:4.472634}, // hole 11
    {lat:50.636956,lon:4.468926}, // hole 12
    {lat:50.639721,lon:4.473805}, // hole 13
    {lat:50.637423,lon:4.471338}, // hole 14
    {lat:50.639034,lon:4.475042}, // hole 15
    {lat:50.634963,lon:4.471927}, // hole 16
    {lat:50.632827,lon:4.471938}, // hole 17
    {lat:50.633181,lon:4.475946}, // hole 18
  ],
  holeImages: [
    null,
    'holes/empereur/hole-1.jpg',
    'holes/empereur/hole-2.jpg',
    'holes/empereur/hole-3.jpg',
    'holes/empereur/hole-4.jpg',
    'holes/empereur/hole-5.jpg',
    'holes/empereur/hole-6.jpg',
    'holes/empereur/hole-7.jpg',
    'holes/empereur/hole-8.jpg',
    'holes/empereur/hole-9.jpg',
    'holes/empereur/hole-10.jpg',
    'holes/empereur/hole-11.jpg',
    'holes/empereur/hole-12.jpg',
    'holes/empereur/hole-13.jpg',
    'holes/empereur/hole-14.jpg',
    'holes/empereur/hole-15.jpg',
    'holes/empereur/hole-16.jpg',
    'holes/empereur/hole-17.jpg',
    'holes/empereur/hole-18.jpg',
  ],
  localRules: `OUT OF BOUNDS: Defined by white stakes and fences · Holes 3 to 7 of la Hutte on l'Empereur and vice-versa · All buildings.

GROUND UNDER REPAIR: Defined by blue stakes or white lines.

OBSTRUCTIONS: Stones in bunker are movable obstructions. Roads and artificial paths are immovable obstructions.

Complete rules available at the secretary.

DISTANCE MARKERS:
White 200m · front green
Yellow 150m · front green
Red 100m · front green
Blue 50m · front green

FLAGS:
Red flag · front green
Yellow flag · middle green
White flag · back green

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 067 771 571
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    {
      colour: 'White', number: '61', totalMetres: 6181, par: 72,
      ratingMen: 72.9, slopeMen: 135,
      ratingLadies: null, slopeLadies: null,
      holes: [
        {h:1,  par:5, m:453, si:11},
        {h:2,  par:4, m:393, si:1},
        {h:3,  par:3, m:169, si:17},
        {h:4,  par:4, m:395, si:3},
        {h:5,  par:4, m:393, si:9},
        {h:6,  par:5, m:499, si:5},
        {h:7,  par:4, m:336, si:13},
        {h:8,  par:3, m:186, si:15},
        {h:9,  par:4, m:364, si:7},
        {h:10, par:4, m:293, si:6},
        {h:11, par:3, m:165, si:16},
        {h:12, par:5, m:476, si:8},
        {h:13, par:4, m:379, si:2},
        {h:14, par:4, m:399, si:4},
        {h:15, par:4, m:343, si:10},
        {h:16, par:5, m:464, si:12},
        {h:17, par:3, m:168, si:14},
        {h:18, par:4, m:306, si:18}
      ]
    },
    {
      colour: 'Yellow', number: '57', totalMetres: 5709, par: 72,
      ratingMen: 70.5, slopeMen: 129,
      ratingLadies: 76.1, slopeLadies: 135,
      holes: [
        {h:1,  par:5, m:413, si:11},
        {h:2,  par:4, m:355, si:1},
        {h:3,  par:3, m:157, si:17},
        {h:4,  par:4, m:363, si:3},
        {h:5,  par:4, m:362, si:9},
        {h:6,  par:5, m:475, si:5},
        {h:7,  par:4, m:325, si:13},
        {h:8,  par:3, m:159, si:15},
        {h:9,  par:4, m:355, si:7},
        {h:10, par:4, m:239, si:6},
        {h:11, par:3, m:152, si:16},
        {h:12, par:5, m:447, si:8},
        {h:13, par:4, m:347, si:2},
        {h:14, par:4, m:367, si:4},
        {h:15, par:4, m:310, si:10},
        {h:16, par:5, m:446, si:12},
        {h:17, par:3, m:141, si:14},
        {h:18, par:4, m:296, si:18}
      ]
    },
    {
      colour: 'Blue', number: '53', totalMetres: 5302, par: 72,
      ratingMen: 68.6, slopeMen: 125,
      ratingLadies: 73.7, slopeLadies: 130,
      holes: [
        {h:1,  par:5, m:399, si:11},
        {h:2,  par:4, m:343, si:1},
        {h:3,  par:3, m:136, si:17},
        {h:4,  par:4, m:354, si:3},
        {h:5,  par:4, m:327, si:9},
        {h:6,  par:5, m:439, si:5},
        {h:7,  par:4, m:294, si:13},
        {h:8,  par:3, m:147, si:15},
        {h:9,  par:4, m:340, si:7},
        {h:10, par:4, m:219, si:6},
        {h:11, par:3, m:117, si:16},
        {h:12, par:5, m:439, si:8},
        {h:13, par:4, m:283, si:2},
        {h:14, par:4, m:335, si:4},
        {h:15, par:4, m:303, si:10},
        {h:16, par:5, m:415, si:12},
        {h:17, par:3, m:135, si:14},
        {h:18, par:4, m:277, si:18}
      ]
    },
    {
      colour: 'Red', number: '50', totalMetres: 4993, par: 72,
      ratingMen: 67.0, slopeMen: 121,
      ratingLadies: 71.8, slopeLadies: 125,
      holes: [
        {h:1,  par:5, m:352, si:11},
        {h:2,  par:4, m:311, si:1},
        {h:3,  par:3, m:126, si:17},
        {h:4,  par:4, m:322, si:3},
        {h:5,  par:4, m:319, si:9},
        {h:6,  par:5, m:366, si:5},
        {h:7,  par:4, m:286, si:13},
        {h:8,  par:3, m:137, si:15},
        {h:9,  par:4, m:335, si:7},
        {h:10, par:4, m:208, si:6},
        {h:11, par:3, m:114, si:16},
        {h:12, par:5, m:430, si:8},
        {h:13, par:4, m:274, si:2},
        {h:14, par:4, m:330, si:4},
        {h:15, par:4, m:296, si:10},
        {h:16, par:5, m:395, si:12},
        {h:17, par:3, m:128, si:14},
        {h:18, par:4, m:264, si:18}
      ]
    }
  ]
};

const _PP_PAR = [4,5,4,3,4,5,4,4,3,4,5,4,3,4,3,4,5,4];
const _PP_SI  = [11,15,9,17,3,13,5,1,7,8,14,6,10,4,18,12,16,2];
const _ppHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_PP_PAR[i], m, si:_PP_SI[i]}));

const PIERPONT_COURSE = {
  id: 'pierpont',
  name: 'Pierpont',
  localRules: `ETIQUETTE
For the pleasure of all, please avoid slow play, replace your divots and repair pitch marks. Rake bunkers and replace rake inside the bunker. Do not go between the green and bunkers with a trolley or buggy.

LOCAL RULES
• Out of bounds: defined by white stakes.
• Frontal penalty area: yellow stakes | Lateral penalty area: red stakes.
• Ground Under Repair: Blue stakes: play allowed. Blue stakes green top: no play, no access.
• Immovable obstructions: shelters on the course, staked trees, roads and gravel paths, sprinkler heads, drainage ruts - free drop (rule R16.1.b).
• Movable obstructions: stones in the bunker.
• FULL LOCAL RULES: SEE NOTICE BOARD.

DISTANCE INFORMATION
• Stakes on the right of the fairway: distance to centre of green.
• Markers on the fairway - distance to front of green:
  Purple = 100m | Yellow = 150m | White = 200m

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 071 880 830
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    { colour:'63', displayColour:'White', number:'63', totalMetres:6326, par:72, ratingMen:74.0, slopeMen:129, ratingLadies:null,  slopeLadies:null,  holes:_ppHoles([285,455,335,161,429,500,413,426,189,382,507,352,150,416,101,321,497,407]) },
    { colour:'58', displayColour:'Yellow', number:'58', totalMetres:5851, par:72, ratingMen:71.2, slopeMen:125, ratingLadies:78.8,  slopeLadies:136,   holes:_ppHoles([277,428,323,152,365,463,386,389,176,364,459,334,141,362,93,313,463,363]) },
    { colour:'53', displayColour:'Blue', number:'53', totalMetres:5356, par:72, ratingMen:68.7, slopeMen:123, ratingLadies:74.8,  slopeLadies:130,   holes:_ppHoles([265,422,286,144,322,403,376,343,145,316,439,323,132,339,87,306,389,319]) },
    { colour:'49', displayColour:'Red', number:'49', totalMetres:4906, par:72, ratingMen:66.3, slopeMen:112, ratingLadies:71.9,  slopeLadies:126,   holes:_ppHoles([246,361,279,126,316,398,335,281,109,309,376,300,119,301,83,273,382,312]) }
  ],
  // Filenames carry a generation suffix (`-v2`). Hole photography is served
  // `immutable` and cached cache-first by the worker, so replacing a map has to
  // change its URL -- overwriting the bytes behind an existing name leaves every
  // phone that already downloaded it showing the old picture forever. Bump the
  // suffix whenever these maps are re-issued.
  holeImages: [
    null,
    'holes/pierpont/hole-1-v2.jpg',  'holes/pierpont/hole-2-v2.jpg',  'holes/pierpont/hole-3-v2.jpg',
    'holes/pierpont/hole-4-v2.jpg',  'holes/pierpont/hole-5-v2.jpg',  'holes/pierpont/hole-6-v2.jpg',
    'holes/pierpont/hole-7-v2.jpg',  'holes/pierpont/hole-8-v2.jpg',  'holes/pierpont/hole-9-v2.jpg',
    'holes/pierpont/hole-10-v2.jpg', 'holes/pierpont/hole-11-v2.jpg', 'holes/pierpont/hole-12-v2.jpg',
    'holes/pierpont/hole-13-v2.jpg', 'holes/pierpont/hole-14-v2.jpg', 'holes/pierpont/hole-15-v2.jpg',
    'holes/pierpont/hole-16-v2.jpg', 'holes/pierpont/hole-17-v2.jpg', 'holes/pierpont/hole-18-v2.jpg',
  ]
};

const _SPIEGELVEN_PAR = [4,4,3,4,4,5,4,3,5,4,4,3,4,5,4,4,3,5];
const _SPIEGELVEN_SI  = [16,6,18,8,4,12,2,10,14,11,17,13,3,15,7,1,9,5];
const _spiegelvenHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_SPIEGELVEN_PAR[i], m, si:_SPIEGELVEN_SI[i]}));

const SPIEGELVEN_COURSE = {
  id: 'spiegelven-golfclub',
  name: 'Spiegelven Golfclub',
  tees: [
    { colour:'61', displayColour:'White', number:'61', totalMetres:6093, par:72, ratingMen:72.0, slopeMen:131, ratingLadies:null, slopeLadies:null, holes:_spiegelvenHoles([294,325,133,325,350,507,378,168,444,380,299,184,391,442,368,423,169,513]) },
    { colour:'58', displayColour:'Yellow', number:'58', totalMetres:5810, par:72, ratingMen:70.9, slopeMen:121, ratingLadies:76.7, slopeLadies:133, holes:_spiegelvenHoles([290,300,123,315,332,498,354,156,430,368,276,177,387,436,364,385,148,471]) },
    { colour:'52', displayColour:'Blue', number:'52', totalMetres:5294, par:72, ratingMen:68.0, slopeMen:116, ratingLadies:73.5, slopeLadies:129, holes:_spiegelvenHoles([275,255,117,299,260,467,338,146,417,313,268,142,348,405,336,351,127,430]) },
    { colour:'49', displayColour:'Red', number:'49', totalMetres:4975, par:72, ratingMen:66.2, slopeMen:113, ratingLadies:71.6, slopeLadies:121, holes:_spiegelvenHoles([264,247,110,284,252,434,314,107,405,309,264,113,344,392,331,290,124,391]) }
  ],
  holeImages: [
    null,
    'holes/spiegelven/hole-1.jpg',  'holes/spiegelven/hole-2.jpg',  'holes/spiegelven/hole-3.jpg',
    'holes/spiegelven/hole-4.jpg',  'holes/spiegelven/hole-5.jpg',  'holes/spiegelven/hole-6.jpg',
    'holes/spiegelven/hole-7.jpg',  'holes/spiegelven/hole-8.jpg',  'holes/spiegelven/hole-9.jpg',
    'holes/spiegelven/hole-10.jpg', 'holes/spiegelven/hole-11.jpg', 'holes/spiegelven/hole-12.jpg',
    'holes/spiegelven/hole-13.jpg', 'holes/spiegelven/hole-14.jpg', 'holes/spiegelven/hole-15.jpg',
    'holes/spiegelven/hole-16.jpg', 'holes/spiegelven/hole-17.jpg', 'holes/spiegelven/hole-18.jpg',
  ]
};

const _EN_PAR = [4,5,3,4,4,5,4,3,4,4,4,3,4,4,5,3,4,5];
const _EN_SI  = [6,2,18,10,12,8,16,14,4,13,11,15,1,3,5,17,9,7];
const _enHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_EN_PAR[i], m, si:_EN_SI[i]}));

const ENGHIEN_COURSE = {
  id: 'enghien-arenberg',
  name: 'Enghien Golf -- Arenberg',
  localRules: `ETIQUETTE
For the pleasure of all, golfers are to show consideration to others and avoid slow play. Please keep up with the group in front of you and if you are delayed, allow the following group to pass. Play 'Ready Golf'.

Replace divots and repair pitch-marks. Rake bunkers and place back the rake completely inside the bunker, near the edge. No trolley/car on tees, greens and fringe or between greens and bunkers. Players are responsible for knowing and applying the rules of golf.

LOCAL RULES
• Out of bounds (rule 18):
  - Enclosures along the course (walls and fences)
  - Parts of the course marked by white stakes.
• Immovable obstructions (rule 16.1a): gravel paths, fixed sprinkler heads, drains, toilet (hole 9), storm shelters.
• Robotic mowers are considered an outside influence (rule 9.6).
• Hole 18 - If there is any doubt that a ball is lost or lies in the water hazard, a provisional ball must be played (rule 18.3).
• TEMPORARY LOCAL RULES: see Notice Board.

DISTANCE INDICATORS
Hole lengths: metres from fixed tee markers to centre green.
Dark wooden posts: 150m to centre green.
Fairway markers to start of green:
Blue 100m · Yellow 150m · White 200m

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 02 397 03 10
• EMERGENCY - CALL DIRECTLY 112
• An AED is located outside at the Clubhouse entrance.`,
  tees: [
    { colour:'64', displayColour:'White', number:'64', totalMetres:6393, par:72, ratingMen:74.7, slopeMen:134, ratingLadies:null,  slopeLadies:null,  holes:_enHoles([352,537,161,369,307,521,348,187,427,374,324,201,438,394,509,152,366,426]) },
    { colour:'59', displayColour:'Yellow', number:'59', totalMetres:5881, par:72, ratingMen:71.7, slopeMen:132, ratingLadies:78.8,  slopeLadies:136,   holes:_enHoles([335,511,140,333,273,442,318,171,407,355,307,180,398,365,472,138,337,399]) },
    { colour:'53', displayColour:'Blue', number:'53', totalMetres:5297, par:72, ratingMen:68.8, slopeMen:126, ratingLadies:74.8,  slopeLadies:130,   holes:_enHoles([312,432,121,291,240,412,274,157,337,316,303,170,375,330,435,138,297,357]) },
    { colour:'49', displayColour:'Red', number:'49', totalMetres:4861, par:72, ratingMen:66.6, slopeMen:116, ratingLadies:71.9,  slopeLadies:126,   holes:_enHoles([257,425,105,272,226,383,252,135,310,295,285,155,337,308,396,105,283,332]) }
  ]
};

// Royal Limburg Golf Club (KLGC), Houthalen
// Per-hole distances from official Excel scorecard (limburg_golf_scorecard.xlsx)
// Tee labels: 61, 57, 53, 50
// Men CR/Slope from Heren-2019.jpg | Ladies CR/Slope from Dames-2019.jpg
const _KLGC_PAR = [4,4,3,4,5,3,5,4,4,4,3,4,5,4,3,4,4,5];
const _KLGC_SI  = [3,11,17,7,5,15,9,13,1,16,10,2,12,4,18,6,8,14];
const _klgcHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_KLGC_PAR[i], m, si:_KLGC_SI[i]}));

const KLGC_COURSE = {
  id: 'royal-limburg-golf',
  name: 'Royal Limburg Golf Club',
  greenCentres: [
    null,
    {lat:50.855550,lon:5.649064}, // hole 1
    {lat:50.856951,lon:5.648563}, // hole 2
    {lat:50.857554,lon:5.646797}, // hole 3
    {lat:50.857143,lon:5.643978}, // hole 4
    {lat:50.858277,lon:5.645067}, // hole 5
    {lat:50.857630,lon:5.647934}, // hole 6
    {lat:50.856890,lon:5.649584}, // hole 7
    {lat:50.855158,lon:5.650419}, // hole 8
    {lat:50.856944,lon:5.645729}, // hole 9
    {lat:50.854830,lon:5.640763}, // hole 10
    {lat:50.849772,lon:5.640188}, // hole 11
    {lat:50.848133,lon:5.639971}, // hole 12
    {lat:50.848257,lon:5.646541}, // hole 13
    {lat:50.848109,lon:5.651758}, // hole 14
    {lat:50.849203,lon:5.645615}, // hole 15
    {lat:50.849501,lon:5.649321}, // hole 16
    {lat:50.851174,lon:5.642478}, // hole 17
    {lat:50.855010,lon:5.643308}, // hole 18
  ],
  localRules: `LOCAL RULES

1. EMBEDDED BALL THROUGH THE GREEN

2. ABNORMAL GROUND CONDITIONS
  2.1 Defined by white lines: optional relief
  2.2 Defined by blue stakes: compulsory relief
  2.3 Wintergreens: compulsory relief

3. OBSTRUCTIONS
  3.1 Stones are movable obstructions
  3.2 All paths are integral part of the course

DISTANCE MARKERS
• On sprinkler head: to front of green
• White posts: 150m to middle of green
• White posts with red top: 100m to middle of green

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 089 383 543
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    {
      colour: '61', displayColour: 'White', number: '61', totalMetres: 6072, par: 72,
      ratingMen: 72.1, slopeMen: 128,
      ratingLadies: null, slopeLadies: null,
      holes: _klgcHoles([370,344,132,314,480,186,503,302,414,277,193,402,476,366,162,350,324,477])
    },
    {
      colour: '57', displayColour: 'Yellow', number: '57', totalMetres: 5712, par: 72,
      ratingMen: 70.5, slopeMen: 122,
      ratingLadies: 75.9, slopeLadies: 136,
      holes: _klgcHoles([357,334,118,303,447,153,466,287,366,271,184,380,448,344,146,339,308,461])
    },
    {
      colour: '53', displayColour: 'Blue', number: '53', totalMetres: 5321, par: 72,
      ratingMen: 68.9, slopeMen: 117,
      ratingLadies: 73.7, slopeLadies: 131,
      holes: _klgcHoles([315,322,108,289,424,148,437,278,326,255,162,353,435,322,136,310,285,416])
    },
    {
      colour: '50', displayColour: 'Red', number: '50', totalMetres: 5029, par: 72,
      ratingMen: 67.7, slopeMen: 115,
      ratingLadies: 72.2, slopeLadies: 127,
      holes: _klgcHoles([310,285,101,278,412,127,431,242,320,243,133,331,390,314,128,294,278,412])
    }
  ],
  holeImages: [
    null,
    'holes/limburg/hole-1.jpg',  'holes/limburg/hole-2.jpg',  'holes/limburg/hole-3.jpg',
    'holes/limburg/hole-4.jpg',  'holes/limburg/hole-5.jpg',  'holes/limburg/hole-6.jpg',
    'holes/limburg/hole-7.jpg',  'holes/limburg/hole-8.jpg',  'holes/limburg/hole-9.jpg',
    'holes/limburg/hole-10.jpg', 'holes/limburg/hole-11.jpg', 'holes/limburg/hole-12.jpg',
    'holes/limburg/hole-13.jpg', 'holes/limburg/hole-14.jpg', 'holes/limburg/hole-15.jpg',
    'holes/limburg/hole-16.jpg', 'holes/limburg/hole-17.jpg', 'holes/limburg/hole-18.jpg',
  ]
};

// Golf du Bercuit -- 2026 official scorecard, WHS tables 2019
const _BERC_PAR = [4,5,4,5,3,4,4,3,5,4,3,5,4,3,4,4,5,3];
const _BERC_SI  = [7,13,11,17,15,1,3,9,5,6,14,10,12,16,4,2,8,18];
const _bercHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_BERC_PAR[i], m, si:_BERC_SI[i]}));

const BERCUIT_COURSE = {
  id: 'golf-bercuit',
  name: 'Golf du Bercuit',
  localRules: `LOCAL RULES

OUT OF BOUNDS (Rule 18.2)
Defined by white stakes (and/or fences).
A ball lying on or beyond the roads adjacent to holes 3, 4, 9, 10, 11, 13, 15, 16, and 18, or in the driving range, is out of bounds.

PENALTY AREA (Rule 17)
Dropping procedure when a ball lies in the yellow or red penalty area on hole 5:
• Replay from the teeing area.
• Play from the dropping zone located to the left of the green.
The red penalty areas to the right of hole 6, hole 17, and hole 18 extend infinitely. There is no out-of-bounds area to the right of hole 6 regarding the red penalty area.
When playing hole 17, the penalty area beyond the green (between the teeing area and the fairway of hole 18) is treated as a red penalty area.

ABNORMAL COURSE CONDITIONS / GROUND UNDER REPAIR (Rule 16)
Any area enclosed by white lines.
Any area enclosed by blue lines or blue stakes: play prohibited.

IMMOVABLE OBSTRUCTIONS NEAR GREENS / SPRINKLER HEADS (Rule 16.1b)
In the general area, the player may take relief if an immovable obstruction lies on the line of play, within two club-lengths of the green, and within two club-lengths of the ball.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 010 841 501
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    {
      colour: 'White', number: '59', totalMetres: 5974, par: 72,
      ratingMen: 72.4, slopeMen: 134,
      ratingLadies: null, slopeLadies: null,
      holes: _bercHoles([327,465,361,438,132,358,378,200,531,343,159,450,300,151,376,369,460,176])
    },
    {
      colour: 'Yellow', number: '56', totalMetres: 5605, par: 72,
      ratingMen: 70.7, slopeMen: 129,
      ratingLadies: 75.7, slopeLadies: 136,
      holes: _bercHoles([297,440,346,408,113,330,359,187,500,329,146,430,269,145,353,339,448,166])
    },
    {
      colour: 'Blue', number: '52', totalMetres: 5214, par: 72,
      ratingMen: 69.1, slopeMen: 128,
      ratingLadies: 74.4, slopeLadies: 130,
      holes: _bercHoles([282,410,331,380,113,298,302,165,473,314,143,402,249,143,331,308,424,146])
    },
    {
      colour: 'Red', number: '49', totalMetres: 4974, par: 72,
      ratingMen: 67.7, slopeMen: 126,
      ratingLadies: 73.1, slopeLadies: 124,
      holes: _bercHoles([275,401,315,364,83,283,289,151,458,303,130,380,237,137,316,297,412,143])
    }
  ],
  holeImages: [
    null,
    'holes/bercuit/hole-1.jpg',  'holes/bercuit/hole-2.jpg',  'holes/bercuit/hole-3.jpg',
    'holes/bercuit/hole-4.jpg',  'holes/bercuit/hole-5.jpg',  'holes/bercuit/hole-6.jpg',
    'holes/bercuit/hole-7.jpg',  'holes/bercuit/hole-8.jpg',  'holes/bercuit/hole-9.jpg',
    'holes/bercuit/hole-10.jpg', 'holes/bercuit/hole-11.jpg', 'holes/bercuit/hole-12.jpg',
    'holes/bercuit/hole-13.jpg', 'holes/bercuit/hole-14.jpg', 'holes/bercuit/hole-15.jpg',
    'holes/bercuit/hole-16.jpg', 'holes/bercuit/hole-17.jpg', 'holes/bercuit/hole-18.jpg',
  ]
};

// National Golf Brussels -- official data from thenationalgolf.be WHS tables (2023)
const _NGB_PAR = [5,3,4,4,3,4,4,5,4,4,5,4,3,4,4,3,4,5];
const _NGB_SI  = [9,15,13,1,17,5,11,7,3,18,4,10,8,14,12,16,2,6];
const _ngbHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_NGB_PAR[i], m, si:_NGB_SI[i]}));

const NGB_COURSE = {
  id: 'national-golf-brussels',
  name: 'The National Golf Brussels',
  greenCentres: [
    null,
    {lat:50.842692,lon:4.519670}, // hole 1
    {lat:50.842416,lon:4.520964}, // hole 2
    {lat:50.839864,lon:4.524583}, // hole 3
    {lat:50.843127,lon:4.523082}, // hole 4
    {lat:50.843931,lon:4.524782}, // hole 5
    {lat:50.843519,lon:4.521077}, // hole 6
    {lat:50.845161,lon:4.525059}, // hole 7
    {lat:50.843451,lon:4.518145}, // hole 8
    {lat:50.842212,lon:4.514059}, // hole 9
    {lat:50.843557,lon:4.517330}, // hole 10
    {lat:50.846013,lon:4.524286}, // hole 11
    {lat:50.846300,lon:4.529412}, // hole 12
    {lat:50.844932,lon:4.527332}, // hole 13
    {lat:50.842610,lon:4.525200}, // hole 14
    {lat:50.839996,lon:4.526734}, // hole 15
    {lat:50.839260,lon:4.524936}, // hole 16
    {lat:50.841932,lon:4.521860}, // hole 17
    {lat:50.841155,lon:4.514195}, // hole 18
  ],
  localRules: `LOCAL RULES
• PREFERRED LIES ON CLOSELY-MOWN AREAS THROUGH THE GREEN!
• A ball resting in the washouts may be dropped without penalty!
• It is STRICTLY FORBIDDEN to retrieve golfballs out of the ponds!!!
• If young trees, identified by grey tape and its support, interfere your swing or stance, the player must take relief without penalty (Rule 24-2b).
• The O.B. limits of the course are determined by white stakes.
• The Water Hazards are determined by Yellow & Red Disc on the ground.
• The paths are Immovable Obstructions and relief may be taken without penalty (Rule 24-2b).
• The path running at the back of the 18th green is O.B. (OUT OF BOUNDS)!

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 02 767 39 69
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    {
      // Tee 63 -- men only (no ladies CR/SR on WHS table)
      colour: '63', displayColour: 'White', number: '63', totalMetres: 6285, par: 72,
      ratingMen: 74.6, slopeMen: 133,
      ratingLadies: null, slopeLadies: null,
      holes: _ngbHoles([465,150,367,416,134,392,388,467,367,348,498,371,194,329,328,165,398,508])
    },
    {
      colour: '59', displayColour: 'Yellow', number: '59', totalMetres: 5921, par: 72,
      ratingMen: 72.6, slopeMen: 131,
      ratingLadies: 79.0, slopeLadies: 142,
      holes: _ngbHoles([458,129,356,380,131,369,376,454,350,338,460,338,170,316,317,146,376,457])
    },
    {
      colour: '56', displayColour: 'Blue', number: '56', totalMetres: 5592, par: 72,
      ratingMen: 70.6, slopeMen: 131,
      ratingLadies: 77.0, slopeLadies: 137,
      holes: _ngbHoles([416,123,348,348,111,344,357,447,338,313,449,326,164,292,301,134,342,439])
    },
    {
      colour: '50', displayColour: 'Red', number: '50', totalMetres: 5048, par: 72,
      ratingMen: 67.7, slopeMen: 121,
      ratingLadies: 73.2, slopeLadies: 130,
      holes: _ngbHoles([388,114,306,314,96,321,325,416,306,289,383,278,151,262,268,126,318,387])
    }
  ],
  // Index 0 is unused so a hole number indexes straight into this array.
  holeImages: [
    null,
    'holes/national/hole-1.jpg',  'holes/national/hole-2.jpg',  'holes/national/hole-3.jpg',
    'holes/national/hole-4.jpg',  'holes/national/hole-5.jpg',  'holes/national/hole-6.jpg',
    'holes/national/hole-7.jpg',  'holes/national/hole-8.jpg',  'holes/national/hole-9.jpg',
    'holes/national/hole-10.jpg', 'holes/national/hole-11.jpg', 'holes/national/hole-12.jpg',
    'holes/national/hole-13.jpg', 'holes/national/hole-14.jpg', 'holes/national/hole-15.jpg',
    'holes/national/hole-16.jpg', 'holes/national/hole-17.jpg', 'holes/national/hole-18.jpg',
  ]
};

const _STEENHOVEN_PAR = [5,4,5,4,4,4,3,4,4,3,5,4,5,4,4,3,4,3];
const _STEENHOVEN_SI = [5,17,1,11,13,7,15,9,3,18,2,10,14,12,6,8,4,16];
const _steenhovenHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_STEENHOVEN_PAR[i], m, si:_STEENHOVEN_SI[i]}));

const STEENHOVEN_COURSE = {
  id: 'steenhoven-country-club',
  name: 'Steenhoven Country Club',
  localRules: `LOCAL RULES

FLAG POSITIONS
• Yellow — Back of Green
• Blue — Middle of Green
• Red — Front of Green

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 014 37 36 61
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    {
      colour: '58', displayColour: 'White', number: '58', totalMetres: 5853, par: 72,
      ratingMen: 71.3, slopeMen: 129,
      ratingLadies: null, slopeLadies: null,
      holes: _steenhovenHoles([546,292,514,351,351,296,210,394,291,163,461,282,476,348,328,167,253,130])
    },
    {
      colour: '55', displayColour: 'Yellow', number: '55', totalMetres: 5520, par: 72,
      ratingMen: 70.1, slopeMen: 126,
      ratingLadies: 75.9, slopeLadies: 130,
      holes: _steenhovenHoles([514,276,484,339,330,286,195,353,274,151,443,275,440,334,312,155,242,117])
    },
    {
      colour: '51', displayColour: 'Blue', number: '51', totalMetres: 5120, par: 72,
      ratingMen: 67.9, slopeMen: 121,
      ratingLadies: 73.5, slopeLadies: 125,
      holes: _steenhovenHoles([481,272,458,308,314,277,133,327,240,137,423,262,397,321,294,141,232,103])
    },
    {
      colour: '48', displayColour: 'Red', number: '48', totalMetres: 4807, par: 72,
      ratingMen: 66.3, slopeMen: 118,
      ratingLadies: 71.6, slopeLadies: 119,
      holes: _steenhovenHoles([437,264,411,291,297,264,125,301,229,122,404,261,393,305,277,127,222,77])
    }
  ],
  holeImages: [
    null,
    'holes/steenhoven/hole-1.jpg',  'holes/steenhoven/hole-2.jpg',  'holes/steenhoven/hole-3.jpg',
    'holes/steenhoven/hole-4.jpg',  'holes/steenhoven/hole-5.jpg',  'holes/steenhoven/hole-6.jpg',
    'holes/steenhoven/hole-7.jpg',  'holes/steenhoven/hole-8.jpg',  'holes/steenhoven/hole-9.jpg',
    'holes/steenhoven/hole-10.jpg', 'holes/steenhoven/hole-11.jpg', 'holes/steenhoven/hole-12.jpg',
    'holes/steenhoven/hole-13.jpg', 'holes/steenhoven/hole-14.jpg', 'holes/steenhoven/hole-15.jpg',
    'holes/steenhoven/hole-16.jpg', 'holes/steenhoven/hole-17.jpg', 'holes/steenhoven/hole-18.jpg',
  ]
};

const CLUBS = [
  'Driver','3-Wood','5-Wood','3-Hybrid','4-Iron','5-Iron','6-Iron','7-Iron','8-Iron','9-Iron','PW','GW','SW','LW'
];

// --------------------------------------------------
//  STATE
// --------------------------------------------------
let courses = [];
let activeCourse = null;
let currentHole = 0; // 0-indexed
let scores = {};     // { courseId: { roundDate: [s1..s18] } }
let currentRoundDate = new Date().toISOString().slice(0,10);
let bag = {};
let chatHistory = [];
let player = { name: '', handicap: null, gender: 'male' };
let courseSearchQuery = '';
// Playing partners for the current round (up to 3 others)
// [{ name, handicap, gender }]
let roundPartners = []; // gender: 'male' | 'female'
let playerDirectory = [];
let playerDirectoryLoaded = false;
let partnerModalDrafts = [];

// --------------------------------------------------

// Supabase credentials
let supabaseUrl = 'https://zfjbmcqneovzziaoawtb.supabase.co';
let supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpmamJtY3FuZW92enppYW9hd3RiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMzNDUzMjksImV4cCI6MjA5ODkyMTMyOX0.kRNUI9Mc87JZXANOnIx8rXlnCuO1NRNm1__a77U5zj8';
let activeRoundCode = '';   // the shared round code for this round
let isMarker = false;       // true if this player joined (not started) the round
let myMarkees = [];         // the players I am marking (I record their official cards), up to 3
let roundPlayerOrder = [];  // host-defined roster order used to populate manual choices
let syncedRosterMeta = [];  // [{name, noPhone, deviceId}] in shared server order -- drives auto marker selection
let manualMarkerAssignments = {};
// Score differences the pair have talked through and settled. See the SETTLED
// DIFFERENCES block down in the cross-check section for the shape and lifetime.
let verifyAgreements = {};
// Holes this phone corrected as the marker during verification, and holes this
// phone pulled in automatically from a marker's correction. See the CLUBHOUSE
// SCORE CROSS-CHECK section.
let verifyCorrections = {};
let verifyAutoApplied = {};
let deviceId = localStorage.getItem('ec_device_id') || (() => {
  const id = 'dev_' + Math.random().toString(36).substr(2, 9);
  localStorage.setItem('ec_device_id', id);
  return id;
})();
let syncRefreshInFlight = false;
let lastSyncError = '';
let lastPlayersSnapshot = '';
let roundPollTimer = null;  // interval that keeps the host's roster live as invites join
let pendingScoreSync = (() => {
  try { return JSON.parse(localStorage.getItem('ec_pending_score_sync') || '[]'); }
  catch(e) { return []; }
})();

function savePendingScoreSync() {
  // Wrapped because this runs on every score entered. A phone that has filled its
  // storage must not turn a hole being written down into an exception part-way
  // through the round.
  try { localStorage.setItem('ec_pending_score_sync', JSON.stringify(pendingScoreSync)); }
  catch(e) {}
}

function queueScoreSync(entry) {
  const key = [entry.code, entry.playerName, entry.recordedBy, entry.holeNumber].join('|');
  pendingScoreSync = pendingScoreSync.filter(item => item.key !== key);
  pendingScoreSync.push({ key, ...entry });
  savePendingScoreSync();
  // Anything in the queue is something the clubhouse has not got yet, so the
  // retry watch runs from the moment there is a backlog.
  startScoreFlushWatch();
  updateSyncIndicator();
  return key;
}

function dropPendingScore(key) {
  pendingScoreSync = pendingScoreSync.filter(entry => entry.key !== key);
  savePendingScoreSync();
  updateSyncIndicator();
}

function clearPendingScoresForRound(code) {
  pendingScoreSync = pendingScoreSync.filter(entry => entry.code !== code);
  savePendingScoreSync();
  if (!pendingScoreSync.length) stopScoreFlushWatch();
}

// --------------------------------------------------
//  SCORES ENTERED WITH NO SIGNAL
//
//  Every score is written to the phone first and the card is never blocked on the
//  network -- but the backup copy has to reach the clubhouse by itself, because
//  nobody is going to nurse a queue round 18 holes.
//
//  It was leaning on things that do not happen out on a course. The `online`
//  event only fires when the phone's radio changes state, and a dead patch of
//  course is not that: the signal bar is up, `navigator.onLine` stays true, and
//  requests simply go nowhere. The round poll was the other route, and it stopped
//  for the rest of the day the moment a reconnect failed. Between them, a round
//  that spent an hour out of range could reach the clubhouse missing holes with
//  nothing on the phone saying so.
//
//  So the queue now drives itself: a ticker runs for exactly as long as there is
//  a backlog and stops when there is not, and it keeps going regardless of what
//  the phone believes about its own connection.
// --------------------------------------------------
const SCORE_FLUSH_RETRY_MS = 30000;
let scoreFlushTimer = null;
let scoreFlushInFlight = false;

function startScoreFlushWatch() {
  if (scoreFlushTimer || pendingScoreSync.length === 0) return;
  scoreFlushTimer = setInterval(() => {
    if (pendingScoreSync.length === 0) { stopScoreFlushWatch(); return; }
    // Returned so a test can wait for the attempt it just triggered; setInterval
    // itself has no use for it.
    return flushPendingScoreSync();
  }, SCORE_FLUSH_RETRY_MS);
}

function stopScoreFlushWatch() {
  if (scoreFlushTimer) {
    clearInterval(scoreFlushTimer);
    scoreFlushTimer = null;
  }
}

// A 4xx is the server saying no and meaning it. Anything else -- no answer at
// all, a timeout, a 5xx -- is worth asking again later.
function isRetryableSyncError(error) {
  const status = error && error.status;
  if (!status) return true;
  if (status === 408 || status === 429) return true;
  return status >= 500;
}

async function flushPendingScoreSync() {
  // Re-entrant flushes used to be possible from the poll, the reconnect and the
  // cross-check at once, each posting the same rows.
  if (scoreFlushInFlight || pendingScoreSync.length === 0) return;
  scoreFlushInFlight = true;
  try {
    for (const item of [...pendingScoreSync]) {
      try {
        await roundSyncRequest('score', item);
      } catch(e) {
        // A row the server will never take has to come out of the queue. Left in,
        // it sits at the front and dams every score behind it -- which is how a
        // card reaches the clubhouse missing everything after one bad hole.
        if (!isRetryableSyncError(e)) { dropPendingScore(item.key); continue; }
        break;  // no signal, or the server is down: the whole backlog waits
      }
      dropPendingScore(item.key);
    }
  } finally {
    scoreFlushInFlight = false;
  }
  if (pendingScoreSync.length) startScoreFlushWatch();
  else stopScoreFlushWatch();
}

function partnerScoreKey(partner, partnerIdx, course = activeCourse) {
  const courseKey = course ? (course._scoreKey || course.id) : 'unknown';
  const stableId = encodeURIComponent((partner?.name || `player-${partnerIdx + 1}`).trim().toLowerCase());
  const stableKey = courseKey + '_player_' + stableId;
  const legacyKey = courseKey + '_p' + partnerIdx;
  if (!scores[stableKey] && scores[legacyKey]) scores[stableKey] = scores[legacyKey];
  return stableKey;
}

// --------------------------------------------------
//  BUILT-IN COURSE DEFINITIONS (continued)
// --------------------------------------------------
const RIGENEE_PAR = [4,4,4,4,3,5,3,5,4, 4,5,4,4,3,5,5,4,3];
const RIGENEE_SI  = [16,14,2,8,6,10,18,12,4, 1,11,5,9,3,17,13,7,15];
const _rigHoles = (ms) => ms.map((m,i) => ({h:i+1, par:RIGENEE_PAR[i], m, si:RIGENEE_SI[i]}));

const RIGENEE_COURSE = {
  id: 'rigenee-golf',
  name: 'Golf de Rigenée',
  localRules: `LOCAL RULES

ETIQUETTE
• Replace divots, rake bunkers, repair pitch marks, and respect course staff.

STORM SHELTERS
Shelters are available at:
• 1st tee (starter hut)
• 5th tee (underground)
• 12th tee (hut and shed)
• 15th tee (underground)

Temporary local rules may supplement, modify, or override permanent local rules depending on specific course conditions.

DISTANCE MARKERS (to front of green)
• Red stakes: 50m
• Blue stakes: 100m
• Yellow stakes: 150m
• White stakes: 200m
• Blue stakes (centre of green): 150m — 100m on hole 1

9TH GREEN
After playing the 9th hole, players must proceed to the 10th tee by passing behind the pond located to the left of the green.
• Trolleys should be left at the 10th tees before proceeding to the 9th green, or left behind the pond after walking around the right side of the 9th green.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 071 877 765
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    { colour: 'White', number: '61', totalMetres: 6134, par: 73,
      ratingMen: 72.7, slopeMen: 133, ratingLadies: null, slopeLadies: null,
      holes: _rigHoles([286,339,404,370,170,483,146,478,353, 367,500,323,319,163,467,483,341,142]) },
    { colour: 'Yellow', number: '57', totalMetres: 5733, par: 73,
      ratingMen: 70.6, slopeMen: 127, ratingLadies: 76.9, slopeLadies: 135,
      holes: _rigHoles([261,313,378,342,155,461,131,462,329, 348,475,310,309,144,429,453,299,134]) },
    { colour: 'Blue', number: '51', totalMetres: 5188, par: 73,
      ratingMen: 67.9, slopeMen: 117, ratingLadies: 73.1, slopeLadies: 127,
      holes: _rigHoles([253,290,340,292,144,413,119,423,288, 310,418,277,266,127,403,406,292,127]) },
    { colour: 'Red', number: '48', totalMetres: 4825, par: 73,
      ratingMen: 66.0, slopeMen: 110, ratingLadies: 70.8, slopeLadies: 123,
      holes: _rigHoles([224,273,315,277,129,380,109,393,274, 297,396,268,260,110,374,383,252,111]) },
  ],
  holeImages: [
    null,
    'holes/rigenee/hole-1.jpg',  'holes/rigenee/hole-2.jpg',  'holes/rigenee/hole-3.jpg',
    'holes/rigenee/hole-4.jpg',  'holes/rigenee/hole-5.jpg',  'holes/rigenee/hole-6.jpg',
    'holes/rigenee/hole-7.jpg',  'holes/rigenee/hole-8.jpg',  'holes/rigenee/hole-9.jpg',
    'holes/rigenee/hole-10.jpg', 'holes/rigenee/hole-11.jpg', 'holes/rigenee/hole-12.jpg',
    'holes/rigenee/hole-13.jpg', 'holes/rigenee/hole-14.jpg', 'holes/rigenee/hole-15.jpg',
    'holes/rigenee/hole-16.jpg', 'holes/rigenee/hole-17.jpg', 'holes/rigenee/hole-18.jpg',
  ]
};

const FALNUEE_PAR = [5,4,3,5,4,4,3,5,3, 4,4,4,3,4,4,4,4,5];
const FALNUEE_SI  = [5,1,13,3,15,11,7,9,17, 4,6,8,18,10,12,14,2,16];
const _falnueeHoles = (ms) => ms.map((m,i) => ({h:i+1, par:FALNUEE_PAR[i], m, si:FALNUEE_SI[i]}));

const FALNUEE_COURSE = {
  id: 'falnuee',
  name: 'Golf de Falnuée',
  localRules: `LOCAL RULES

DISTANCE MARKERS
• White — 200m · front green
• Yellow — 150m · front green
• Red — 100m · front green
• Blue — 50m · front green

FLAGS
• Red flag · front green
• Yellow flag · middle green
• White flag · back green

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 081 63 30 90
• EMERGENCY — CALL DIRECTLY 112

https://www.golf-hotel-falnuee.com/conditions`,
  tees: [
    { colour:'59', displayColour:'White', number:'59', totalMetres:5956, par:72, ratingMen:71.8, slopeMen:129, ratingLadies:null, slopeLadies:null,
      holes:_falnueeHoles([495,375,171,501,258,326,175,516,134, 368,363,315,117,350,345,267,385,495]) },
    { colour:'56', displayColour:'Yellow', number:'56', totalMetres:5632, par:72, ratingMen:70.3, slopeMen:126, ratingLadies:75.8, slopeLadies:134,
      holes:_falnueeHoles([478,350,161,480,252,320,173,487,129, 355,297,303,113,336,333,261,375,429]) },
    { colour:'51', displayColour:'Blue', number:'51', totalMetres:5121, par:72, ratingMen:67.7, slopeMen:122, ratingLadies:73.0, slopeLadies:126,
      holes:_falnueeHoles([427,320,137,465,220,286,141,437,117, 311,263,289,108,310,309,250,346,385]) },
    { colour:'49', displayColour:'Red', number:'49', totalMetres:4908, par:72, ratingMen:66.7, slopeMen:121, ratingLadies:71.9, slopeLadies:125,
      holes:_falnueeHoles([415,315,134,431,215,263,138,434,113, 304,258,278,102,272,279,241,340,376]) },
  ],
  holeImages: [
    null,
    'holes/falnuee/hole-1.jpg',  'holes/falnuee/hole-2.jpg',  'holes/falnuee/hole-3.jpg',
    'holes/falnuee/hole-4.jpg',  'holes/falnuee/hole-5.jpg',  'holes/falnuee/hole-6.jpg',
    'holes/falnuee/hole-7.jpg',  'holes/falnuee/hole-8.jpg',  'holes/falnuee/hole-9.jpg',
    'holes/falnuee/hole-10.jpg', 'holes/falnuee/hole-11.jpg', 'holes/falnuee/hole-12.jpg',
    'holes/falnuee/hole-13.jpg', 'holes/falnuee/hole-14.jpg', 'holes/falnuee/hole-15.jpg',
    'holes/falnuee/hole-16.jpg', 'holes/falnuee/hole-17.jpg', 'holes/falnuee/hole-18.jpg',
  ]
};

// Golf du Château de la Bawette -- "Le Parc", Wavre
// Per-hole distances from official 2022 scorecard | ratings/slopes from WHS course tables (2020)
const _BAWETTE_PAR = [4,4,5,3,4,3,5,4,4, 4,4,5,4,3,4,5,3,4];
const _BAWETTE_SI  = [12,8,10,18,16,4,14,6,2, 3,17,15,7,13,1,11,9,5];
const _bawetteHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_BAWETTE_PAR[i], m, si:_BAWETTE_SI[i]}));

const BAWETTE_COURSE = {
  id: 'la-bawette',
  name: 'Golf du Château de la Bawette',
  localRules: `CODE OF CONDUCT
Rake bunkers, replace divots and repair pitch marks. No buggies or trolleys on the fore-greens and between the greens and bunkers.

Please adopt Ready Golf: leave the green quickly, note your score at the next tee and be ready to play as soon as it is your turn. Also, let pass any group that plays faster than yours.

LOCAL RULES

1. OUT OF BOUNDS (R 18.2)
Defined by white stakes and/or trees with white marking. Also the clubhouse, the terrace and the parking area.

2. PENALTY AREAS (R 17)
• Hole 11: if a ball enters the penalty area beyond the red stake with white top, the dropping zone may be used as an extra option, for one penalty stroke.
• Hole 13: if a ball enters the red penalty area behind the green, the dropping zone may be used as an extra option, for one penalty stroke.
• Holes 10 & 15: the penalty areas / no play zones defined by red stakes with green tops are ecological zones where it is strictly forbidden to enter, even to retrieve a ball.

3. ABNORMAL COURSE CONDITIONS (R 16.1)
• Ground under repair: any area encircled by white lines — play optional. Hole 18: the military bunker.
• Immovable obstructions: French drains (gravel-filled drainage ditches). All paths are immovable obstructions from which free relief is allowed.
• Any area encircled by blue stakes with green top = No Play Zone: the player must take free relief.

DISTANCE MARKERS (to front of green)
• White — 200m · Yellow — 150m · Blue — 100m · Red — 50m

PIN POSITIONS
• Red flag — front of green
• Yellow flag — centre of green
• White flag — back of green

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 010 22 33 32
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    { colour:'White', number:'59', totalMetres:5904, par:72, ratingMen:72.2, slopeMen:128, ratingLadies:null, slopeLadies:null,
      holes:_bawetteHoles([325,339,449,150,333,190,415,369,373, 372,292,465,315,151,340,429,206,391]) },
    { colour:'Yellow', number:'55', totalMetres:5530, par:72, ratingMen:70.4, slopeMen:123, ratingLadies:75.9, slopeLadies:132,
      holes:_bawetteHoles([296,313,399,145,323,165,390,359,330, 347,251,457,306,144,335,417,184,369]) },
    { colour:'Blue', number:'50', totalMetres:5066, par:72, ratingMen:68.0, slopeMen:115, ratingLadies:73.1, slopeLadies:126,
      holes:_bawetteHoles([287,276,352,132,290,133,384,328,309, 328,228,420,281,130,296,363,184,345]) },
    { colour:'Red', number:'46', totalMetres:4648, par:72, ratingMen:65.4, slopeMen:113, ratingLadies:70.3, slopeLadies:117,
      holes:_bawetteHoles([264,267,339,112,290,125,267,318,296, 299,219,388,242,124,273,334,167,324]) },
  ],
  // The club's aerial hole maps, one per hole.
  holeImages: [
    null,                         // index 0 unused, so the holes below are 1-based
    'holes/bawette/hole-1.jpg',   'holes/bawette/hole-2.jpg',   'holes/bawette/hole-3.jpg',
    'holes/bawette/hole-4.jpg',   'holes/bawette/hole-5.jpg',   'holes/bawette/hole-6.jpg',
    'holes/bawette/hole-7.jpg',   'holes/bawette/hole-8.jpg',   'holes/bawette/hole-9.jpg',
    'holes/bawette/hole-10.jpg',  'holes/bawette/hole-11.jpg',  'holes/bawette/hole-12.jpg',
    'holes/bawette/hole-13.jpg',  'holes/bawette/hole-14.jpg',  'holes/bawette/hole-15.jpg',
    'holes/bawette/hole-16.jpg',  'holes/bawette/hole-17.jpg',  'holes/bawette/hole-18.jpg',
  ]
};

// Mont Garni Golf Club -- Baudour
// Per-hole distances from official scorecard | ratings/slopes from WHS course tables (2020)
const _MONTGARNI_PAR = [4,3,5,4,3,4,5,4,4, 4,4,3,5,4,3,5,5,4];
const _MONTGARNI_SI  = [15,7,9,5,13,1,11,17,3, 12,8,14,4,10,16,18,2,6];
const _montGarniHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_MONTGARNI_PAR[i], m, si:_MONTGARNI_SI[i]}));

const MONTGARNI_COURSE = {
  id: 'mont-garni',
  name: 'Mont Garni Golf Club',
  localRules: `LOCAL RULES

1. OUT OF BOUNDS (Rule 18)
Defined by white stakes or fences. All roads and paths delimiting the course, the parking and the club-house are out of bounds. A ball that crosses a road defined as out of bounds and comes to rest beyond it is out of bounds, even if it lies on another part of the course.

2. ENVIRONMENTALLY SENSITIVE AREAS (ESA)
The high rough zones on holes 7 to 11, marked with blue stakes topped green, are Environmentally Sensitive Areas. It is strictly forbidden to enter them. A ball known or virtually certain to lie in an ESA is treated as lost in Ground Under Repair (Rule 25-1c); the player must take relief with another ball.

3. GROUND UNDER REPAIR
• Areas marked by blue stakes: relief must be taken (Rule 25-1b).
• Areas marked by white lines: relief optional (Rule 25-1b).

4. OBSTRUCTIONS
• Staked trees: free relief if the tree interferes with stance or swing (Rule 24-2b).
• All paths on the course are immovable obstructions, whether or not artificially surfaced.
• Stones in bunkers are movable obstructions.

5. WATER HAZARDS
On the right of holes 3 and 17, the lateral water hazard extends to infinity.

DISTANCE MARKERS
• White stakes: 150m to the centre of the green.
• Poles: 200m (white, par 5 only) · 150m (yellow) · 100m (red) · 50m (blue) to the front of the green.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• IN CASE OF EMERGENCY CALL 065 52 94 10
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    { colour:'White', number:'63', totalMetres:6331, par:73, ratingMen:73.8, slopeMen:132, ratingLadies:null, slopeLadies:null,
      holes:_montGarniHoles([309,177,475,390,171,425,439,305,390, 361,364,175,510,334,194,452,512,348]) },
    { colour:'Yellow', number:'59', totalMetres:5995, par:73, ratingMen:72.2, slopeMen:127, ratingLadies:78.5, slopeLadies:136,
      holes:_montGarniHoles([300,170,429,387,162,377,428,296,379, 350,352,155,472,324,177,422,473,342]) },
    { colour:'Blue', number:'55', totalMetres:5590, par:73, ratingMen:70.2, slopeMen:123, ratingLadies:75.9, slopeLadies:132,
      holes:_montGarniHoles([277,164,379,342,147,365,389,270,371, 321,324,136,450,308,171,407,458,311]) },
    { colour:'Red', number:'51', totalMetres:5121, par:73, ratingMen:67.3, slopeMen:117, ratingLadies:73.2, slopeLadies:124,
      holes:_montGarniHoles([254,143,379,296,141,330,389,244,356, 291,285,136,393,275,153,354,400,302]) },
  ]
};

// Royal Waterloo Golf Club -- Le Lion
// Per-hole distances, par and stroke index from the official scorecard.
// CR / slope for all six numbered tees from the WHS course tables (2024).
const _LION_PAR = [5,4,3,4,3,4,4,4,5, 4,3,4,4,3,5,4,4,5];
const _LION_SI  = [15,5,9,3,17,7,1,11,13, 16,6,14,8,12,10,2,4,18];
const _lionHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_LION_PAR[i], m, si:_LION_SI[i]}));

const LION_COURSE = {
  id: 'royal-waterloo-lion',
  name: 'Royal Waterloo — Le Lion',
  localRules: `REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    { colour:'64', displayColour:'Black', number:'64', totalMetres:6412, par:72, ratingMen:74.4, slopeMen:134, ratingLadies:null, slopeLadies:null,
      holes:_lionHoles([492,367,175,384,153,349,368,391,531, 383,183,345,372,160,516,437,364,442]) },
    { colour:'60', displayColour:'White', number:'60', totalMetres:6004, par:72, ratingMen:71.7, slopeMen:134, ratingLadies:null, slopeLadies:null,
      holes:_lionHoles([463,343,163,360,143,349,368,368,480, 320,165,345,342,125,486,397,345,442]) },
    { colour:'55', displayColour:'Yellow', number:'55', totalMetres:5492, par:72, ratingMen:69.1, slopeMen:128, ratingLadies:74.6, slopeLadies:135,
      holes:_lionHoles([435,328,155,329,116,318,347,336,438, 299,155,310,316,102,404,355,325,424]) },
    { colour:'50', displayColour:'Blue', number:'50', totalMetres:5040, par:72, ratingMen:66.5, slopeMen:122, ratingLadies:71.4, slopeLadies:127,
      holes:_lionHoles([407,313,124,289,106,295,308,312,401, 293,122,253,294,98,393,348,296,388]) },
    { colour:'44', displayColour:'Red', number:'44', totalMetres:4442, par:72, ratingMen:64.2, slopeMen:118, ratingLadies:68.7, slopeLadies:122,
      holes:_lionHoles([372,255,115,280,87,268,272,269,365, 204,117,233,273,71,335,319,261,346]) },
  ],
  holeImages: [
    null,
    'holes/lion/hole-1.jpg',  'holes/lion/hole-2.jpg',  'holes/lion/hole-3.jpg',
    'holes/lion/hole-4.jpg',  'holes/lion/hole-5.jpg',  'holes/lion/hole-6.jpg',
    'holes/lion/hole-7.jpg',  'holes/lion/hole-8.jpg',  'holes/lion/hole-9.jpg',
    'holes/lion/hole-10.jpg', 'holes/lion/hole-11.jpg', 'holes/lion/hole-12.jpg',
    'holes/lion/hole-13.jpg', 'holes/lion/hole-14.jpg', 'holes/lion/hole-15.jpg',
    'holes/lion/hole-16.jpg', 'holes/lion/hole-17.jpg', 'holes/lion/hole-18.jpg',
  ]
};

// Royal Waterloo Golf Club -- La Marache
// Per-hole distances, par and stroke index from the official scorecard.
// CR / slope for all five numbered tees from the WHS course tables (2024).
const _MARACHE_PAR = [4,4,5,3,5,4,3,4,4, 4,4,3,4,4,3,5,5,5];
const _MARACHE_SI  = [7,15,17,5,9,3,11,13,1, 16,2,6,8,4,10,18,14,12];
const _maracheHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_MARACHE_PAR[i], m, si:_MARACHE_SI[i]}));

const MARACHE_COURSE = {
  id: 'royal-waterloo-marache',
  name: 'Royal Waterloo — La Marache',
  localRules: `REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• EMERGENCY - CALL DIRECTLY 112
• CLUBHOUSE: 02 633 18 50`,
  tees: [
    { colour:'63', displayColour:'Black', number:'63', totalMetres:6272, par:73, ratingMen:73.2, slopeMen:133, ratingLadies:null, slopeLadies:null,
      holes:_maracheHoles([378,314,498,169,490,410,139,322,406, 296,407,170,375,352,146,430,500,470]) },
    { colour:'60', displayColour:'White', number:'60', totalMetres:6050, par:73, ratingMen:72.1, slopeMen:129, ratingLadies:null, slopeLadies:null,
      holes:_maracheHoles([365,314,479,158,471,380,139,322,392, 296,375,158,365,342,146,425,481,442]) },
    { colour:'56', displayColour:'Yellow', number:'56', totalMetres:5642, par:73, ratingMen:70.2, slopeMen:129, ratingLadies:75.0, slopeLadies:130,
      holes:_maracheHoles([340,304,469,147,409,353,131,317,352, 276,342,142,351,321,133,418,421,419]) },
    { colour:'52', displayColour:'Blue', number:'52', totalMetres:5329, par:73, ratingMen:68.7, slopeMen:126, ratingLadies:74.2, slopeLadies:132,
      holes:_maracheHoles([302,304,463,137,409,326,125,307,342, 235,327,123,306,307,124,372,415,405]) },
    { colour:'48', displayColour:'Red', number:'48', totalMetres:4984, par:73, ratingMen:67.0, slopeMen:123, ratingLadies:72.1, slopeLadies:126,
      holes:_maracheHoles([288,281,432,112,375,304,119,300,332, 235,317,100,265,289,118,363,388,366]) },
  ],
  holeImages: [
    null,
    'holes/marache/hole-1.jpg',  'holes/marache/hole-2.jpg',  'holes/marache/hole-3.jpg',
    'holes/marache/hole-4.jpg',  'holes/marache/hole-5.jpg',  'holes/marache/hole-6.jpg',
    'holes/marache/hole-7.jpg',  'holes/marache/hole-8.jpg',  'holes/marache/hole-9.jpg',
    'holes/marache/hole-10.jpg', 'holes/marache/hole-11.jpg', 'holes/marache/hole-12.jpg',
    'holes/marache/hole-13.jpg', 'holes/marache/hole-14.jpg', 'holes/marache/hole-15.jpg',
    'holes/marache/hole-16.jpg', 'holes/marache/hole-17.jpg', 'holes/marache/hole-18.jpg',
  ]
};

// Golf de Louvain-la-Neuve
// Per-hole distances, par and stroke index from the official scorecard.
// The card publishes the Standard Scratch Score (SSS) per tee but no slope
// rating; SSS is used as the Course Rating and a neutral slope of 113 is
// applied (editable in-app). White/Yellow are the men's tees, Blue/Red the
// ladies' tees; forward men's ratings are taken from the club playing-handicap
// table so every tee stays usable.
const _LLN_PAR = [4,5,4,3,4,4,3,5,4, 4,4,5,4,3,4,3,4,5];
const _LLN_SI  = [6,14,16,8,10,2,18,4,12, 7,15,5,3,13,1,11,9,17];
const _llnHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_LLN_PAR[i], m, si:_LLN_SI[i]}));

const LLN_COURSE = {
  id: 'louvain-la-neuve',
  name: 'Golf de Louvain-la-Neuve',
  localRules: `LOCAL RULES
(In addition to the local rules of the RRGF Hard Card.)

OUT OF BOUNDS (Rule 18.2)
A ball crossing an out-of-bounds margin is out of bounds, even if it comes to rest on another part of the course.

LOOSE IMPEDIMENTS / GROUND UNDER REPAIR (Rules 15.1 & 16.1d)
Bird, dog and fox droppings may be treated either as a loose impediment (Rule 15.1) or as ground under repair from which free relief is allowed (Rule 16.1d). Mushrooms attached to the putting green are ground under repair — free relief (Rule 16.1d).

NO PLAY ZONES (Rule 16.1f)
The public path crossing holes 9, 10 and 12 is a no play zone. Free relief must be taken from interference by the no play zone.

IMMOVABLE OBSTRUCTIONS & RED PENALTY AREAS (Rule 17.1)
• All stakes except white stakes are immovable obstructions — free relief (Rule 16.1).
• Sprinkler heads close to the putting green: relief may be taken under Rule 16.1b when the obstruction is on the line of play, within two club-lengths of the green and within two club-lengths of the ball (no relief if the line of play is clearly unreasonable).
• Hole 3: the fence behind the green is an immovable obstruction; free relief under Rule 16.1, or drop in the dropping zone by the green (Rule 14.3).
• Hole 9: for a ball in the penalty area left of the green, proceed under Rule 17.1 or, for one penalty stroke, drop in the dropping zone behind the green (Rule 14.3).

INTEGRAL OBJECTS
Hedges for tractors are integral objects — no free relief.

DISTANCE MARKERS (to front of green)
Stones on the fairway: White 200m · Yellow 150m · Blue 100m · Red 50m. Yellow-and-black stakes: 150m to the centre of the green.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• EMERGENCY - CALL DIRECTLY 112
• CLUBHOUSE: 010 45 05 15`,
  tees: [
    { colour:'White', displayColour:'White', number:'61', totalMetres:6119, par:72, ratingMen:72.3, slopeMen:126, ratingLadies:null, slopeLadies:null,
      holes:_llnHoles([356,479,322,196,376,380,155,526,351, 313,275,496,379,134,428,180,327,446]) },
    { colour:'Yellow', displayColour:'Yellow', number:'59', totalMetres:5886, par:72, ratingMen:70.8, slopeMen:124, ratingLadies:75.0, slopeLadies:113,
      holes:_llnHoles([326,465,314,187,370,369,155,501,343, 313,260,489,354,121,406,172,317,446]) },
    { colour:'Blue', displayColour:'Blue', number:'52', totalMetres:5221, par:72, ratingMen:67.5, slopeMen:118, ratingLadies:73.1, slopeLadies:113,
      holes:_llnHoles([309,381,275,150,318,334,142,427,312, 295,260,393,348,115,340,131,267,424]) },
    { colour:'Red', displayColour:'Red', number:'50', totalMetres:4957, par:72, ratingMen:66.2, slopeMen:115, ratingLadies:71.1, slopeLadies:113,
      holes:_llnHoles([255,375,270,146,315,330,142,419,312, 289,240,385,302,115,333,121,261,344]) },
  ],
  holeImages: [
    null,
    'holes/lln/hole-1.jpg',  'holes/lln/hole-2.jpg',  'holes/lln/hole-3.jpg',
    'holes/lln/hole-4.jpg',  'holes/lln/hole-5.jpg',  'holes/lln/hole-6.jpg',
    'holes/lln/hole-7.jpg',  'holes/lln/hole-8.jpg',  'holes/lln/hole-9.jpg',
    'holes/lln/hole-10.jpg', 'holes/lln/hole-11.jpg', 'holes/lln/hole-12.jpg',
    'holes/lln/hole-13.jpg', 'holes/lln/hole-14.jpg', 'holes/lln/hole-15.jpg',
    'holes/lln/hole-16.jpg', 'holes/lln/hole-17.jpg', 'holes/lln/hole-18.jpg',
  ]
};

// Royal Zoute Golf Club -- Championship Course (H.S. Colt, 1909), Knokke-Heist
// Per-hole metres, par and stroke index from the official par-72 scorecard.
// The card numbers the tees (63 / 58 / 53 / 48); their colours are White, Yellow,
// Blue and Red. Men's CR / slope come from the club's 2020 WHS course tables;
// ladies' CR / slope for the 53 and 48 tees come from the scorecard and for the
// 58 tee from the club's ladies course table. No ladies' figures are on hand for
// the 63 tee yet, so they stay null until the club's value is confirmed.
// Local rules follow the club's "Local rules 2026" document.
const _ZOUTE_PAR = [4,4,3,4,5,4,4,3,4, 4,3,5,4,4,5,3,5,4];
const _ZOUTE_SI  = [3,11,17,9,15,1,7,13,5, 8,16,18,2,6,12,14,10,4];
const _zouteHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_ZOUTE_PAR[i], m, si:_ZOUTE_SI[i]}));

const ZOUTE_COURSE = {
  id: 'royal-zoute-championship',
  name: 'Royal Zoute — Championship Course',
  localRules: `LOCAL RULES
(The R&A Rules of Golf apply, supplemented by the club local rules.)

OUT OF BOUNDS (Rule 18.2)
Out of bounds is defined by the course hedges, fences and white stakes. The driving range is out of bounds, delimited by white stakes. All hedges, fences and stakes are treated as boundary objects.

ABNORMAL COURSE CONDITIONS (Rule 16.1)
• Ground under repair: areas encircled by white lines — relief under Rule 16.1b, c or d.
• Roads covered with gravel or shells are immovable obstructions — relief under Rule 16.1b. The gravel or shells themselves are loose impediments (Rule 15.1a).
• Ropes and stakes are immovable obstructions — relief under Rule 16.1b.
• Distance stakes are immovable obstructions — relief under Rule 16.1b.

NO PLAY ZONES (Rules 2.4 & 16.1f)
• Ground under repair encircled by blue lines or defined by blue stakes: relief must be taken under Rule 16.1f.
• Young trees identified by a stake are no play zones. If the ball lies on or touches such a tree, or the tree interferes with the stance or intended swing, relief must be taken under Rule 16.1f.
• Wintergreens, when in operation (a hole is cut), are no play zones — no putting allowed. When the wintergreens are in operation, the summer green is a no play zone.
PENALTY FOR BREACH: stroke play two penalty strokes · match play loss of hole.

PREFERRED LIES
When the "Preferred lies" signboard is in operation and the ball lies in a part of the general area cut to fairway height or less, the player may take free relief once by placing the original or another ball within one scorecard length (about 15 cm) of the spot of the original ball, not nearer the hole and in the general area. The fairway is limited by the outside row of sprinklers. Playing from a wrong place: general penalty (Rule 14.7a).

SUSPENSION OF PLAY (Rule 5.7)
Immediate suspension in a dangerous situation: one prolonged note of the siren. Resumption of play: two short notes. Penalty for breach: disqualification.

PACE OF PLAY (Rule 5.6b)
Groups must finish within the starting interval of the group in front of them. Par 72 time limits: singles in flights of 2 balls 3h21 · 3 balls 3h42 · four-ball 4h30. Flights that have lost connection with the flight in front must give priority to the flight behind them on simple request.

DISTANCE MARKERS
Stake: 150m to the centre of the green. Yellow disk 150m · Red disk 100m · Blue disk 50m, all to the front of the green.

HALF-WAY HOUSE
A short stop is expected after the ninth hole and before the tenth. Keep silence out of respect for the players putting or driving on the surrounding holes. Move to the next tee at the latest when the flight behind leaves the ninth green; no flight may go ahead of the flight at the Half-Way House without their explicit permission.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake the bunkers and put the rakes completely inside them!
• No trolleys on the tees or between the green-side bunkers and the greens — use the paths provided!
• AVOID SLOW PLAY!
• EMERGENCY - CALL DIRECTLY 112
• CLUBHOUSE: 050 60 16 17`,
  tees: [
    { colour:'63', displayColour:'White', number:'63', totalMetres:6241, par:72, ratingMen:73.4, slopeMen:131, ratingLadies:null, slopeLadies:null,
      holes:_zouteHoles([396,358,135,355,435,373,346,186,389, 350,160,482,433,337,461,165,501,379]) },
    { colour:'58', displayColour:'Yellow', number:'58', totalMetres:5880, par:72, ratingMen:70.6, slopeMen:130, ratingLadies:76.9, slopeLadies:134,
      holes:_zouteHoles([377,340,122,340,415,363,320,160,367, 338,151,470,409,322,431,145,465,345]) },
    { colour:'53', displayColour:'Blue', number:'53', totalMetres:5285, par:72, ratingMen:67.9, slopeMen:125, ratingLadies:73.6, slopeLadies:127,
      holes:_zouteHoles([342,297,107,309,371,344,305,139,311, 304,129,427,350,300,377,121,430,322]) },
    { colour:'48', displayColour:'Red', number:'48', totalMetres:4795, par:72, ratingMen:65.7, slopeMen:120, ratingLadies:70.6, slopeLadies:120,
      holes:_zouteHoles([333,271,100,301,341,290,285,120,271, 274,119,367,303,270,340,105,393,312]) },
  ],
  // The club's printed hole maps, re-issued by the club without the length bars
  // and handicap numbers the earlier printing carried -- those disagreed with the
  // current scorecard above, so the maps now show par only and leave the numbers
  // to the card. Filenames carry a `-v2` generation suffix because the first
  // printing already shipped under the unsuffixed names; see the note on
  // Pierpont's maps for why a re-issue must change its URL.
  holeImages: [
    null,
    'holes/zoute/hole-1-v2.jpg',  'holes/zoute/hole-2-v2.jpg',  'holes/zoute/hole-3-v2.jpg',
    'holes/zoute/hole-4-v2.jpg',  'holes/zoute/hole-5-v2.jpg',  'holes/zoute/hole-6-v2.jpg',
    'holes/zoute/hole-7-v2.jpg',  'holes/zoute/hole-8-v2.jpg',  'holes/zoute/hole-9-v2.jpg',
    'holes/zoute/hole-10-v2.jpg', 'holes/zoute/hole-11-v2.jpg', 'holes/zoute/hole-12-v2.jpg',
    'holes/zoute/hole-13-v2.jpg', 'holes/zoute/hole-14-v2.jpg', 'holes/zoute/hole-15-v2.jpg',
    'holes/zoute/hole-16-v2.jpg', 'holes/zoute/hole-17-v2.jpg', 'holes/zoute/hole-18-v2.jpg',
  ]
};

// Royal Ostend Golf Club (Seymour Dunn, 1903 / Martin Hawtree, 1990), De Haan
// Per-hole metres, par and stroke index from the official par-70 scorecard, which
// numbers its four tee sets by federation code: MWH (men's White), MYE (men's
// Yellow), LBL (ladies' Blue) and LRE (ladies' Red). Each set is usable by either
// gender, so both men's and ladies' CR / slope are carried per tee, taken from the
// club's WHS course handicap tables. The tables list no ladies' figures for the
// White tee, so those stay null until the club publishes them. Tee numbers follow
// the app convention of length in hundreds of metres (55 / 52 / 48 / 46); note the
// card totals the Yellow tee at 5219 m -- the sum of its holes -- while the WHS
// table prints 5209 m for the same tee.
const _ROGC_PAR = [4,5,3,4,4,3,5,3,4, 4,3,4,3,5,4,4,3,5];
const _ROGC_SI  = [15,5,7,9,1,17,3,13,11, 2,16,12,4,8,18,6,14,10];
const _rogcHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_ROGC_PAR[i], m, si:_ROGC_SI[i]}));

const ROGC_COURSE = {
  id: 'royal-ostend',
  name: 'Royal Ostend Golf Club',
  localRules: `LOCAL RULES
(The R&A Rules of Golf apply, supplemented by the club local rules posted in the clubhouse and at the starter's board — check them before teeing off.)

COURSE & ENVIRONMENT
Royal Ostend is a links laid out in a protected coastal dune landscape and is managed under a strict environmental plan, with fine fescue turf and limited irrigation. Play from the mown areas, keep out of the marked dune vegetation and use the signposted routes between holes.

DAILY COURSE STATUS
Summer greens, wintergreens, preferred lies, buggy access and the driving range are published as the day's course status on rogc.eu. Preferred lies and wintergreens only apply when the club has them in operation.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY! The card allows 4h36 for 18 holes.
• Toilet code hole 11: 1-3-5
• RESERVATIONS: 059 23 32 83 · sportief@rogc.eu
• EMERGENCY - CALL DIRECTLY 112`,
  tees: [
    { colour:'55', displayColour:'White', number:'55', totalMetres:5532, par:70, ratingMen:69.6, slopeMen:115, ratingLadies:null, slopeLadies:null,
      holes:_rogcHoles([286,449,208,335,397,133,473,150,378, 398,139,299,161,446,253,329,191,507]) },
    { colour:'52', displayColour:'Yellow', number:'52', totalMetres:5219, par:70, ratingMen:68.2, slopeMen:112, ratingLadies:73.4, slopeLadies:124,
      holes:_rogcHoles([274,419,184,318,370,128,446,131,368, 379,134,289,150,424,248,312,182,463]) },
    { colour:'48', displayColour:'Blue', number:'48', totalMetres:4854, par:70, ratingMen:66.2, slopeMen:107, ratingLadies:71.0, slopeLadies:120,
      holes:_rogcHoles([258,393,161,291,331,123,423,131,338, 340,123,261,134,405,235,297,178,432]) },
    { colour:'46', displayColour:'Red', number:'46', totalMetres:4578, par:70, ratingMen:64.9, slopeMen:104, ratingLadies:69.7, slopeLadies:116,
      holes:_rogcHoles([251,375,143,285,315,119,388,120,313, 327,117,252,131,391,227,286,126,412]) },
  ],
  holeImages: [
    null,
    'holes/ostend/hole-1.jpg',  'holes/ostend/hole-2.jpg',  'holes/ostend/hole-3.jpg',
    'holes/ostend/hole-4.jpg',  'holes/ostend/hole-5.jpg',  'holes/ostend/hole-6.jpg',
    'holes/ostend/hole-7.jpg',  'holes/ostend/hole-8.jpg',  'holes/ostend/hole-9.jpg',
    'holes/ostend/hole-10.jpg', 'holes/ostend/hole-11.jpg', 'holes/ostend/hole-12.jpg',
    'holes/ostend/hole-13.jpg', 'holes/ostend/hole-14.jpg', 'holes/ostend/hole-15.jpg',
    'holes/ostend/hole-16.jpg', 'holes/ostend/hole-17.jpg', 'holes/ostend/hole-18.jpg',
  ]
};

// Millennium Golf (Paal-Beringen) -- the par-72 Championship Course, the 18 holes
// the club plays alongside its 9-hole par-3 Compact layout, which is not carried
// here. Per-hole metres, par and stroke index from the official "Championship -
// Summer" scorecard, which numbers its tee sets by federation code like Ostend's:
// MWH (men's White), MYE (men's Yellow), LBL (ladies' Blue) and LRE (ladies' Red).
// Every set is usable by either gender, so both men's and ladies' CR / slope are
// carried per tee. The card's own rating table prints only the four codes above
// (men's White and Yellow, ladies' Blue and Red); the men's Blue and Red and the
// ladies' Yellow come from the club's WHS course handicap table, which lists no
// ladies' figures for White, so those stay null until the club publishes them.
// The club's hole maps also draw a Black and an Orange tee that carry no rating,
// so neither is offered. Tee numbers follow the app convention of length in
// hundreds of metres (60 / 57 / 51 / 48).
const _MILLENNIUM_PAR = [4,4,5,4,3,5,3,4,4, 5,4,5,4,3,4,4,3,4];
const _MILLENNIUM_SI  = [12,10,14,2,16,6,18,8,4, 7,15,1,5,11,13,3,17,9];
const _millenniumHoles = (ms) => ms.map((m,i) => ({h:i+1, par:_MILLENNIUM_PAR[i], m, si:_MILLENNIUM_SI[i]}));

const MILLENNIUM_COURSE = {
  id: 'millennium-golf',
  name: 'Millennium Golf — Championship Course',
  localRules: `COURSE
An 80-hectare inland course on the Paalse Plas, laid out through oak, beech and
rhododendron with water in play across the round. The open ground and the steady
breeze off the lake give it a links character, and at 6044 m off the White tees it
is one of the longest in Belgium.

DAILY COURSE STATUS
The club publishes the day's status on millenniumgolf.be: which loops are open
(Championship · Compact · Qualifying), whether preferred lies are in operation,
whether carry bags, trolleys and buggies are allowed, and the greenkeeping remark
for the day. Preferred lies only apply when the club has them switched on.

DISTANCE MARKERS
The club publishes no fairway marker key. The hole maps in this app are the club's
own, and carry its drawn distances along the playing line together with the per-tee
length, par and stroke index for the hole.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY! The card allows 4h12 for 18 holes.
• SECRETARIAT: +32 13 61 89 50 · info@millenniumgolf.be
• Donckstraat 30, 3583 Paal-Beringen
• EMERGENCY - CALL DIRECTLY 112

https://millenniumgolf.be/`,
  tees: [
    { colour:'60', displayColour:'White', number:'60', totalMetres:6044, par:72, ratingMen:72.2, slopeMen:119, ratingLadies:null, slopeLadies:null,
      holes:_millenniumHoles([351,357,432,318,173,516,144,371,297, 481,349,491,396,199,365,360,135,309]) },
    { colour:'57', displayColour:'Yellow', number:'57', totalMetres:5708, par:72, ratingMen:70.8, slopeMen:118, ratingLadies:76.4, slopeLadies:130,
      holes:_millenniumHoles([327,335,421,310,159,499,136,344,296, 462,327,468,356,185,338,342,121,282]) },
    { colour:'51', displayColour:'Blue', number:'51', totalMetres:5174, par:72, ratingMen:68.1, slopeMen:113, ratingLadies:73.1, slopeLadies:123,
      holes:_millenniumHoles([294,299,390,272,141,433,128,307,267, 442,295,414,324,170,306,320,113,259]) },
    { colour:'48', displayColour:'Red', number:'48', totalMetres:4827, par:72, ratingMen:66.4, slopeMen:110, ratingLadies:71.7, slopeLadies:114,
      holes:_millenniumHoles([278,282,379,257,137,402,119,286,249, 393,280,394,303,157,287,286,104,234]) },
  ],
  holeImages: [
    null,
    'holes/millennium/hole-1.jpg',  'holes/millennium/hole-2.jpg',  'holes/millennium/hole-3.jpg',
    'holes/millennium/hole-4.jpg',  'holes/millennium/hole-5.jpg',  'holes/millennium/hole-6.jpg',
    'holes/millennium/hole-7.jpg',  'holes/millennium/hole-8.jpg',  'holes/millennium/hole-9.jpg',
    'holes/millennium/hole-10.jpg', 'holes/millennium/hole-11.jpg', 'holes/millennium/hole-12.jpg',
    'holes/millennium/hole-13.jpg', 'holes/millennium/hole-14.jpg', 'holes/millennium/hole-15.jpg',
    'holes/millennium/hole-16.jpg', 'holes/millennium/hole-17.jpg', 'holes/millennium/hole-18.jpg',
  ]
};

// Royal Golf Club du Hainaut (Erbisoeul) -- 27 holes played as three nines:
// Bruyeres, Quesnoy and Etangs. Per-hole distances, par and stroke index come
// from the official club scorecard; the four tees are named by colour
// (White / Yellow / Blue / Red) rather than numbered.
//
// Course and slope ratings are the club's 2025 WHS "Course Handicap Table"
// figures for each 18-hole combination. Men play all four tees; ladies play
// Yellow, Blue and Red only, so White carries no ladies rating.
//
// The card publishes a stroke index of 1-9 per nine. For an 18-hole
// combination the nine played first takes the odd indexes (2n-1) and the nine
// played second takes the even ones (2n) -- the same convention already used
// for the two nines of L'Empereur above. Where the card gives separate men's
// and ladies' indexes the men's index is used, as elsewhere in the app.
const _HAINAUT_NINES = {
  bruyeres: {
    label: 'Bruyères',
    par: [5,4,4,3,4,3,5,4,4],
    si:  [7,4,2,8,6,9,3,5,1],
    metres: {
      White:  [442,343,389,166,350,167,479,361,375],
      Yellow: [432,327,365,160,312,159,469,318,367],
      Blue:   [422,313,337,154,301,133,459,309,339],
      Red:    [413,308,305,137,290,126,399,299,334],
    },
  },
  quesnoy: {
    label: 'Quesnoy',
    par: [4,5,3,5,4,4,4,3,4],
    si:  [9,2,6,4,3,1,5,8,7],
    metres: {
      White:  [279,496,163,490,359,346,313,148,309],
      Yellow: [275,455,151,449,325,314,303,140,301],
      Blue:   [262,441,142,406,317,291,285,131,293],
      Red:    [257,437,136,403,294,285,278,121,268],
    },
  },
  etangs: {
    label: 'Étangs',
    par: [4,4,4,5,3,4,3,5,4],
    si:  [8,1,5,6,4,3,9,2,7],
    metres: {
      White:  [322,384,372,498,208,391,157,481,373],
      Yellow: [307,356,346,441,166,330,151,466,364],
      Blue:   [299,288,307,437,161,319,139,422,281],
      Red:    [265,285,303,402,135,312,136,385,277],
    },
  },
};

const _HAINAUT_LOCAL_RULES = `LOCAL RULES
• The natural paths on the course are an integral part of the course, with the exception of the path behind the green of hole 2 that crosses holes 3 and 4 of Quesnoy — relief under Rule 16.1.
• Out of bounds (Rule 18.2): all private or public property bounded by fences, stakes, hedges, etc.
• Young plantations protected by stakes and/or mesh: if such a plantation interferes with your stance or the area of intended swing, the ball MUST be lifted, without penalty, and dropped under Rule 16.1f(i) — immovable obstruction.
• Ground under repair marked by blue stakes: play prohibited! Relief is compulsory under Rule 16.1f. Relief is optional where the area is marked by white lines.
• Stones in bunkers are movable obstructions and may be removed without penalty (Rules 12.2a and 15.1).
• Wild boar fencing in the general area is an immovable obstruction (Rule 16.1).
• Bruyères hole 7: the wild boar fence in the penalty area on the right is also treated as an immovable obstruction for safety reasons — free relief under Rule 16.1.
• Tree stumps due to be removed: free relief drop.
• Distance-measuring devices and GPS: use is governed by the rules of the Royal Belgian Golf Federation.
• BREACH OF A LOCAL RULE — Match play: loss of hole / Stroke play: two penalty strokes.

DISTANCE MARKERS (FAIRWAYS)
Distance to the front of the green:
Blue = 50m | Red = 100m | Yellow = 150m | White = 200m

FLAG COLOURS
Red: front of green | Yellow: middle of green | White: back of green

DRESS CODE & ETIQUETTE
• Soft spikes compulsory — no metal spikes in the clubhouse.
• No shorts. No T-shirts; stand-up collars are allowed.
• No trolleys between the greens and the greenside bunkers.
• No trolleys or golf bags in front of the terrace.
• Mobile phones are strictly forbidden on the course, in the clubhouse and on the terrace. They must be on silent or switched off.

REMARKS — VERY IMPORTANT
• Repair pitch marks on the greens!
• Replace divots on the fairway and in the rough!
• Rake footsteps in the bunkers!
• No practice swing on tees!
• AVOID SLOW PLAY!
• LEAVE THE COURSE AS YOU WOULD LIKE TO FIND IT!
• IN CASE OF EMERGENCY CALL 065 22 02 00
• EMERGENCY - CALL DIRECTLY 112

https://golfhainaut.be/`;

// Build one 18-hole Hainaut combination from two of the nines. `ratings` holds
// the WHS course rating / slope per tee colour for that combination, plus the
// two-digit tee-box number (the WHS measured length in hundreds of metres).
// Each combination is a different length, so each has its own set of numbers.
function _hainautCombination(id, frontKey, backKey, ratings) {
  const front = _HAINAUT_NINES[frontKey];
  const back = _HAINAUT_NINES[backKey];
  return {
    id,
    name: 'Royal Hainaut — ' + front.label + ' / ' + back.label,
    localRules: _HAINAUT_LOCAL_RULES,
    tees: ['White', 'Yellow', 'Blue', 'Red'].map(colour => {
      const holes = [
        ...front.par.map((par, i) => ({ h:i+1,  par, m:front.metres[colour][i], si:front.si[i] * 2 - 1 })),
        ...back.par.map((par, i)  => ({ h:i+10, par, m:back.metres[colour][i],  si:back.si[i] * 2 })),
      ];
      const r = ratings[colour];
      return {
        colour, displayColour: colour, number: r.number,
        totalMetres: holes.reduce((sum, hole) => sum + hole.m, 0),
        par: holes.reduce((sum, hole) => sum + hole.par, 0),
        ratingMen: r.men, slopeMen: r.slopeMen,
        ratingLadies: r.ladies, slopeLadies: r.slopeLadies,
        holes,
      };
    }),
  };
}

const HAINAUT_ETANGS_BRUYERES_COURSE = _hainautCombination(
  'royal-hainaut-etangs-bruyeres', 'etangs', 'bruyeres', {
    // WHS lengths 6248 / 5825 / 5410 / 5103 m
    White:  { number:'62', men:73.1, slopeMen:129, ladies:null, slopeLadies:null },
    Yellow: { number:'58', men:70.9, slopeMen:123, ladies:76.7, slopeLadies:131 },
    Blue:   { number:'54', men:68.9, slopeMen:120, ladies:74.2, slopeLadies:126 },
    Red:    { number:'51', men:67.3, slopeMen:117, ladies:72.4, slopeLadies:123 },
  });

const HAINAUT_QUESNOY_ETANGS_COURSE = _hainautCombination(
  'royal-hainaut-quesnoy-etangs', 'quesnoy', 'etangs', {
    // WHS lengths 6081 / 5631 / 5211 / 4972 m
    White:  { number:'60', men:72.0, slopeMen:130, ladies:null, slopeLadies:null },
    Yellow: { number:'56', men:69.6, slopeMen:125, ladies:75.2, slopeLadies:128 },
    Blue:   { number:'52', men:67.6, slopeMen:121, ladies:72.7, slopeLadies:122 },
    Red:    { number:'49', men:66.3, slopeMen:119, ladies:71.4, slopeLadies:121 },
  });

const HAINAUT_BRUYERES_QUESNOY_COURSE = _hainautCombination(
  'royal-hainaut-bruyeres-quesnoy', 'bruyeres', 'quesnoy', {
    // WHS lengths 5967 / 5622 / 5325 / 5087 m
    White:  { number:'59', men:71.2, slopeMen:124, ladies:null, slopeLadies:null },
    Yellow: { number:'56', men:69.4, slopeMen:119, ladies:75.2, slopeLadies:128 },
    Blue:   { number:'53', men:67.9, slopeMen:117, ladies:73.5, slopeLadies:124 },
    Red:    { number:'50', men:66.8, slopeMen:114, ladies:71.9, slopeLadies:121 },
  });

const HAINAUT_COURSES = [
  HAINAUT_ETANGS_BRUYERES_COURSE,
  HAINAUT_QUESNOY_ETANGS_COURSE,
  HAINAUT_BRUYERES_QUESNOY_COURSE,
];

// Every built-in course, in display order. Single source of truth: used both to
// seed a new device's course list and to resolve the course of a round you join.
const BUILT_IN_COURSES = [
  EMPEROR_COURSE,
  BERCUIT_COURSE,
  NGB_COURSE,
  ENGHIEN_COURSE,
  KLGC_COURSE,
  PIERPONT_COURSE,
  SPIEGELVEN_COURSE,
  STEENHOVEN_COURSE,
  RIGENEE_COURSE,
  FALNUEE_COURSE,
  BAWETTE_COURSE,
  MONTGARNI_COURSE,
  LION_COURSE,
  MARACHE_COURSE,
  LLN_COURSE,
  ZOUTE_COURSE,
  ROGC_COURSE,
  MILLENNIUM_COURSE,
  ...HAINAUT_COURSES
];

// --------------------------------------------------
//  INIT
// --------------------------------------------------
function init() {
  loadStorage();
  // Painted before anything else in the boot sequence can fail, so the home page
  // always tells the player which build they are running.
  renderAppVersionLabel();
  // Pre-load built-in courses in display order (only if not already saved)
  const builtIn = BUILT_IN_COURSES;
  let added = false;
  courses.forEach(course => {
    if (!Array.isArray(course.tees)) return;
    const teesWithoutOrange = course.tees.filter(tee => {
      const colour = String(tee.displayColour || tee.colour || '').trim().toLowerCase();
      return colour !== 'orange';
    });
    if (teesWithoutOrange.length !== course.tees.length) {
      course.tees = teesWithoutOrange;
      added = true;
    }
  });
  builtIn.forEach(course => {
    const savedCourse = courses.find(c => c.id === course.id);
    if (!savedCourse) {
      courses.push(course);
      added = true;
      return;
    }
    course.tees.forEach(sourceTee => {
      const savedTee = savedCourse.tees?.find(tee => tee.colour === sourceTee.colour);
      if (!savedTee) return;
      ['number', 'displayColour'].forEach(field => {
        if (savedTee[field] !== sourceTee[field]) {
          if (sourceTee[field] === undefined) delete savedTee[field];
          else savedTee[field] = sourceTee[field];
          added = true;
        }
      });
    });
  });
  // Empereur's hole photos used to ship as base64 data URIs inside this file, so
  // anyone who used the app before they were moved to /holes/empereur/ still has
  // ~1.4 MB of base64 in localStorage -- re-parsed and re-written on every launch
  // and every save. Re-syncing the paths is what clears it back out.
  const savedEmperor = courses.find(course => course.id === EMPEROR_COURSE.id);
  if (savedEmperor) {
    if (JSON.stringify(savedEmperor.holeImages) !== JSON.stringify(EMPEROR_COURSE.holeImages)) {
      savedEmperor.holeImages = EMPEROR_COURSE.holeImages;
      added = true;
    }
  }
  const savedBercuit = courses.find(course => course.id === BERCUIT_COURSE.id);
  if (savedBercuit) {
    if (JSON.stringify(savedBercuit.holeImages) !== JSON.stringify(BERCUIT_COURSE.holeImages)) {
      savedBercuit.holeImages = BERCUIT_COURSE.holeImages;
      added = true;
    }
  }
  const savedKlgc = courses.find(course => course.id === KLGC_COURSE.id);
  if (savedKlgc) {
    if (JSON.stringify(savedKlgc.holeImages) !== JSON.stringify(KLGC_COURSE.holeImages)) {
      savedKlgc.holeImages = KLGC_COURSE.holeImages;
      added = true;
    }
  }
  const savedRigenee = courses.find(course => course.id === RIGENEE_COURSE.id);
  if (savedRigenee) {
    RIGENEE_COURSE.tees.forEach(sourceTee => {
      const savedTee = savedRigenee.tees?.find(tee => tee.colour === sourceTee.colour);
      if (!savedTee) return;
      ['ratingMen', 'slopeMen', 'ratingLadies', 'slopeLadies'].forEach(field => {
        if (savedTee[field] !== sourceTee[field]) {
          savedTee[field] = sourceTee[field];
          added = true;
        }
      });
    });
    if (JSON.stringify(savedRigenee.holeImages) !== JSON.stringify(RIGENEE_COURSE.holeImages)) {
      savedRigenee.holeImages = RIGENEE_COURSE.holeImages;
      added = true;
    }
  }
  const savedSpiegelven = courses.find(course => course.id === SPIEGELVEN_COURSE.id);
  if (savedSpiegelven) {
    if (JSON.stringify(savedSpiegelven.holeImages) !== JSON.stringify(SPIEGELVEN_COURSE.holeImages)) {
      savedSpiegelven.holeImages = SPIEGELVEN_COURSE.holeImages;
      added = true;
    }
  }
  const savedSteenhoven = courses.find(course => course.id === STEENHOVEN_COURSE.id);
  if (savedSteenhoven) {
    if (JSON.stringify(savedSteenhoven.holeImages) !== JSON.stringify(STEENHOVEN_COURSE.holeImages)) {
      savedSteenhoven.holeImages = STEENHOVEN_COURSE.holeImages;
      added = true;
    }
    if (savedSteenhoven.localRules !== STEENHOVEN_COURSE.localRules) {
      savedSteenhoven.localRules = STEENHOVEN_COURSE.localRules;
      added = true;
    }
  }
  const savedFalnuee = courses.find(course => course.id === FALNUEE_COURSE.id);
  if (savedFalnuee) {
    if (JSON.stringify(savedFalnuee.holeImages) !== JSON.stringify(FALNUEE_COURSE.holeImages)) {
      savedFalnuee.holeImages = FALNUEE_COURSE.holeImages;
      added = true;
    }
    if (savedFalnuee.localRules !== FALNUEE_COURSE.localRules) {
      savedFalnuee.localRules = FALNUEE_COURSE.localRules;
      added = true;
    }
  }
  const savedBawette = courses.find(course => course.id === BAWETTE_COURSE.id);
  if (savedBawette) {
    if (JSON.stringify(savedBawette.holeImages) !== JSON.stringify(BAWETTE_COURSE.holeImages)) {
      savedBawette.holeImages = BAWETTE_COURSE.holeImages;
      added = true;
    }
    if (savedBawette.localRules !== BAWETTE_COURSE.localRules) {
      savedBawette.localRules = BAWETTE_COURSE.localRules;
      added = true;
    }
  }
  const savedMarache = courses.find(course => course.id === MARACHE_COURSE.id);
  if (savedMarache) {
    if (JSON.stringify(savedMarache.holeImages) !== JSON.stringify(MARACHE_COURSE.holeImages)) {
      savedMarache.holeImages = MARACHE_COURSE.holeImages;
      added = true;
    }
    if (savedMarache.localRules !== MARACHE_COURSE.localRules) {
      savedMarache.localRules = MARACHE_COURSE.localRules;
      added = true;
    }
  }
  const savedLion = courses.find(course => course.id === LION_COURSE.id);
  if (savedLion) {
    if (JSON.stringify(savedLion.holeImages) !== JSON.stringify(LION_COURSE.holeImages)) {
      savedLion.holeImages = LION_COURSE.holeImages;
      added = true;
    }
  }
  const savedPierpont = courses.find(course => course.id === PIERPONT_COURSE.id);
  if (savedPierpont) {
    if (JSON.stringify(savedPierpont.holeImages) !== JSON.stringify(PIERPONT_COURSE.holeImages)) {
      savedPierpont.holeImages = PIERPONT_COURSE.holeImages;
      added = true;
    }
  }
  const savedNgb = courses.find(course => course.id === NGB_COURSE.id);
  if (savedNgb) {
    if (JSON.stringify(savedNgb.holeImages) !== JSON.stringify(NGB_COURSE.holeImages)) {
      savedNgb.holeImages = NGB_COURSE.holeImages;
      added = true;
    }
  }
  const savedLln = courses.find(course => course.id === LLN_COURSE.id);
  if (savedLln) {
    if (JSON.stringify(savedLln.holeImages) !== JSON.stringify(LLN_COURSE.holeImages)) {
      savedLln.holeImages = LLN_COURSE.holeImages;
      added = true;
    }
    if (savedLln.localRules !== LLN_COURSE.localRules) {
      savedLln.localRules = LLN_COURSE.localRules;
      added = true;
    }
  }
  const savedZoute = courses.find(course => course.id === ZOUTE_COURSE.id);
  if (savedZoute) {
    if (JSON.stringify(savedZoute.holeImages) !== JSON.stringify(ZOUTE_COURSE.holeImages)) {
      savedZoute.holeImages = ZOUTE_COURSE.holeImages;
      added = true;
    }
    if (savedZoute.localRules !== ZOUTE_COURSE.localRules) {
      savedZoute.localRules = ZOUTE_COURSE.localRules;
      added = true;
    }
    ZOUTE_COURSE.tees.forEach(sourceTee => {
      const savedTee = savedZoute.tees?.find(tee => tee.colour === sourceTee.colour);
      if (!savedTee) return;
      ['ratingMen', 'slopeMen', 'ratingLadies', 'slopeLadies'].forEach(field => {
        if (savedTee[field] !== sourceTee[field]) {
          savedTee[field] = sourceTee[field];
          added = true;
        }
      });
    });
  }
  const savedRogc = courses.find(course => course.id === ROGC_COURSE.id);
  if (savedRogc) {
    if (JSON.stringify(savedRogc.holeImages) !== JSON.stringify(ROGC_COURSE.holeImages)) {
      savedRogc.holeImages = ROGC_COURSE.holeImages;
      added = true;
    }
    if (savedRogc.localRules !== ROGC_COURSE.localRules) {
      savedRogc.localRules = ROGC_COURSE.localRules;
      added = true;
    }
    ROGC_COURSE.tees.forEach(sourceTee => {
      const savedTee = savedRogc.tees?.find(tee => tee.colour === sourceTee.colour);
      if (!savedTee) return;
      ['ratingMen', 'slopeMen', 'ratingLadies', 'slopeLadies'].forEach(field => {
        if (savedTee[field] !== sourceTee[field]) {
          savedTee[field] = sourceTee[field];
          added = true;
        }
      });
    });
  }
  const savedMillennium = courses.find(course => course.id === MILLENNIUM_COURSE.id);
  if (savedMillennium) {
    if (JSON.stringify(savedMillennium.holeImages) !== JSON.stringify(MILLENNIUM_COURSE.holeImages)) {
      savedMillennium.holeImages = MILLENNIUM_COURSE.holeImages;
      added = true;
    }
    if (savedMillennium.localRules !== MILLENNIUM_COURSE.localRules) {
      savedMillennium.localRules = MILLENNIUM_COURSE.localRules;
      added = true;
    }
    MILLENNIUM_COURSE.tees.forEach(sourceTee => {
      const savedTee = savedMillennium.tees?.find(tee => tee.colour === sourceTee.colour);
      if (!savedTee) return;
      ['ratingMen', 'slopeMen', 'ratingLadies', 'slopeLadies'].forEach(field => {
        if (savedTee[field] !== sourceTee[field]) {
          savedTee[field] = sourceTee[field];
          added = true;
        }
      });
    });
  }
  // Keep the Hainaut combinations' local rules and ratings in step for anyone
  // who already has them saved.
  HAINAUT_COURSES.forEach(source => {
    const saved = courses.find(course => course.id === source.id);
    if (!saved) return;
    if (saved.localRules !== source.localRules) {
      saved.localRules = source.localRules;
      added = true;
    }
    source.tees.forEach(sourceTee => {
      const savedTee = saved.tees?.find(tee => tee.colour === sourceTee.colour);
      if (!savedTee) return;
      ['ratingMen', 'slopeMen', 'ratingLadies', 'slopeLadies'].forEach(field => {
        if (savedTee[field] !== sourceTee[field]) {
          savedTee[field] = sourceTee[field];
          added = true;
        }
      });
    });
  });
  // The Royal Zoute Executive course was withdrawn -- drop it from saved lists
  // so it disappears for anyone who already had it stored.
  const zouteExecIndex = courses.findIndex(course => course.id === 'royal-zoute-executive');
  if (zouteExecIndex !== -1) {
    courses.splice(zouteExecIndex, 1);
    added = true;
  }
  if (added) saveStorage();
  // A finished round whose 23:59 Belgian deadline passed while the app was closed
  // empties its group on this launch instead.
  runDueDeferredPartnerClear();
  startPartnerClearWatch();
  renderCourseSelector();
  buildManualHolesGrid();
  initServiceWorkerUpdates().catch(()=>{});
  // A round left running when the app was closed reopens on its own hole rather
  // than on the course list.
  restoreActiveRound();
  // The round that came back may predate the course-list lock, so it is derived
  // here rather than left unlocked for the rest of the day. The home page was
  // already drawn by then, so it is drawn again with the rest of the list dimmed.
  if (reassertRoundLock(true)) renderCourseSelector();
  // Holes entered while there was no signal are still sitting on the phone from
  // the last session, so the backup picks up where it stopped -- without waiting
  // for the round to reconnect first.
  startScoreFlushWatch();
  if (activeRoundCode) setTimeout(() => resumeActiveRound(), 0);
}

function loadStorage() {
  try {
    courses = JSON.parse(localStorage.getItem('ec_courses') || '[]');
    scores = JSON.parse(localStorage.getItem('ec_scores') || '{}');
    bag = JSON.parse(localStorage.getItem('ec_bag') || '{}');
    localStorage.removeItem('ec_apikey');
    localStorage.removeItem('ec_pins');
    player = JSON.parse(localStorage.getItem('ec_player') || '{"name":"","handicap":null,"gender":"male"}');
    if (!player.gender) player.gender = 'male';
    roundPartners = JSON.parse(localStorage.getItem('ec_partners') || '[]');
    manualMarkerAssignments = JSON.parse(localStorage.getItem('ec_manual_marker_assignments') || '{}') || {};
    verifyAgreements = JSON.parse(localStorage.getItem('ec_verify_agreements') || '{}') || {};
    verifyCorrections = JSON.parse(localStorage.getItem('ec_verify_corrections') || '{}') || {};
    verifyAutoApplied = JSON.parse(localStorage.getItem('ec_verify_auto_applied') || '{}') || {};
    // Only load stored credentials if hard-coded ones are empty
    const storedUrl = localStorage.getItem('ec_sb_url');
    const storedKey = localStorage.getItem('ec_sb_key');
    if (!supabaseUrl && storedUrl) supabaseUrl = storedUrl;
    if (!supabaseKey && storedKey) supabaseKey = storedKey;
    activeRoundCode = localStorage.getItem('ec_round_code') || '';
    // Automatic clubhouse updates carry on across an app restart, but only for the
    // round they were switched on for.
    verifyLiveSync = !!activeRoundCode &&
      localStorage.getItem('ec_verify_live_round') === activeRoundCode;
  } catch(e) {}
}

function saveStorage() {
  localStorage.setItem('ec_courses', JSON.stringify(courses));
  localStorage.setItem('ec_scores', JSON.stringify(scores));
  localStorage.setItem('ec_bag', JSON.stringify(bag));
  localStorage.setItem('ec_player', JSON.stringify(player));
  localStorage.setItem('ec_partners', JSON.stringify(roundPartners));
  localStorage.setItem('ec_manual_marker_assignments', JSON.stringify(manualMarkerAssignments));
}

// --------------------------------------------------
//  ROUND IN PROGRESS -- SURVIVING AN APP CLOSE
// --------------------------------------------------
//
//  A round is played over four hours or more, and phones close apps in the
//  middle of it: swiped away by mistake, or dropped by the OS while the app sits
//  in the background behind the camera or a phone call. Course, tee and hole
//  position only ever lived in memory, so every one of those closures sent the
//  player back to the 25-course list to search and re-pick their tee.
//
//  This block writes the same three things to the phone on every change, and the
//  launch path below reads them back so the app reopens exactly where the round
//  was left. The record lives until the round finishes -- the card is signed and
//  sent, the scores are reset, or local data is cleared -- and it is ignored once
//  the date has rolled over, so an abandoned round never captures a new day.
const ACTIVE_ROUND_KEY = 'ec_active_round';
// Set once a round is finished or wiped: the course stays on screen after the
// card is sent, so without this the next background event would write the round
// straight back and reopen a round that is already over.
let roundResumeDisabled = false;

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

// `screen` records where the player actually was: someone who walked back out to
// the course list on purpose should reopen there, not be pushed into the round.
function saveActiveRoundState(screen) {
  if (!activeCourse || roundResumeDisabled) return;
  try {
    localStorage.setItem(ACTIVE_ROUND_KEY, JSON.stringify({
      courseId: activeCourse._courseId || activeCourse.id,
      teeIdx: activeCourse._teeIdx,
      teeColour: activeCourse.tee,
      currentHole,
      roundDate: currentRoundDate,
      screen: screen || 'app'
    }));
  } catch (e) {}
}

function loadActiveRoundState() {
  try {
    const saved = JSON.parse(localStorage.getItem(ACTIVE_ROUND_KEY) || 'null');
    if (!saved || !saved.courseId) return null;
    // Yesterday's unfinished round must not hijack today's launch.
    if (saved.roundDate !== todayISO()) {
      localStorage.removeItem(ACTIVE_ROUND_KEY);
      return null;
    }
    return saved;
  } catch (e) { return null; }
}

function clearActiveRoundState() {
  roundResumeDisabled = true;
  try { localStorage.removeItem(ACTIVE_ROUND_KEY); } catch (e) {}
}

// --------------------------------------------------
//  A CARD THAT HAS BEEN SENT STAYS SENT
//
//  roundResumeDisabled above is the "this round is over" switch, and everything
//  the home page says about a live round reads it: the 📝 Back to your card
//  banner under the profile, the 📝 Round in progress chip on the course card,
//  the tee lock, and the prompt on the way out of the scorecard.
//
//  It only ever lived in memory, though, and the round it describes lives on the
//  phone. So the moment anything put the course back into activeCourse -- the
//  player tapping their course to look at the card they had just sent, or the
//  app being reopened and the course tapped again -- launchCourse set the switch
//  back to false and the home page went back to announcing a round that had been
//  signed, emailed and submitted hours earlier.
//
//  The finish is written to the phone instead, against the course, tee and day
//  it belongs to. Reopening that card is then just reading it; only tomorrow, or
//  another tee, is a new round. Yesterday's finishes are dropped on read, so the
//  record never grows and never suppresses a round that is genuinely new.
// --------------------------------------------------
const FINISHED_ROUNDS_KEY = 'ec_finished_rounds';

function finishedRoundKey(courseId, teeColour, date) {
  return [courseId, teeColour, date].join('|');
}

function readFinishedRounds() {
  try {
    const saved = JSON.parse(localStorage.getItem(FINISHED_ROUNDS_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter(k => typeof k === 'string' && k.endsWith('|' + todayISO()));
  } catch (e) { return []; }
}

// Called as the card is sent, while activeCourse still describes the round it
// belongs to.
function markRoundFinished() {
  if (!activeCourse) return;
  const key = finishedRoundKey(
    activeCourse._courseId || activeCourse.id, activeCourse.tee, currentRoundDate);
  const kept = readFinishedRounds();
  if (!kept.includes(key)) kept.push(key);
  try { localStorage.setItem(FINISHED_ROUNDS_KEY, JSON.stringify(kept)); } catch (e) {}
}

function roundFinishedFor(courseId, teeColour, date) {
  return readFinishedRounds().includes(finishedRoundKey(courseId, teeColour, date));
}

function clearFinishedRounds() {
  try { localStorage.removeItem(FINISHED_ROUNDS_KEY); } catch (e) {}
}

// --------------------------------------------------
//  ONE ROUND AT A TIME -- THE REST OF THE LIST GOES QUIET
//
//  A round is committed the moment the group is settled: an invite number is
//  started or joined, or the playing partners are entered by hand. From then on
//  the only course that matters is the one being played, and every other card on
//  the home page is a way to lose the round -- a mis-tap on a neighbouring name
//  opened a second course, moved activeCourse onto it and left the card being
//  kept behind a course the player then had to find again.
//
//  So the committed round is written to the phone, against the course, tee and
//  day it belongs to, and the home page dims and disables every other course
//  until it ends. It is only ever read from localStorage, never from the round
//  sync, so it holds for the whole four hours whether or not there is a signal --
//  the lock goes on out of range and comes off out of range.
//
//  It comes off exactly where the round ends: the card being signed and sent, or
//  the ✕ on the home-page banner ("this round is over"). Both of those record the
//  finish, so the checks below lift the lock even if the record of the round
//  itself somehow outlived them.
// --------------------------------------------------
const ROUND_LOCK_KEY = 'ec_round_lock';

// reason is 'sync' for an invite number and 'partners' for names typed in, so
// clearing the group back to solo can release a lock it was the one to set
// without touching one a live invite is holding.
function lockRoundToCourse(reason) {
  if (!activeCourse) return;
  const courseId = activeCourse._courseId || activeCourse.id;
  // A card already signed and sent today is not a round to lock the list for.
  if (roundFinishedFor(courseId, activeCourse.tee, currentRoundDate)) return;
  try {
    localStorage.setItem(ROUND_LOCK_KEY, JSON.stringify({
      courseId,
      courseName: activeCourse.name || '',
      teeColour: activeCourse.tee,
      roundDate: currentRoundDate,
      reason: reason || 'round'
    }));
  } catch (e) {}
}

function clearRoundLock() {
  try { localStorage.removeItem(ROUND_LOCK_KEY); } catch (e) {}
}

// Every lift condition lives here, so no route can leave the home page locked
// with nothing on it to unlock: yesterday's round, a finished card, a course that
// has since been deleted, or a round the phone no longer has anything to return
// to all drop the lock on the next read.
function readRoundLock() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(ROUND_LOCK_KEY) || 'null');
  } catch (e) { return null; }
  if (!saved || !saved.courseId) return null;
  if (saved.roundDate !== todayISO()) { clearRoundLock(); return null; }
  if (roundFinishedFor(saved.courseId, saved.teeColour, saved.roundDate)) { clearRoundLock(); return null; }
  // No round left on the phone means no 📝 banner and no ✕ to close it with.
  if (!loadActiveRoundState()) { clearRoundLock(); return null; }
  if (!courses.some(c => c.id === saved.courseId)) { clearRoundLock(); return null; }
  return saved;
}

function roundLockReason() {
  const lock = readRoundLock();
  return lock ? lock.reason : '';
}

// The question each course card asks about itself.
function courseLockedOut(courseId) {
  const lock = readRoundLock();
  return !!lock && lock.courseId !== courseId;
}

// Run at launch and again whenever a course is opened, so a round that never got
// to write a lock still ends up with one: an invite number started from the home
// page before any course was picked, or a round that was already being played
// when this went in. Nothing is invented -- a card already sent today is refused
// by lockRoundToCourse().
//
// allowPartners is only for the launch call. The group is kept until 23:59 after a
// card is sent, so names alone must not lock a course opened to browse later the
// same evening; at launch a finished round has nothing left to reopen on, so
// activeCourse is still empty and the question never comes up.
function reassertRoundLock(allowPartners) {
  if (!activeCourse || readRoundLock()) return false;
  const reason = activeRoundCode
    ? 'sync'
    : (allowPartners && roundPartners.some(p => p && p.name) ? 'partners' : '');
  if (!reason) return false;
  lockRoundToCourse(reason);
  return !!readRoundLock();
}

// Said out loud when a dimmed card is tapped anyway -- with a glove on, a card
// that simply does nothing reads as a broken app, so it answers instead.
function courseLockedOutNotice() {
  const lock = readRoundLock();
  const where = lock && lock.courseName ? ' at ' + lock.courseName : '';
  toast('🔒 Round in progress' + where + ' — tap ✕ on the round banner when it is over.');
}

// The one answer to "is there a round live on this phone?", so the three things
// that announce one -- the 📝 banner, the course-card chip and the tee lock --
// can never disagree with each other. The switch in memory is the quick answer;
// the record written to the phone is what makes it stick, so a round that has
// been finished cannot be talked back into being live by any route that puts its
// course into activeCourse again.
function hasLiveRound() {
  if (!activeCourse || roundResumeDisabled) return false;
  return !roundFinishedFor(
    activeCourse._courseId || activeCourse.id, activeCourse.tee, currentRoundDate);
}

// --------------------------------------------------
//  ENDING A ROUND THAT IS NOT BEING SENT
//
//  Sending the card was the only thing that ever ended a round. Rounds end other
//  ways all the time -- rained off at the turn, walked in, the card sent from the
//  marker's phone instead of this one, or a course opened by mistake on the way
//  past. None of those left anything to say the round was over, so the home page
//  kept the 📝 banner and the Round in progress chip up, the tee stayed locked,
//  and every relaunch dropped the player back onto the scorecard -- for the rest
//  of the day, with nothing anywhere to tap to stop it.
//
//  This is that missing off switch. It records the finish exactly as sending the
//  card does, so the round stays ended when the card is reopened or the app is
//  restarted. Nothing is thrown away: the scores stay on the phone and the card
//  can still be opened from the course list and sent afterwards.
// --------------------------------------------------
function endLiveRound() {
  if (!hasLiveRound()) return false;
  markRoundFinished();
  clearActiveRoundState();
  // The round is over, so the rest of the course list comes back to life.
  clearRoundLock();
  renderCourseSelector();
  toast('⛳ Round ended — the scores stay on your card.');
  return true;
}

// The hole to open on when this course and tee are the ones already in progress.
// Re-entering the same round from the course list lands back on the hole being
// played rather than the 1st.
function savedHoleFor(courseId, teeColour) {
  const saved = loadActiveRoundState();
  if (!saved) return null;
  if (saved.courseId !== courseId || saved.teeColour !== teeColour) return null;
  return Number.isInteger(saved.currentHole) ? saved.currentHole : null;
}

// Called once at launch: puts the player straight back on the hole they were on.
function restoreActiveRound() {
  const saved = loadActiveRoundState();
  if (!saved) return false;
  const stored = courses.find(c => c.id === saved.courseId);
  if (!stored) { clearActiveRoundState(); return false; }
  const course = normaliseCourse(stored);
  // Match on tee colour first -- the saved index only holds if the course's tee
  // list has not changed underneath it since the round started.
  let teeIdx = course.tees.findIndex(t => t.colour === saved.teeColour);
  if (teeIdx === -1 && Number.isInteger(saved.teeIdx) && course.tees[saved.teeIdx]) {
    teeIdx = saved.teeIdx;
  }
  if (teeIdx === -1) { clearActiveRoundState(); return false; }
  // Keep the tee selector reachable from the back arrow, exactly as it would be
  // had the player just walked in through it.
  pendingTeeSelectCourse = course;
  // A player who walked out to the course list on purpose reopens there rather
  // than being pushed back onto the card -- but the round is still theirs, so it
  // is picked up all the same and simply left sitting behind the home page.
  //
  // Without this the round existed only as a record on the phone: nothing had
  // filled in the course, tee and hole that the 📝 Back to your card banner and
  // the Round in progress chip are drawn from, so both disappeared on every app
  // close and the only way back onto the card was to hunt the course out of the
  // 25-course list again. Picking the round up and then stepping back to the
  // list leaves the home page exactly as the player left it.
  if (saved.screen !== 'app') {
    try {
      launchCourse(course, teeIdx);
      goToSelector();
      return true;
    } catch (e) {
      return false;
    }
  }
  try {
    launchCourse(course, teeIdx);
    // Said out loud so the player can see the app came back to the right place
    // rather than wondering whether their card survived.
    setTimeout(() => toast('⛳ Back at hole ' + (currentHole + 1) + ' — ' + course.name), 0);
    return true;
  } catch (e) {
    return false;
  }
}

// --------------------------------------------------
//  COURSE SELECTOR
// --------------------------------------------------

// Normalise a course from old flat format to multi-tee format
function normaliseCourse(c) {
  if (c.tees && c.tees.length > 0) return c; // already multi-tee
  // Legacy flat format -- wrap the single tee
  return {
    id: c.id,
    name: c.name,
    tees: [{
      colour: c.tee || 'Unknown',
      totalMetres: c.totalMetres,
      par: c.par,
      rating: c.rating,
      slope: c.slope,
      holes: c.holes
    }]
  };
}

function getTeeColourName(tee) {
  if (tee.displayColour) return tee.displayColour;
  return /^\d+$/.test(String(tee.colour || '').trim()) ? '' : (tee.colour || '');
}

function getTeeNumber(tee) {
  if (tee.number) return String(tee.number);
  const legacyValue = String(tee.colour || '').trim();
  return /^\d+$/.test(legacyValue) ? legacyValue : '';
}

function getTeeDisplayLabel(tee) {
  return [getTeeNumber(tee), getTeeColourName(tee)].filter(Boolean).join(' ') || tee.colour || 'Unknown';
}

// Resolve the full tee label (e.g. "57 Yellow") from a stored tee value.
// Rounds and partners only persist the bare colour ("Yellow") or a legacy number,
// so look the tee up in the active course's full definition to recover its number
// and return the combined label. Falls back to the raw value when no match is found
// (or a full label was already passed in).
function teeFullLabel(teeColour) {
  const raw = String(teeColour == null ? '' : teeColour).trim();
  if (!raw) return raw;
  const fullCourse = activeCourse ? courses.find(c => c.id === activeCourse.id) : null;
  const tees = fullCourse ? (normaliseCourse(fullCourse).tees || []) : [];
  const lc = raw.toLowerCase();
  const match = tees.find(t =>
    String(t.colour || '').trim().toLowerCase() === lc ||
    getTeeColourName(t).toLowerCase() === lc ||
    getTeeDisplayLabel(t).toLowerCase() === lc);
  return match ? getTeeDisplayLabel(match) : raw;
}

function courseSearchInput(val) {
  courseSearchQuery = val;
  renderCourseList();
}

// --------------------------------------------------
//  GETTING BACK TO THE CARD FROM THE HOME PAGE
//
//  The two moves are a pair and need to read as one: 🏠 in the scorecard header
//  leaves the card for the home page, 📝 on the home page goes back to it. The
//  house had to stop meaning "back" the moment leaving stopped meaning "pick a
//  tee again", so the card gets an icon of its own rather than borrowing the
//  arrow. Returning never asks which tee -- it reopens the one the round is
//  being played off.
// --------------------------------------------------
function liveRoundCourse() {
  if (!hasLiveRound()) return null;
  const stored = courses.find(c => c.id === (activeCourse._courseId || activeCourse.id));
  return stored ? normaliseCourse(stored) : null;
}

function returnToScorecard() {
  const course = liveRoundCourse();
  if (!course) { toast('That round is no longer on this phone.'); return; }
  const teeIdx = Number.isInteger(activeCourse._teeIdx) ? activeCourse._teeIdx : 0;
  launchCourse(course, teeIdx);
}

// The banner at the top of the home page. Present only while a round is open, so
// the home page looks exactly as it always did the rest of the time. The ✕ beside
// it is how a round that is over without a card being sent gets closed -- without
// it the banner had no way of ever going away.
function liveRoundBannerHtml() {
  const course = liveRoundCourse();
  if (!course) return '';
  const teeLabel = activeCourse.teeTitle || teeFullLabel(activeCourse.tee);
  return `
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:14px;padding:12px 14px;background:var(--green-mid);border:1.5px solid var(--yellow);border-radius:12px;">
      <div onclick="returnToScorecard()" style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;cursor:pointer;">
        <div style="font-size:26px;line-height:1">📝</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:16px;font-weight:700;color:var(--yellow);">Back to your card</div>
          <div style="font-size:14px;color:var(--white);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Hole ${currentHole + 1} · ${course.name}${teeLabel ? ' · ' + teeLabel : ''}</div>
        </div>
        <div style="font-size:20px;color:var(--yellow);">›</div>
      </div>
      <button onclick="event.stopPropagation();openEndRoundModal();" aria-label="End this round"
        style="flex:0 0 auto;width:34px;height:34px;padding:0;background:transparent;border:1.5px solid var(--yellow);color:var(--yellow);border-radius:50%;font-size:16px;line-height:1;font-weight:700;cursor:pointer;">✕</button>
    </div>`;
}

// The ✕ asks first: ending the round is what stops the app reopening on this card
// for the rest of the day, so it should not happen on a mis-tap.
function openEndRoundModal() {
  const course = liveRoundCourse();
  const label = document.getElementById('end-round-course');
  if (label) {
    label.textContent = course
      ? course.name + ' — hole ' + (currentHole + 1) + '.'
      : 'This round.';
  }
  modalOpen('end-round-modal');
}

function closeEndRoundModal() {
  modalClose('end-round-modal');
}

function confirmEndRound() {
  modalClose('end-round-modal');
  // endLiveRound() redraws the home page itself, so the banner and the course-card
  // chip are both gone by the time the sheet has closed.
  if (!endLiveRound()) renderCourseSelector();
}

// The same off switch from the scorecard side: the player who has walked in and
// is not sending a card ends the round here rather than leaving it open behind
// them. Home first, so the redraw lands on a page that is on screen.
function endRoundFromScorecard() {
  modalClose('exit-scorecard-modal');
  goToSelector();
  endLiveRound();
}

function renderCourseSelector() {
  const container = document.getElementById('course-list-container');
  const displayName = player.name ? player.name : 'Tap to set up your profile';
  const displayHcp = (player.handicap !== null && player.handicap !== undefined && player.handicap !== '')
    ? 'HCP Index ' + player.handicap : 'No handicap index set';

  // Only rebuild the header + search once, then render the list separately
  container.innerHTML = `
    <div class="player-card" onclick="openPlayerModal()">
      <div class="player-avatar" style="background:none;padding:0"><img src="icon-192.png" style="width:48px;height:48px;border-radius:12px;" onerror="this.parentElement.textContent='⛳'"></div>
      <div class="player-info">
        <div class="player-name">${displayName}</div>
        <div class="player-hcp">${displayHcp}</div>
      </div>
      <div class="player-edit-icon">✏️</div>
    </div>
    ${liveRoundBannerHtml()}
    <div style="margin-bottom:14px;">
      <input id="course-search-input" type="search" placeholder="🔍  Search courses…"
        oninput="courseSearchInput(this.value)"
        value="${courseSearchQuery.replace(/"/g,'&quot;')}"
        style="width:100%;box-sizing:border-box;padding:12px 16px;background:var(--card);border:1.5px solid var(--green-light);border-radius:12px;color:var(--white);font-size:16px;outline:none;">
    </div>
    <div id="course-list-items"></div>
    <button class="add-course-btn" onclick="openAddCourse()">+ Add Course</button>`;

  // Draw the courses straight away so the first screen never waits on the network:
  // sbFetch has no timeout, so on a weak signal the results request can stay pending
  // for as long as the phone's own TCP timeout, and rendering only from .then() left
  // the list empty for that whole time. The results decide the per-course results
  // button, so a second render fills those in once they arrive.
  renderCourseList();
  getCoursesWithResultsToday().then(coursesWithResults => renderCourseList(coursesWithResults));
}

// No cache -- always fetch fresh from Supabase on each render
async function getCoursesWithResultsToday() {
  const result = new Set();
  if (!supabaseUrl || !supabaseKey) return result;
  const today = new Date().toISOString().slice(0, 10);
  const competitionName = localStorage.getItem('ec_competition_name') || 'IGC';
  try {
    const data = await sbFetch(
      'competition_results?round_date=eq.' + today +
      '&competition_name=eq.' + encodeURIComponent(competitionName) +
      '&gross_score=not.is.null&select=course'
    );
    if (data && data.length > 0) {
      data.forEach(r => { if (r.course) result.add(r.course); });
    }
  } catch(e) {}
  return result;
}


function renderCourseList(coursesWithResults) {
  // coursesWithResults is a Set of course names with results today
  // If not passed, show no results buttons (safe default)
  const withResults = coursesWithResults instanceof Set ? coursesWithResults : new Set();
  const el = document.getElementById('course-list-items');
  if (!el) return;
  const q = courseSearchQuery.toLowerCase().trim();
  const filtered = q ? courses.filter(c => normaliseCourse(c).name.toLowerCase().includes(q)) : courses;

  if (filtered.length === 0 && q) {
    el.innerHTML = '<div style="text-align:center;padding:30px 20px;color:var(--grey);font-size:16px;">No courses matching "<strong style="color:var(--white)">' + q + '</strong>"</div>';
    return;
  }

  let html = '';
  // Read once for the whole list rather than per card: the answer is the same for
  // every one of them, and it comes off the phone, so the list draws the same in
  // range and out of it.
  const roundLock = readRoundLock();
  filtered.forEach((rawCourse) => {
    const realIdx = courses.indexOf(rawCourse);
    const c = normaliseCourse(rawCourse);
    const firstTee = c.tees[0] || {};
    const teeCount = c.tees.length;
    const teeColours = c.tees.map(getTeeDisplayLabel).join(', ');
    const { rating: fRating, slope: fSlope } = getTeeRatingSlope(firstTee, player.gender);
    const courseHcp = calcCourseHandicap(player.handicap, fSlope, fRating, firstTee.par);
    const hcpLabel = courseHcp !== null ? 'Course HCP ' + courseHcp : 'Set HCP index in profile';
    // Every course except the one being played is out of bounds while a round is
    // committed. The card is dimmed and inert -- no tee list, no editing, nothing
    // that could move the round onto it -- and says why.
    const lockedOut = !!roundLock && roundLock.courseId !== c.id;
    const hasLocalRules = !!(rawCourse.localRules);
    const localRulesBtn = (hasLocalRules && !lockedOut)
      ? `<button onclick="event.stopPropagation();openLocalRules('${c.id.replace(/'/g,"\\'")}');"
          style="margin-top:6px;width:100%;padding:7px;background:var(--card);border:1.5px solid #60a5fa;color:#60a5fa;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;">
          📋 Local Rules
         </button>`
      : '';
    const hasResults = withResults.has(c.name);
    const resultsBtn = (hasResults && !lockedOut)
      ? `<button onclick="event.stopPropagation();openResultsForCourse('${c.name.replace(/'/g, "\\'")}');"
          style="margin-top:8px;width:100%;padding:8px;background:var(--card);border:1.5px solid var(--yellow);color:var(--yellow);border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;">
          📊 View Results
         </button>`
      : '';
    const isUploaded = c.id.startsWith('course-');
    // The course whose card is open is labelled with the scorecard icon, so the
    // tap that returns to a round in progress is never mistaken for one that
    // starts a new one.
    const isLiveRound = !!(hasLiveRound() &&
      (activeCourse._courseId || activeCourse.id) === c.id);
    const liveChip = isLiveRound
      ? `<span class="cc-tee" style="background:var(--yellow);color:#0f2409;font-weight:700;">📝 Round in progress — tap to return</span>`
      : '';
    const lockChip = lockedOut
      ? `<div class="cc-meta" style="color:var(--grey);margin-top:8px;">🔒 Locked — round in progress${roundLock.courseName ? ' at ' + roundLock.courseName : ''}</div>`
      : '';
    html += `
    <div class="course-card${lockedOut ? ' locked-out' : ''}" onclick="${lockedOut ? 'courseLockedOutNotice()' : `selectCourse(${realIdx})`}">
      ${lockedOut ? '' : `<div class="cc-actions">
        <button class="icon-btn" onclick="event.stopPropagation();openEditTeeModal('${c.id}')">✏️</button>
        ${isUploaded ? `<button class="icon-btn" onclick="event.stopPropagation();deleteCourse(${realIdx})">🗑️</button>` : ''}
      </div>`}
      <div class="cc-name">${c.name}</div>
      <div class="cc-meta">Par ${firstTee.par} · ${firstTee.totalMetres}m${fRating ? ' · CR ' + fRating : ''}${fSlope ? ' · Slope ' + fSlope : ''}</div>
      <span class="cc-tee tee-other" style="background:var(--green-mid);color:var(--white)">${teeCount} Tee${teeCount>1?'s':''}: ${teeColours}</span>
      ${liveChip}
      ${lockChip}
      ${localRulesBtn}
      ${resultsBtn}
    </div>`;
  });
  el.innerHTML = html;
}

// --------------------------------------------------

function selectCourse(idx) {
  const raw = courses[idx];
  const course = normaliseCourse(raw);
  // Last line of defence for the committed round: the dimmed cards do not call
  // this, but the join flow and anything else that opens a course by index does,
  // and none of them may move the round onto a different course.
  if (courseLockedOut(course.id)) { courseLockedOutNotice(); return; }
  // Already playing this course: go back to the card being kept rather than
  // offering the tee list again. The tee is settled for the round.
  if (teeLockedFor(course.id)) {
    const lockedIdx = Number.isInteger(activeCourse._teeIdx) ? activeCourse._teeIdx : 0;
    launchCourse(course, lockedIdx);
    return;
  }
  if (course.tees.length === 1) {
    // Only one tee -- skip the selector, go straight in
    launchCourse(course, 0);
  } else {
    // Multiple tees -- show tee selector
    showTeeSelector(course);
  }
}

function showTeeSelector(course) {
  document.getElementById('tee-screen-course-name').textContent = course.name;
  const container = document.getElementById('tee-list-container');
  // With a round under way on this course the tee is settled: the other tees are
  // still listed (so the card reads the same as always) but they cannot be
  // tapped, and only the one being played leads back to the scorecard.
  const locked = teeLockedFor(course.id);
  const lockedIdx = locked && Number.isInteger(activeCourse._teeIdx) ? activeCourse._teeIdx : -1;
  const swatchColors = {
    yellow:'#FACC15', white:'#f1f5f9', red:'#ef4444', blue:'#3b82f6',
    black:'#1f2937', orange:'#f97316', green:'#22c55e', pink:'#ec4899',
    gold:'#ca8a04', silver:'#94a3b8'
  };
  let html = '';
  let visibleCount = 0;
  course.tees.forEach((tee, i) => {
    // For female players: skip tees that have no ladies CR/Slope set
    if (player.gender === 'female') {
      const hasLadies = (tee.ratingLadies || tee.slopeLadies);
      if (!hasLadies) return; // skip this tee
    }
    visibleCount++;

    const colourName = getTeeColourName(tee);
    const teeNumber = getTeeNumber(tee);
    const key = colourName.toLowerCase().split(' ')[0];
    const swatch = swatchColors[key] || '#64748b';
    const textColor = ['white','yellow','silver','gold'].includes(key) ? '#000' : '#fff';
    const swatchLabel = teeNumber || colourName[0]?.toUpperCase() || '?';
    const swatchFontSize = teeNumber ? (teeNumber.length > 2 ? '11px' : '14px') : '18px';
    const { rating, slope } = getTeeRatingSlope(tee, player.gender);
    const courseHcp = calcCourseHandicap(player.handicap, slope, rating, tee.par);
    const hcpText = courseHcp !== null ? `Course Playing HCP: ${courseHcp}` : '';
    const ratingText = rating ? `CR ${rating} · Slope ${slope}` : '';
    const isLockedOut = locked && i !== lockedIdx;
    const cardStyle = isLockedOut ? ' style="opacity:0.45;cursor:not-allowed"' : '';
    const statusLine = !locked ? ''
      : (isLockedOut
        ? '<div class="tee-meta" style="color:var(--grey)">🔒 Locked — round in progress</div>'
        : '<div class="tee-meta" style="color:var(--yellow)">⛳ Round in progress — tap to return to your card</div>');
    html += `
    <div class="tee-card"${cardStyle} onclick="selectTeeByIndex(${i})">
      <div class="tee-swatch" style="background:${swatch};color:${textColor};border:2px solid rgba(255,255,255,0.3);font-size:${swatchFontSize};font-weight:800">${swatchLabel}</div>
      <div class="tee-info">
        <div class="tee-colour-label">${getTeeDisplayLabel(tee)} Tees</div>
        <div class="tee-meta">Par ${tee.par} · ${tee.totalMetres}m${ratingText ? ' · ' + ratingText : ''}</div>
        ${hcpText ? `<div class="tee-hcp-chip">⛳ ${hcpText}</div>` : ''}
        ${statusLine}
      </div>
    </div>`;
  });

  if (locked) {
    html += `<div style="margin-top:14px;padding:12px 14px;background:var(--card);border:1.5px solid var(--grey-dark);border-radius:12px;color:var(--grey);font-size:14px;line-height:1.5;">
      🔒 The tee is fixed once scores are on the card, so the strokes given on each
      hole stay the ones the round was played off. Picked the wrong tee? The marker
      changes it in <strong>Playing Partners</strong> at the end of the round — the
      scores already entered are kept.
    </div>`;
  }

  // If no tees are available for this gender, show a helpful message
  if (visibleCount === 0) {
    html = `<div style="text-align:center;padding:40px 20px;color:var(--grey);">
      <div style="font-size:36px;margin-bottom:12px;">⛳</div>
      <div style="font-size:16px;font-weight:600;color:var(--white);margin-bottom:8px;">No tees available</div>
      <div style="font-size:15px;line-height:1.5;">No ladies' Course Rating and Slope have been set for this course yet.<br><br>
      Tap ← to go back, then tap ✏️ on the course card to add ladies' CR and Slope values for each tee.</div>
    </div>`;
  }
  container.innerHTML = html;
  pendingTeeSelectCourse = course;
  document.getElementById('screen-selector').classList.remove('active');
  document.getElementById('screen-app').classList.remove('active');
  document.getElementById('screen-tee').classList.add('active');
}

let pendingTeeSelectCourse = null;

// Called from onclick -- looks up pendingTeeSelectCourse internally so it doesn't
// need to be passed through the HTML string (which fails inside the IIFE scope)
function selectTeeByIndex(teeIdx) {
  if (!pendingTeeSelectCourse) { toast('Error: no course selected'); return; }
  // Tapping a different tee mid-round is nearly always a mis-tap. The one being
  // played is still live and takes the player back to their card.
  if (teeLockedFor(pendingTeeSelectCourse.id) && teeIdx !== activeCourse._teeIdx) {
    toast('🔒 Tee locked — the marker can correct it in Playing Partners at the end of the round.');
    return;
  }
  launchCourse(pendingTeeSelectCourse, teeIdx);
}

function launchCourse(course, teeIdx) {
  // Last line of defence, whatever route got here: a round with scores on it is
  // played off the tee it started on.
  if (teeLockedFor(course.id) && Number.isInteger(activeCourse._teeIdx) && teeIdx !== activeCourse._teeIdx) {
    teeIdx = activeCourse._teeIdx;
  }
  const tee = course.tees[teeIdx];
  if (!tee) { toast('Tee not found'); return; }
  // The back arrow rebuilds the tee list from this, so it has to track the course
  // actually being played -- not whichever course was last opened in the selector.
  pendingTeeSelectCourse = course;
  const { rating, slope } = getTeeRatingSlope(tee, player.gender);
  const previousCourseId = activeCourse ? activeCourse.id : null;
  activeCourse = {
    id: course.id,
    name: course.name,
    tee: tee.colour,
    teeTitle: getTeeDisplayLabel(tee),
    totalMetres: tee.totalMetres,
    par: tee.par,
    rating,   // gender-resolved
    slope,    // gender-resolved
    // Keep all gender variants for tee editor
    ratingMen: tee.ratingMen ?? tee.rating ?? null,
    slopeMen:  tee.slopeMen  ?? tee.slope  ?? null,
    ratingLadies: tee.ratingLadies ?? null,
    slopeLadies:  tee.slopeLadies  ?? null,
    holes: tee.holes,
    _teeIdx: teeIdx,
    _courseId: course.id
  };
  // Picking up a round already under way on this course and tee reopens on the
  // hole it was left on; anything else is a fresh round starting at the 1st.
  const resumeHole = savedHoleFor(course.id, tee.colour);
  currentHole = (resumeHole !== null && resumeHole >= 0 && resumeHole < tee.holes.length)
    ? resumeHole : 0;
  currentRoundDate = new Date().toISOString().slice(0,10);
  const scoreKey = activeCourse.id + '_' + tee.colour;
  if (!scores[scoreKey]) scores[scoreKey] = {};
  if (!scores[scoreKey][currentRoundDate]) {
    scores[scoreKey][currentRoundDate] = new Array(tee.holes.length).fill(null);
  }
  activeCourse._scoreKey = scoreKey;
  // Only clear sync-added partners when switching to a genuinely different course
  if (previousCourseId && previousCourseId !== course.id) {
    roundPartners = roundPartners.filter(p => !p._fromSync);
  }
  // Initialise partner score arrays for this round
  roundPartners.forEach((_, pi) => {
    const pKey = partnerScoreKey(roundPartners[pi], pi, activeCourse);
    if (!scores[pKey]) scores[pKey] = {};
    if (!scores[pKey][currentRoundDate]) {
      scores[pKey][currentRoundDate] = new Array(tee.holes.length).fill(null);
    }
  });

  restoreManualMarkerAssignment();

  document.getElementById('screen-tee').classList.remove('active');
  document.getElementById('screen-selector').classList.remove('active');
  document.getElementById('screen-app').classList.add('active');
  // Starting or re-entering a course is a live round again -- unless this exact
  // card has already been signed and sent today, in which case opening it is
  // reading a finished round, not resuming one, and the home page must stay
  // quiet about it.
  roundResumeDisabled = roundFinishedFor(course.id, tee.colour, currentRoundDate);
  saveActiveRoundState('app');
  // An invite number started from the home page had no course to settle on yet.
  // This is that course, so the rest of the list steps back now instead.
  reassertRoundLock();
  updateHeader();
  renderHoleStrip();
  renderHoleTab();
  updateCaddieApiSection();
  initBluetoothHeadsetSupport();
  chatHistory = [];
  document.getElementById('chat-messages').innerHTML = `<div class="msg system">On the ${getTeeDisplayLabel(tee)} tees at ${course.name}. ${caddieInviteLine()}</div>`;
}

function goToSelector() {
  document.getElementById('screen-app').classList.remove('active');
  document.getElementById('screen-tee').classList.remove('active');
  document.getElementById('screen-selector').classList.add('active');
  // Walking back out here is deliberate, so a later restart reopens on the list
  // -- the round itself is still remembered and re-entering it resumes the hole.
  saveActiveRoundState('selector');
  renderCourseSelector();
}

// --------------------------------------------------
//  LEAVING THE SCORECARD
//
//  The back arrow sits next to the hole strip, which is a target players hit by
//  accident with a glove on. Two things used to go wrong when they did.
//
//  First, it dropped them out of the round with no warning. Second -- and this is
//  what left the tee screen blank -- it only toggled the CSS classes. The tee list
//  is built by showTeeSelector(), so if the player never walked in through the tee
//  screen this session (the usual case after the app was closed mid-round and
//  reopened straight onto the scorecard) the list had never been filled in, and
//  the back arrow revealed an empty screen. Recovering meant going out to the
//  course list and picking the course and tee all over again.
//
//  So once a round is under way the answers are stay, or go out to the home page:
//  the tee itself is fixed for the round. That is deliberate. Scores are filed
//  under course + tee, and the stroke allocation comes from that tee's CR and
//  Slope, so switching tee mid-round would either strand the holes already
//  entered or silently re-score them against a different handicap. A tee picked
//  by mistake is fixed the other way round -- by the marker, in Playing Partners,
//  at the end of the round, where changing it keeps every score already entered.
//  Before the first score is entered nothing is at stake, so backing out then
//  still goes straight to the tee list.
// --------------------------------------------------

// True once the round is genuinely under way -- a score is in, or the player has
// moved off the 1st. Opening a course and immediately backing out is not worth a
// confirmation prompt.
//
// A card that has been signed and sent is finished, not under way. The scores
// stay on the phone for the rest of the day, so without this check every one of
// them still read as a live round: leaving asked whether to abandon it, the tee
// stayed locked, and the tee list and course card both offered a way back into a
// round that was already over.
function roundHasStarted() {
  if (!hasLiveRound()) return false;
  if (currentHole > 0) return true;
  const keys = [activeCourse._scoreKey || activeCourse.id];
  roundPartners.forEach((p, i) => keys.push(partnerScoreKey(p, i, activeCourse)));
  return keys.some(key =>
    ((scores[key] || {})[currentRoundDate] || []).some(v => v !== null && v !== undefined)
  );
}

// The house in the scorecard header. Asks first when a round is in progress.
function goToTeeSelector() {
  // Nothing left to leave: the card has been sent (or the round wiped), so the
  // house goes straight home rather than asking about a round that is over, and
  // never by way of a tee choice for a round nobody is about to play.
  if (!hasLiveRound()) { goToSelector(); return; }
  if (roundHasStarted()) {
    const label = document.getElementById('exit-scorecard-hole');
    if (label) {
      label.textContent = 'You are on hole ' + (currentHole + 1) +
        (activeCourse?.name ? ' at ' + activeCourse.name : '') + '.';
    }
    modalOpen('exit-scorecard-modal');
    return;
  }
  exitToTeeSelector();
}

function closeExitScorecardModal() {
  modalClose('exit-scorecard-modal');
}

// "Go to the home page" on the confirmation sheet. The round is left exactly as
// it stands -- saveActiveRoundState() inside goToSelector() records the hole, so
// tapping the course again drops straight back onto it.
function confirmExitScorecard() {
  modalClose('exit-scorecard-modal');
  goToSelector();
}

// Does the actual leaving before any score is entered. Rebuilding the tee list
// here is what stops the tee screen coming up blank.
function exitToTeeSelector() {
  if (pendingTeeSelectCourse && pendingTeeSelectCourse.tees.length > 1) {
    showTeeSelector(pendingTeeSelectCourse);
    saveActiveRoundState('tee');
  } else {
    goToSelector();
  }
}

// The tee is locked to whatever the round started on, so this answers "is this
// course the one already being played, with scores on it?" Everything that can
// open a tee -- the course card, the tee list, launchCourse itself -- checks it.
function teeLockedFor(courseId) {
  if (!activeCourse || activeCourse.id !== courseId) return false;
  return roundHasStarted();
}

function deleteCourse(idx) {
  if (!confirm('Delete this course?')) return;
  courses.splice(idx, 1);
  saveStorage();
  renderCourseSelector();
}

function editCourse(idx) {
  // For simplicity, open manual entry pre-filled
  // (full edit flow would require more state)
  toast('Editing: delete and re-add to update');
}

// --------------------------------------------------
//  COURSE HANDICAP (auto-calculated)
// --------------------------------------------------
// Get the correct CR and Slope for a tee based on player gender.
// Supports new format (ratingMen/slopeMen/ratingLadies/slopeLadies)
// and falls back to old flat rating/slope for backward compatibility.
function getTeeRatingSlope(tee, gender) {
  const isMale = !gender || gender === 'male';
  if (isMale) {
    return {
      rating: tee.ratingMen ?? tee.rating ?? null,
      slope:  tee.slopeMen  ?? tee.slope  ?? null
    };
  } else {
    // Female -- prefer ladies values, fall back to men's if not set
    return {
      rating: tee.ratingLadies ?? tee.ratingMen ?? tee.rating ?? null,
      slope:  tee.slopeLadies  ?? tee.slopeMen  ?? tee.slope  ?? null
    };
  }
}

// Course Handicap = Handicap Index × (Slope ÷ 113) + (Course Rating − Par)
function calcCourseHandicap(handicapIndex, slope, courseRating, par) {
  if (handicapIndex === null || handicapIndex === undefined || handicapIndex === '') return null;
  if (!slope || !courseRating || !par) return null;
  const raw = (handicapIndex * (slope / 113)) + (courseRating - par);
  return Math.round(raw);
}

// --------------------------------------------------
//  EDIT TEE CR / SLOPE MODAL
// --------------------------------------------------
let editTeeCourseId = null;

function openEditTeeModal(courseId) {
  editTeeCourseId = courseId;
  const rawCourse = courses.find(c => c.id === courseId);
  if (!rawCourse) return;
  const course = normaliseCourse(rawCourse);
  document.getElementById('edit-tee-course-label').textContent = course.name;

  let html = '';
  course.tees.forEach((tee, i) => {
    const label = getTeeDisplayLabel(tee) + ' Tees';
    html += `
    <div style="background:var(--card);border-radius:12px;padding:14px;margin-bottom:12px;">
      <div style="font-size:16px;font-weight:700;margin-bottom:10px;">${label}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="form-group" style="margin:0">
          <label class="form-label">♂ CR (Men)</label>
          <input class="form-input" id="et-${i}-ratingMen" type="number" step="0.1" placeholder="e.g. 71.2"
            value="${tee.ratingMen ?? tee.rating ?? ''}">
        </div>
        <div class="form-group" style="margin:0">
          <label class="form-label">♂ Slope (Men)</label>
          <input class="form-input" id="et-${i}-slopeMen" type="number" placeholder="e.g. 125"
            value="${tee.slopeMen ?? tee.slope ?? ''}">
        </div>
        <div class="form-group" style="margin:0">
          <label class="form-label">♀ CR (Ladies)</label>
          <input class="form-input" id="et-${i}-ratingLadies" type="number" step="0.1" placeholder="e.g. 78.8"
            value="${tee.ratingLadies ?? ''}">
        </div>
        <div class="form-group" style="margin:0">
          <label class="form-label">♀ Slope (Ladies)</label>
          <input class="form-input" id="et-${i}-slopeLadies" type="number" placeholder="e.g. 136"
            value="${tee.slopeLadies ?? ''}">
        </div>
      </div>
    </div>`;
  });

  document.getElementById('edit-tee-list').innerHTML = html;
  modalOpen('edit-tee-modal');
}

function closeEditTeeModal() {
  modalClose('edit-tee-modal');
  editTeeCourseId = null;
}

function saveEditedTees() {
  if (!editTeeCourseId) return;
  const idx = courses.findIndex(c => c.id === editTeeCourseId);
  if (idx === -1) return;
  const course = normaliseCourse(courses[idx]);

  course.tees.forEach((tee, i) => {
    const rM  = parseFloat(document.getElementById(`et-${i}-ratingMen`)?.value);
    const sM  = parseInt(document.getElementById(`et-${i}-slopeMen`)?.value);
    const rL  = parseFloat(document.getElementById(`et-${i}-ratingLadies`)?.value);
    const sL  = parseInt(document.getElementById(`et-${i}-slopeLadies`)?.value);
    tee.ratingMen    = isNaN(rM) ? null : rM;
    tee.slopeMen     = isNaN(sM) ? null : sM;
    tee.ratingLadies = isNaN(rL) ? null : rL;
    tee.slopeLadies  = isNaN(sL) ? null : sL;
    // Remove old flat fields once gender fields are set
    delete tee.rating;
    delete tee.slope;
  });

  courses[idx] = course;
  saveStorage();
  closeEditTeeModal();
  renderCourseSelector();
  toast('Tee ratings saved ✓');
}



// Returns the effective course handicap for the active course using player's gender
function getEffectiveHandicap(courseId) {
  const c = activeCourse;
  if (!c) return player.handicap;
  // activeCourse is the already-flattened chosen tee -- it has ratingMen/slopeMen etc.
  const { rating, slope } = getTeeRatingSlope(c, player.gender);
  const courseHcp = calcCourseHandicap(player.handicap, slope, rating, c.par);
  return (courseHcp !== null) ? courseHcp : player.handicap;
}

// --------------------------------------------------
//  PLAYER PROFILE
// --------------------------------------------------
function clearLocalData() {
  const pin = document.getElementById('clear-data-pin')?.value.trim();
  if (pin !== '3035') { toast('❌ Incorrect PIN'); return; }

  if (!confirm('This will clear data stored on this phone (course selection, playing partners and scores). Results saved on the server are not affected. Continue?')) return;

  toast('Clearing local data...');

  // Clear in-memory scores completely
  for (const key in scores) delete scores[key];

  // Clear playing partners (e.g. test "Player B" entries) and marking/sync state --
  // previously left in place, which is why old test partners kept reappearing.
  roundPartners = [];
  myMarkees = [];
  roundPlayerOrder = [];
  syncedRosterMeta = [];
  stopRoundPolling();
  activeRoundCode = '';
  setVerifyLiveSync(false);
  // Nothing is left for a finished round's end-of-day clear to remove.
  cancelDeferredPartnerClear();

  // Clear from localStorage -- remove scores and any round/partner data.
  localStorage.removeItem('ec_scores');
  localStorage.removeItem('ec_round_code');
  clearActiveRoundState();
  // Nothing is left to be the finished round, so the record of it goes too.
  clearFinishedRounds();
  // ...and with no round left on the phone the whole course list is open again.
  clearRoundLock();
  localStorage.removeItem('ec_pending_score_sync');
  pendingScoreSync = [];
  stopScoreFlushWatch();
  localStorage.removeItem('ec_pins');
  localStorage.removeItem('ec_round_date');
  localStorage.removeItem('ec_partners');
  // The cross-check's own records belong to the scores that have just gone.
  verifyAgreements = {};
  verifyCorrections = {};
  verifyAutoApplied = {};
  localStorage.removeItem('ec_verify_agreements');
  localStorage.removeItem('ec_verify_corrections');
  localStorage.removeItem('ec_verify_auto_applied');
  scoreVerification = null;
  verifyCheckedAt = 0;

  // Save the now-empty scores/partners objects
  localStorage.setItem('ec_scores', '{}');
  localStorage.setItem('ec_partners', '[]');

  document.getElementById('clear-data-pin').value = '';
  closePlayerModal();
  renderHoleStrip?.();
  if (activeCourse) renderHoleTab();
  // Re-render the course list (server results are untouched and still shown)
  getCoursesWithResultsToday().then(r => renderCourseList(r));
  toast('✅ Local data cleared on this phone');
}

function switchProfileTab(tab) {
  const profileContent = document.getElementById('profile-tab-content');
  const bagContent = document.getElementById('bag-tab-content');
  const profileBtn = document.getElementById('profile-tab-btn');
  const bagBtn = document.getElementById('bag-tab-btn');
  if (!profileContent || !bagContent) return;

  const active = 'border:2px solid var(--yellow);background:var(--yellow);color:#0f2409;';
  const inactive = 'border:2px solid var(--green-light);background:var(--card);color:var(--white);';

  if (tab === 'profile') {
    profileContent.style.display = 'block';
    bagContent.style.display = 'none';
    profileBtn.style.cssText += active;
    bagBtn.style.cssText += inactive;
  } else {
    profileContent.style.display = 'none';
    bagContent.style.display = 'block';
    profileBtn.style.cssText += inactive;
    bagBtn.style.cssText += active;
  }
}

async function openPlayerModal() {
  document.getElementById('player-name-input').value = player.name || '';
  document.getElementById('player-hcp-input').value = (player.handicap !== null && player.handicap !== undefined) ? player.handicap : '';
  // Gender buttons
  updateGenderButtons(player.gender || 'male');
  renderBagTab();
  modalOpen('player-modal');
  await loadPlayerDirectory();
}

function setGender(g) {
  player.gender = g;
  updateGenderButtons(g);
}

function updateGenderButtons(g) {
  const mBtn = document.getElementById('gender-male-btn');
  const fBtn = document.getElementById('gender-female-btn');
  if (!mBtn || !fBtn) return;
  if (g === 'male') {
    mBtn.style.borderColor = 'var(--yellow)'; mBtn.style.color = 'var(--yellow)';
    fBtn.style.borderColor = 'var(--green-light)'; fBtn.style.color = 'var(--white)';
  } else {
    fBtn.style.borderColor = 'var(--yellow)'; fBtn.style.color = 'var(--yellow)';
    mBtn.style.borderColor = 'var(--green-light)'; mBtn.style.color = 'var(--white)';
  }
}

function applyProfileDirectoryPlayer() {
  const nameInput = document.getElementById('player-name-input');
  if (!nameInput) return;
  const selected = findDirectoryPlayer(nameInput.value);
  if (!selected) return;
  nameInput.value = selected.name;
  setGender(selected.gender === 'female' ? 'female' : 'male');
}

function closePlayerModal() {
  modalClose('player-modal');
}

function savePlayerProfile() {
  const name = document.getElementById('player-name-input').value.trim();
  const hcpRaw = document.getElementById('player-hcp-input').value;
  const hcp = hcpRaw === '' ? null : parseFloat(hcpRaw);
  player = { name, handicap: hcp, gender: player.gender || 'male' };
  saveBag(true);
  saveStorage();
  closePlayerModal();
  renderCourseSelector();
  toast(name ? `Welcome, ${name}! ⛳` : 'Profile saved');
}

// --------------------------------------------------
// Standard Stableford: points awarded per hole based on strokes received (handicap allocation by SI)
// and gross score relative to par.
// Calculates handicap strokes received on a single hole, by Stroke Index allocation
// WHS stroke allocation: strokes received on a hole based on Course Handicap and SI
// A player with Course HCP 20 gets:
//   - 1 stroke on every hole (20 ÷ 18 = 1 remainder 2)
//   - 1 extra stroke on the 2 hardest holes (SI 1 and SI 2)
// A player with Course HCP 36 gets 2 strokes on every hole.
function strokesReceivedOnHole(holeSI, courseHandicap) {
  if (courseHandicap === null || courseHandicap === undefined || isNaN(courseHandicap)) return 0;
  const hcp = Math.round(courseHandicap); // course handicap should already be whole number
  if (hcp === 0) return 0;
  if (hcp > 0) {
    // Base strokes (full rounds of 18)
    const base = Math.floor(hcp / 18);
    // Extra stroke on holes where SI <= remainder
    const remainder = hcp % 18;
    return base + (holeSI <= remainder ? 1 : 0);
  } else {
    // Plus handicap: give strokes back on easiest holes (highest SI first is wrong --
    // plus players give strokes on their BEST holes i.e. lowest SI)
    const give = Math.abs(hcp);
    return holeSI <= give ? -1 : 0;
  }
}

function calcStablefordPoints(grossScore, holePar, holeSI, playerHandicap) {
  if (grossScore === null || grossScore === undefined) return null;
  const strokesReceived = strokesReceivedOnHole(holeSI, playerHandicap);
  const netScore = grossScore - strokesReceived;
  const diff = netScore - holePar;

  // Stableford points: par = 2, birdie = 3, eagle = 4, bogey = 1, double+ = 0
  let points = 2 - diff;
  if (points < 0) points = 0;
  return points;
}

function calcRoundStableford(courseHoles, roundScores, playerHandicap) {
  let total = 0;
  let holesPlayed = 0;
  courseHoles.forEach((hole, i) => {
    const s = roundScores[i];
    if (s !== null && s !== undefined) {
      const pts = calcStablefordPoints(s, hole.par, hole.si || (i + 1), playerHandicap);
      total += pts;
      holesPlayed++;
    }
  });
  return { total, holesPlayed };
}

// Golf convention: the card in a player's hands is never their own -- it's the
// card of whoever they're marking. This applies to EVERY marking relationship,
// not just no-phone partners -- even when both players have the app, a card
// can't be accepted in competition if the player filled in their own score.
// So this phone always tracks, displays and eventually sends MY MARKEE's card,
// never mine. My own official card is built the same way, on MY MARKER's phone.
function getGhostMarkees() {
  if (!activeCourse) return [];
  return myMarkees.map(name => {
    const idx = roundPartners.findIndex(p => p && p.name === name);
    if (idx === -1) return null;
    const p = roundPartners[idx];
    return {
      partner: p,
      idx,
      key: partnerScoreKey(roundPartners[idx], idx),
      holes: p.teeHoles || activeCourse.holes
    };
  }).filter(Boolean);
}

// The primary markee (first selected) drives the single-card views that can only
// show one player at a time -- the top hole strip and the Sign & Send email.
function getGhostMarkee() {
  return getGhostMarkees()[0] || null;
}

// Who signs as "player" and who signs as "marker" for the Sign & Send flow.
// This device always tracks and sends MY MARKEE's card -- they sign as player,
// I sign as their marker -- since a card can't be accepted in competition if
// the player filled in their own score. Pass a specific ghost (one of my
// markees) to build the roles for that card; when omitted it defaults to the
// primary markee. The non-ghost branch below is really just a fallback for
// solo play or before a player to mark is selected.
function getSignatureRoles(ghostArg) {
  const ghost = ghostArg !== undefined ? ghostArg : getGhostMarkee();
  if (ghost) {
    return { playerName: ghost.partner.name, markerName: player.name || 'Player', isSolo: false, ghost };
  }
  const markerName = roundPartners.length > 0 ? roundPartners[0].name : '';
  return { playerName: player.name || 'Player', markerName, isSolo: !markerName, ghost: null };
}

function updateGhostBadge() {
  const badge = document.getElementById('ghost-tracking-badge');
  if (!badge) return;
  const ghosts = getGhostMarkees();
  if (ghosts.length) {
    const names = ghosts.map(g => g.partner.name).join(', ');
    badge.textContent = '📋 Tracking ' + names + (ghosts.length === 1 ? '\u2019s card' : ' cards');
    badge.style.display = 'block';
  } else {
    badge.style.display = 'none';
  }
}

// Uploads the host's complete roster before play starts. Phone players replace
// their placeholder row when they join with the code; no-phone players keep the
// host device id. Every phone uses this roster for its own manual choices.
async function pushVirtualPlayersToRound() {
  if (!activeRoundCode) return;
  const rosterPlayers = roundPartners
    .map((partner, index) => ({ partner, rosterPosition: index + 1 }))
    .filter(({ partner }) => partner && partner.name && !partner._fromSync);
  if (!rosterPlayers.length) return;
  toast('📋 Saving round roster...');

  for (const { partner: rosterPlayer, rosterPosition } of rosterPlayers) {
    try {
      await roundSyncRequest('player', {
        code: activeRoundCode,
        player: syncPlayerPayload({ ...rosterPlayer, rosterPosition })
      });
    } catch(e) {
      reportSyncError(e, 'Could not add ' + rosterPlayer.name);
    }
  }
  await pullRoundPlayers(activeRoundCode);
}

// --------------------------------------------------
//  HEADER & HOLE STRIP
// --------------------------------------------------
function updateHeader() {
  document.getElementById('hdr-course-name').textContent = activeCourse.name;
  document.getElementById('hdr-course-meta').textContent =
    `${activeCourse.teeTitle || activeCourse.tee} · Par ${activeCourse.par} · ${activeCourse.totalMetres}m`;
}

function renderHoleStrip() {
  const strip = document.getElementById('hole-strip');
  if (!strip || !activeCourse) return;
  const ghost = getGhostMarkee();
  const label = document.getElementById('hole-strip-label');
  if (label) label.textContent = ghost ? ghost.partner.name + ' · player you are marking' : 'Your hole scores';
  const roundScores = ghost
    ? (scores[ghost.key] || {})[currentRoundDate] || []
    : (scores[activeCourse._scoreKey || activeCourse.id] || {})[currentRoundDate] || [];
  let html = '';
  activeCourse.holes.forEach((hole, i) => {
    const sc = roundScores[i];
    const isActive = i === currentHole;
    let scoreClass = 'score-none', scoreLabel = '--';
    if (sc !== null && sc !== undefined) {
      const diff = sc - hole.par;
      if (diff <= -2) { scoreClass = 'score-eagle'; scoreLabel = sc; }
      else if (diff === -1) { scoreClass = 'score-birdie'; scoreLabel = sc; }
      else if (diff === 0) { scoreClass = 'score-par'; scoreLabel = sc; }
      else if (diff === 1) { scoreClass = 'score-bogey'; scoreLabel = sc; }
      else { scoreClass = 'score-double'; scoreLabel = sc; }
    }
    html += `<div class="hole-chip ${isActive ? 'active' : ''}" onclick="goToHole(${i})">
      <div class="hc-num">${hole.h}</div>
      <div class="hc-score ${scoreClass}">${scoreLabel}</div>
    </div>`;
  });
  strip.innerHTML = html;
  const activeChip = strip.querySelectorAll('.hole-chip')[currentHole];
  if (activeChip) activeChip.scrollIntoView({ inline: 'center', behavior: 'smooth' });
}

// Same chip rendering as the top strip, but always MY OWN scores -- the top
// strip deliberately tracks whoever I'm marking (their card is what's on this
// phone officially), so this is the only place my own hole-by-hole score is
// visible at a glance.
function renderMyScoreStrip() {
  const wrap = document.getElementById('my-score-strip-wrap');
  const strip = document.getElementById('my-score-strip');
  if (!strip || !wrap || !activeCourse) return;

  // Solo play (or no manual marker choice yet) -- the top strip shows my own
  // scores in that case, so don't duplicate it here
  if (!myMarkees.length) {
    wrap.style.display = 'none';
    return;
  }
  wrap.style.display = 'block';

  const myKey = activeCourse._scoreKey || activeCourse.id;
  const roundScores = (scores[myKey] || {})[currentRoundDate] || [];
  let html = '';
  activeCourse.holes.forEach((hole, i) => {
    const sc = roundScores[i];
    const isActive = i === currentHole;
    let scoreClass = 'score-none', scoreLabel = '--';
    if (sc !== null && sc !== undefined) {
      const diff = sc - hole.par;
      if (diff <= -2) { scoreClass = 'score-eagle'; scoreLabel = sc; }
      else if (diff === -1) { scoreClass = 'score-birdie'; scoreLabel = sc; }
      else if (diff === 0) { scoreClass = 'score-par'; scoreLabel = sc; }
      else if (diff === 1) { scoreClass = 'score-bogey'; scoreLabel = sc; }
      else { scoreClass = 'score-double'; scoreLabel = sc; }
    }
    html += `<div class="hole-chip ${isActive ? 'active' : ''}" onclick="goToHole(${i})">
      <div class="hc-num">${hole.h}</div>
      <div class="hc-score ${scoreClass}">${scoreLabel}</div>
    </div>`;
  });
  strip.innerHTML = html;
  const activeChip = strip.querySelectorAll('.hole-chip')[currentHole];
  if (activeChip) activeChip.scrollIntoView({ inline: 'center', behavior: 'smooth' });
}

// --------------------------------------------------
//  HOLE TAB
// --------------------------------------------------
function renderHoleTab() {
  const hole = activeCourse.holes[currentHole];
  document.getElementById('hole-num').textContent = hole.h;
  document.getElementById('hole-par').textContent = hole.par;
  document.getElementById('hole-si').textContent = hole.si !== undefined ? hole.si : '--';
  document.getElementById('hole-dist').textContent = hole.m;
  document.getElementById('score-hole-label').textContent = hole.h;
  // Score stepper default to par (element may not exist if stepper removed)
  const ghost = getGhostMarkee();
  const roundScores = ghost
    ? (scores[ghost.key] || {})[currentRoundDate] || []
    : (scores[activeCourse._scoreKey || activeCourse.id] || {})[currentRoundDate] || [];
  const existing = roundScores[currentHole];
  const scoreValEl = document.getElementById('score-val');
  if (scoreValEl) scoreValEl.textContent = (existing !== null && existing !== undefined) ? existing : hole.par;

  renderMyScoreStrip();

  updateGhostBadge();
  renderHoleStrip();
}

function goToHole(idx) {
  if (idx !== currentHole) {
    currentHole = idx;
    resetCaddieChatForNewHole();
  } else {
    currentHole = idx;
  }
  saveActiveRoundState('app');
  renderHoleTab();
}

function prevHole() {
  if (currentHole > 0) goToHole(currentHole - 1);
}

function nextHole() {
  if (currentHole < activeCourse.holes.length - 1) goToHole(currentHole + 1);
  else toast("You've completed all 18 holes! 🏆");
}

// Clears the AI conversation history when the player moves to a new hole,
// so the caddie's context never conflicts with stale advice about a previous hole.
function resetCaddieChatForNewHole() {
  stopSpeaking();
  if (awaitingConfirm) exitConfirmMode();
  dismissAllConfirmCards();
  chatHistory = [];
  const container = document.getElementById('chat-messages');
  if (container) {
    const hole = activeCourse.holes[currentHole];
    container.innerHTML = `<div class="msg system">Now on hole ${hole.h} -- par ${hole.par}, ${hole.m}m. ${caddieInviteLine()}</div>`;
  }
}

// --------------------------------------------------
function adjustScore(delta, playerId) {
  const id = playerId !== undefined ? 'score-val-' + playerId : 'score-val-0';
  const el = document.getElementById(id);
  if (!el) return;
  let val = parseInt(el.textContent) + delta;
  if (val < 1) val = 1;
  if (val > 15) val = 15;
  el.textContent = val;
}

function logScore() {
  // Open the multi-player score modal for this hole
  openScoreEntryModal();
}

// --------------------------------------------------

function getScoreEntryPlayers() {
  const allPlayers = [
    { name: player.name || 'You', handicap: player.handicap, gender: player.gender,
      holes: activeCourse.holes, partnerIdx: -1 },
    ...roundPartners.map((partner, partnerIdx) => ({
      ...partner, holes: partner.teeHoles || activeCourse.holes, partnerIdx
    }))
  ];
  if (!myMarkees.length) return allPlayers;

  const self = allPlayers.find(entry => entry.partnerIdx === -1);
  const markeeEntries = myMarkees
    .map(name => allPlayers.find(entry => entry.name === name))
    .filter(Boolean);
  return [...markeeEntries, self].filter((entry, index, entries) =>
    entry && entries.findIndex(candidate => candidate && candidate.name === entry.name) === index
  );
}

// Where a score entry row's scores live: the owner's own card, or the partner
// card this device marks.
function scoreEntryKeyFor(entry) {
  return entry.partnerIdx === -1
    ? (activeCourse._scoreKey || activeCourse.id)
    : partnerScoreKey(roundPartners[entry.partnerIdx], entry.partnerIdx);
}

function openScoreEntryModal() {
  if (roundPartners.length && !myMarkees.length) {
    toast('Save the players you are marking first.');
    promptForMarkees();
    return;
  }
  const hole = activeCourse.holes[currentHole];

  let allPlayers = getScoreEntryPlayers();
  // Opened from a flagged hole during verification: only the card that does not
  // match is editable, so the marker corrects that hole and nothing else.
  let fixNote = '';
  if (verifyFixTarget) {
    const onlyFlagged = allPlayers.filter(p => scoreEntryKeyFor(p) === verifyFixTarget.playerKey);
    if (onlyFlagged.length) allPlayers = onlyFlagged;
    fixNote = '<div style="border:1.5px solid var(--yellow);background:rgba(250,204,21,.12);' +
      'border-radius:10px;padding:8px 10px;margin-bottom:10px;font-size:14px;line-height:1.45">' +
      '<strong>Correcting a flagged hole</strong><br>You hold ' +
      escapeVerifyText(verifyFixTarget.name) + '’s card. Enter the score you both agree on.</div>';
  }
  window._currentScoreEntryPlayers = allPlayers;

  let rows = fixNote;
  allPlayers.forEach((p, i) => {
    const scoreKey = scoreEntryKeyFor(p);
    // Use the activeCourse hole par as default for everyone (par is same across tees)
    // Only use saved score if one exists
    const holeData = activeCourse.holes[currentHole];
    const existing = ((scores[scoreKey] || {})[currentRoundDate] || [])[currentHole];
    const val = (existing !== null && existing !== undefined) ? existing : holeData.par;
    const isMe = p.partnerIdx === -1;
    const isMarkee = myMarkees.includes(p.name);
    const pTeeLabel = isMe
      ? (activeCourse.teeTitle || teeFullLabel(activeCourse.tee))
      : teeFullLabel(p.teeColour);
    rows += `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--green-mid);">
      <div style="font-size:16px;font-weight:700;min-width:80px;color:${isMe?'var(--yellow)':'var(--white)'}">
        ${isMe?'⛳ ':'📋 '}${p.name || 'Player '+(i+1)}
        ${pTeeLabel?`<span style="font-size:14px;color:var(--grey);display:block;font-weight:600;">${pTeeLabel} tees</span>`:''}
        ${isMarkee?'<span style="font-size:14px;color:var(--grey);display:block;">official card · you are marking</span>':(isMe && myMarkees.length?'<span style="font-size:14px;color:var(--grey);display:block;">your score · saved on this phone</span>':'')}
      </div>
      <div style="display:flex;align-items:center;gap:14px;">
        <button onclick="adjustScore(-1,${i})" style="width:40px;height:40px;border-radius:50%;border:none;background:var(--grey-dark);color:var(--white);font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;">−</button>
        <div id="score-val-${i}" style="font-size:36px;font-weight:900;min-width:44px;text-align:center;line-height:1;">${val}</div>
        <button onclick="adjustScore(1,${i})" style="width:40px;height:40px;border-radius:50%;border:none;background:var(--yellow);color:#000;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;">+</button>
      </div>
    </div>`;
  });

  document.getElementById('score-entry-hole-label').textContent = `Hole ${hole.h} -- Par ${hole.par}`;
  document.getElementById('score-entry-rows').innerHTML = rows;
  modalOpen('score-entry-modal');
}

function closeScoreEntryModal() {
  verifyFixTarget = null;
  modalClose('score-entry-modal');
}

function saveAllScores() {
  // Use the filtered player list from the score entry modal
  const allPlayers = window._currentScoreEntryPlayers || getScoreEntryPlayers();
  // Held before the sheet closes, since closing clears it. Correcting a flagged
  // hole is not the same as playing one.
  const fixTarget = verifyFixTarget;
  // Capture values BEFORE closing modal
  const capturedVals = allPlayers.map((p, i) => {
    const el = document.getElementById('score-val-' + i);
    return el ? parseInt(el.textContent) : NaN;
  });

  allPlayers.forEach((p, i) => {
    const val = capturedVals[i];
    if (isNaN(val)) return;
    const scoreKey = scoreEntryKeyFor(p);
    if (!scores[scoreKey]) scores[scoreKey] = {};
    if (!scores[scoreKey][currentRoundDate]) {
      scores[scoreKey][currentRoundDate] = new Array((p.holes || activeCourse.holes).length).fill(null);
    }
    scores[scoreKey][currentRoundDate][currentHole] = val;
  });

  saveStorage();
  closeScoreEntryModal();
  renderHoleStrip();
  renderMyScoreStrip();
  invalidateScoreVerification();

  // Back up each entered hole immediately. If offline, pushScore leaves the
  // entry in the durable local retry queue and play continues normally.
  //
  // Every score captured on this phone goes up, including the owner's own
  // score. Each row is tagged with who recorded it, so the marked player's
  // official card and that player's own record sit side by side on the server
  // and the clubhouse cross-check can compare them. The official card is still
  // the one this device marks -- a self-recorded row is never sent as the card.
  if (activeRoundCode) {
    const pushPromises = allPlayers.map((p, i) => {
      const val = capturedVals[i];
      const name = p.name || 'Player ' + (i + 1);
      if (isNaN(val) || !name) return;
      // A hole corrected during verification is stamped, so the other phone can
      // tell a deliberate correction from an ordinary entry and bring its own
      // copy into line by itself.
      const isFix = !!fixTarget &&
        scoreEntryKeyFor(p) === fixTarget.playerKey &&
        currentHole === fixTarget.holeIndex;
      return pushScore(name, currentHole + 1, val, isFix ? VERIFY_CORRECTED_NOTE : undefined);
    });
    Promise.allSettled(pushPromises);
  }

  // No par/birdie/bogey popup here. Players asked for the card to fill in
  // quietly: the hole strip and the scorecard already show how the hole went,
  // and a toast on every entry got in the way of the next tee shot.

  // Coming out of a flagged hole, the marker belongs back on the card with a
  // fresh verdict -- not walked on to the next tee or shown "round complete"
  // again. Any earlier agreement on that hole goes too: the figures have moved,
  // so it is checked from scratch.
  if (fixTarget) {
    clearHoleAgreement(fixTarget.name, fixTarget.holeIndex);
    // Remembered so this phone can settle the hole on its own side straight away:
    // the card it holds now carries the agreed figure, and the player's phone
    // picks the correction up by itself on the next sync.
    const fixedEntry = allPlayers.find(p => scoreEntryKeyFor(p) === fixTarget.playerKey);
    const fixedVal = fixedEntry ? capturedVals[allPlayers.indexOf(fixedEntry)] : NaN;
    if (!isNaN(fixedVal)) recordVerifyCorrection(fixTarget.name, fixTarget.holeIndex, fixedVal);
    const cardIdx = getScorecardPlayerList().findIndex(p => p.key === fixTarget.playerKey);
    setTimeout(() => {
      openScorecard(cardIdx >= 0 ? cardIdx : currentScorecardPlayerIdx);
      runScoreVerification();
    }, 300);
    return;
  }

  if (currentHole < activeCourse.holes.length - 1) {
    setTimeout(() => goToHole(currentHole + 1), 400);
  } else {
    setTimeout(() => showRoundCompleteMessage(), 400);
  }
}

// --------------------------------------------------

function partnerHtml(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function getPartnerCourseTees() {
  const fullCourse = courses.find(c => c.id === activeCourse.id);
  return fullCourse ? normaliseCourse(fullCourse).tees : [];
}

function normaliseTeeName(value) {
  return String(value || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

function findDirectoryTeeIndex(defaultTee, courseTees, gender) {
  const wanted = normaliseTeeName(defaultTee);
  if (!wanted) return null;
  const index = courseTees.findIndex(tee => {
    if (gender === 'female' && !tee.ratingLadies && !tee.slopeLadies) return false;
    return [tee.colour, tee.displayColour, tee.number, tee.title, getTeeDisplayLabel(tee)]
      .some(label => normaliseTeeName(label) === wanted);
  });
  return index >= 0 ? index : null;
}

function populatePlayerDirectoryOptions() {
  const options = document.getElementById('player-directory-options');
  if (!options) return;
  options.innerHTML = playerDirectory.map(entry =>
    `<option value="${partnerHtml(entry.name)}" label="${partnerHtml(entry.name)} · ${partnerHtml(entry.gender === 'female' ? 'Female' : 'Male')}${entry.defaultTee ? ' · ' + partnerHtml(entry.defaultTee) : ''}"></option>`
  ).join('');
}

function setPlayerDirectoryStatus(message, isError = false) {
  document.querySelectorAll('.player-directory-status').forEach(status => {
    status.textContent = message;
    status.style.color = isError ? '#f87171' : 'var(--grey)';
  });
}

function findDirectoryPlayer(name) {
  const wantedName = String(name || '').trim().toLocaleLowerCase();
  if (!wantedName) return null;
  return playerDirectory.find(entry => entry.name.trim().toLocaleLowerCase() === wantedName) || null;
}

async function loadPlayerDirectory(force = false) {
  if (playerDirectoryLoaded && !force) return playerDirectory;
  setPlayerDirectoryStatus('Loading members…');
  try {
    const response = await fetch('/api/player-directory', { headers: { Accept: 'application/json' } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not load the player list.');
    playerDirectory = Array.isArray(data.players) ? data.players : [];
    playerDirectoryLoaded = true;
    populatePlayerDirectoryOptions();
    setPlayerDirectoryStatus(playerDirectory.length
      ? `${playerDirectory.length} member${playerDirectory.length === 1 ? '' : 's'} ready to search.`
      : 'No members are available yet.');
    return playerDirectory;
  } catch (error) {
    setPlayerDirectoryStatus(error instanceof Error ? error.message : 'Could not load the player list.', true);
    return [];
  }
}

function capturePartnerDraftsFromForm() {
  for (let i = 0; i < 3; i++) {
    const existing = partnerModalDrafts[i] || {};
    const teeSelect = document.getElementById(`partner-tee-${i}`);
    // `noPhone` is no longer editable here -- the spread carries whatever the
    // draft already held (seeded from the synced roster) so a save through this
    // form never clears a flag another device set.
    partnerModalDrafts[i] = {
      ...existing,
      name: document.getElementById(`partner-name-${i}`)?.value.trim() || '',
      handicap: document.getElementById(`partner-hcp-${i}`)?.value ?? '',
      gender: existing.gender || 'male',
      teeIdx: teeSelect && teeSelect.value !== '' ? parseInt(teeSelect.value) : null,
    };
  }
}

function renderPartnersForm() {
  const courseTees = getPartnerCourseTees();

  let html = '';
  for (let i = 0; i < 3; i++) {
    const p = partnerModalDrafts[i] || { name: '', handicap: '', gender: 'male', teeIdx: null };

    const gender = p.gender || 'male';
    let teeOptions = '<option value="">Same as me ('+(activeCourse.teeTitle || activeCourse.tee)+')</option>';
    courseTees.forEach((tee, ti) => {
      if (gender === 'female' && !tee.ratingLadies && !tee.slopeLadies) return;
      const selected = p.teeIdx === ti ? 'selected' : '';
      teeOptions += `<option value="${ti}" ${selected}>${getTeeDisplayLabel(tee)} (${tee.totalMetres}m)</option>`;
    });

    html += `
    <div class="partner-slot">
      <div style="font-size:15px;font-weight:700;color:var(--grey);margin-bottom:10px;">Player ${i+2}</div>
      <div class="partner-grid">
        <div>
          <label class="partner-field-label" for="partner-name-${i}">Search or select player</label>
          <div class="partner-search-wrap">
            <input class="form-input" id="partner-name-${i}" list="player-directory-options" autocomplete="off" placeholder="Start typing a name" value="${partnerHtml(p.name || '')}" onchange="applyDirectoryPlayer(${i})" style="font-size:16px;">
          </div>
        </div>
        <div>
          <label class="partner-field-label" for="partner-hcp-${i}">HCP (manual)</label>
          <input class="form-input" id="partner-hcp-${i}" placeholder="e.g. 18.4" type="number" step="0.1" value="${partnerHtml(p.handicap !== null && p.handicap !== undefined ? p.handicap : '')}" style="font-size:16px;">
        </div>
      </div>
      <label class="partner-field-label">Gender</label>
      <div class="partner-sex-row">
        <button type="button" class="partner-sex-btn ${gender !== 'female' ? 'active' : ''}" id="partner-male-${i}" onclick="setPartnerGender(${i},'male')">♂ Male</button>
        <button type="button" class="partner-sex-btn ${gender === 'female' ? 'active' : ''}" id="partner-female-${i}" onclick="setPartnerGender(${i},'female')">♀ Female</button>
      </div>
      ${courseTees.length > 1 ? `
      <div>
        <label class="partner-field-label" for="partner-tee-${i}">Tee Box · default can be changed</label>
        <select class="form-select" id="partner-tee-${i}" style="font-size:16px;">${teeOptions}</select>
      </div>` : ''}
    </div>`;
  }
  document.getElementById('partners-list').innerHTML = html;
}

async function openPartnersModal() {
  partnerModalDrafts = Array.from({ length: 3 }, (_, i) => ({
    name: roundPartners[i]?.name || '',
    handicap: roundPartners[i]?.handicap ?? '',
    gender: roundPartners[i]?.gender || 'male',
    teeIdx: roundPartners[i]?.teeIdx ?? null,
    // Carried, not shown: the flag only ever arrives from the synced roster now.
    noPhone: roundPartners[i]?.noPhone || false,
  }));
  renderPartnersForm();
  modalOpen('partners-modal');
  await loadPlayerDirectory();
}

function setPartnerGender(idx, g) {
  capturePartnerDraftsFromForm();
  partnerModalDrafts[idx].gender = g;
  const courseTees = getPartnerCourseTees();
  if (partnerModalDrafts[idx].teeIdx !== null) {
    const tee = courseTees[partnerModalDrafts[idx].teeIdx];
    if (g === 'female' && tee && !tee.ratingLadies && !tee.slopeLadies) partnerModalDrafts[idx].teeIdx = null;
  }
  renderPartnersForm();
  document.getElementById(`partner-name-${idx}`)?.focus();
}

function applyDirectoryPlayer(idx) {
  capturePartnerDraftsFromForm();
  const draft = partnerModalDrafts[idx];
  const selected = findDirectoryPlayer(draft.name);
  if (!selected) return;
  draft.name = selected.name;
  draft.gender = selected.gender === 'female' ? 'female' : 'male';
  draft.teeIdx = findDirectoryTeeIndex(selected.defaultTee, getPartnerCourseTees(), draft.gender);
  renderPartnersForm();
  if (selected.defaultTee && draft.teeIdx === null) {
    toast(`${selected.name}'s default tee “${selected.defaultTee}” is not available on this course.`);
  }
  document.getElementById(`partner-hcp-${idx}`)?.focus();
}

function closePartnersModal() {
  modalClose('partners-modal');
}

function clearPartnerNames() {
  capturePartnerDraftsFromForm();
  for (let i = 0; i < 3; i++) {
    if (partnerModalDrafts[i]) {
      partnerModalDrafts[i].name = '';
      partnerModalDrafts[i].handicap = '';
    }
  }
  renderPartnersForm();
  document.getElementById('partner-name-0')?.focus();
}

async function savePartners() {
  capturePartnerDraftsFromForm();
  const courseTees = getPartnerCourseTees();
  // Names entered now belong to the round being set up, so a finished round's
  // end-of-day clear must not empty them tonight.
  cancelDeferredPartnerClear();

  roundPartners = [];
  for (let i = 0; i < 3; i++) {
    const draft = partnerModalDrafts[i] || {};
    const name = draft.name || '';
    const hcpRaw = draft.handicap;
    const hcp = hcpRaw !== '' && hcpRaw !== undefined ? parseFloat(hcpRaw) : null;
    const gender = draft.gender || 'male';
    const teeIdx = Number.isInteger(draft.teeIdx) ? draft.teeIdx : null;

    if (name) {
      // Resolve tee data -- use selected tee or fall back to active tee
      const tee = teeIdx !== null && courseTees[teeIdx] ? courseTees[teeIdx] : null;
      const { rating, slope } = tee
        ? getTeeRatingSlope(tee, gender)
        : { rating: activeCourse.rating, slope: activeCourse.slope };

      roundPartners.push({
        name, handicap: hcp, gender, teeIdx,
        // Preserved from the synced roster; this form can no longer set it.
        noPhone: draft.noPhone || false,
        teeColour: tee ? tee.colour : activeCourse.tee,
        teeMetres: tee ? tee.totalMetres : activeCourse.totalMetres,
        teePar: tee ? tee.par : activeCourse.par,
        teeHoles: tee ? tee.holes : activeCourse.holes,
        rating, slope
      });
    }
  }

  // Initialise score arrays -- each partner may have a different number of holes
  roundPartners.forEach((p, pi) => {
    const pKey = partnerScoreKey(p, pi);
    if (!scores[pKey]) scores[pKey] = {};
    if (!scores[pKey][currentRoundDate]) {
      scores[pKey][currentRoundDate] = new Array((p.teeHoles || activeCourse.holes).length).fill(null);
    }
  });

  saveStorage();

  // The names saved here ARE the marking choice -- whoever is entered on this
  // phone is the player (or players) whose card this phone marks, so there is no
  // separate picker step afterwards.
  const savedNames = roundPartners.map(p => p.name).filter(Boolean);
  if (savedNames.length) {
    // Names entered by hand start the round just as surely as an invite number
    // does, so the home page settles on this course from here on.
    lockRoundToCourse('partners');
    const applied = applyManualMarkerAssignment(savedNames, false, true);
    const summary = roundPartners.map(p => `${p.name} (${p.teeColour})`).join(', ');
    toast(applied ? `📋 Marking: ${summary}` : `Partners: ${summary}`);
  } else {
    // Back to solo -- drop any stored marking choice for this round.
    // The group has been emptied, so a lock those names put on the course list
    // comes off with them. One held by a live invite number is left alone.
    if (!activeRoundCode && roundLockReason() === 'partners') clearRoundLock();
    const assignmentKey = manualMarkerAssignmentKey();
    if (assignmentKey && manualMarkerAssignments[assignmentKey]) {
      delete manualMarkerAssignments[assignmentKey];
      saveStorage();
    }
    restoreManualMarkerAssignment();
    toast('Playing solo');
  }

  // Persist the complete host-defined roster before anyone starts playing.
  await pushVirtualPlayersToRound();
  closePartnersModal();
  if (activeCourse) renderHoleTab();
}

// --------------------------------------------------
//  LIVE ROUND SYNC (Netlify Database)
// --------------------------------------------------

// --------------------------------------------------
// Course wifi does not fail cleanly. A request made on one bar of signal can sit
// open for minutes and never resolve either way, and every guard that stops this
// app hammering the server -- the poll's in-flight flag, the cross-check's, the
// score queue's -- is only released when the request it is holding finishes. One
// stalled request was therefore enough to switch sync off for the rest of the
// round, silently. A deadline turns that into an ordinary failure that retries.
const SYNC_REQUEST_TIMEOUT_MS = 12000;

async function roundSyncRequest(action, payload = {}) {
  const options = action === 'snapshot'
    ? { method: 'GET', cache: 'no-store' }
    : {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...payload })
      };
  const url = action === 'snapshot'
    ? '/api/round-sync?code=' + encodeURIComponent(payload.code || activeRoundCode) +
      (payload.includeScores ? '&scores=1' : '')
    : '/api/round-sync';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SYNC_REQUEST_TIMEOUT_MS);
  let response;
  try {
    response = await fetch(url, { ...options, signal: controller.signal });
  } catch (e) {
    // No status: nothing was reached, so this is always worth retrying. Score
    // writes are upserts on the server, so a request that timed out after it
    // landed is harmless to send again.
    throw new Error(e && e.name === 'AbortError'
      ? 'No answer from the clubhouse.'
      : 'No connection to the clubhouse.');
  } finally {
    clearTimeout(timer);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Round sync failed.');
    error.status = response.status;
    error.code = data.code || '';
    throw error;
  }
  lastSyncError = '';
  return data;
}

function syncPlayerPayload(source = {}) {
  const payload = {
    playerName: source.player_name || source.name || player.name || 'Player',
    handicapIndex: source.handicap_index ?? source.handicap ?? player.handicap,
    courseHcp: source.course_hcp ?? (activeCourse ? getEffectiveHandicap(activeCourse.id) : null),
    gender: source.gender || player.gender || 'male',
    teeColour: source.tee_colour || source.teeColour || activeCourse?.tee || 'Unknown',
    deviceId: source.device_id || source.deviceId || deviceId,
    noPhone: source.no_phone === true || source.noPhone === true
  };
  const rosterPosition = Number(source.roster_position ?? source.rosterPosition);
  if (Number.isInteger(rosterPosition) && rosterPosition >= 0) payload.rosterPosition = rosterPosition;
  return payload;
}

function reportSyncError(error, prefix = 'Sync paused') {
  const message = error instanceof Error ? error.message : 'Round sync is unavailable.';
  if (message !== lastSyncError) toast('⚠️ ' + prefix + ': ' + message);
  lastSyncError = message;
}

async function sbFetch(path, method, body) {
  const verb = method || 'GET';
  try {
    if (path.startsWith('round_players')) {
      if (verb === 'GET') {
        const data = await roundSyncRequest('snapshot', { code: activeRoundCode });
        return data.players.map(p => ({
          player_name: p.playerName, handicap_index: p.handicapIndex, course_hcp: p.courseHcp,
          gender: p.gender, tee_colour: p.teeColour, device_id: p.deviceId,
          no_phone: p.noPhone, roster_position: p.rosterPosition,
          joined_at: p.joinedAt, last_seen: p.lastSeen
        }));
      }
      if (verb === 'POST') {
        await roundSyncRequest('player', { code: body.round_code || activeRoundCode, player: syncPlayerPayload(body) });
        return true;
      }
    }
    if (path.startsWith('hole_scores')) {
      if (verb === 'POST') {
        await roundSyncRequest('score', {
          code: body.round_code || activeRoundCode,
          playerName: body.player_name,
          recordedBy: body.recorded_by,
          holeNumber: body.hole_number,
          grossScore: body.gross_score,
          confirmed: body.confirmed === true,
          notes: body.notes || null
        });
        return true;
      }
    }
    if (!supabaseUrl || !supabaseKey) return null;
    const res = await fetch(supabaseUrl + '/rest/v1/' + path, {
      method: method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseKey,
        'Authorization': 'Bearer ' + supabaseKey,
        'Prefer': method === 'POST' ? 'return=minimal' : (method === 'DELETE' ? 'return=minimal' : '')
      },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!method || method === 'GET') return await res.json();
    if (!res.ok) {
      const txt = await res.text();
      console.warn('sbFetch error', res.status, path, txt);
    }
    return res.ok;
  } catch(e) {
    if (path.startsWith('round_players') || path.startsWith('hole_scores')) reportSyncError(e);
    else console.warn('Remote data error:', e);
    return null;
  }
}

function competitionResultPath(result) {
  return 'competition_results?competition_name=eq.' + encodeURIComponent(result.competition_name) +
    '&round_date=eq.' + encodeURIComponent(result.round_date) +
    '&player_name=eq.' + encodeURIComponent(result.player_name);
}

async function saveCompetitionResult(result) {
  const path = competitionResultPath(result);
  const existing = await sbFetch(path + '&select=player_name');
  if (!Array.isArray(existing)) return false;
  if (Array.isArray(existing) && existing.length > 0) {
    return await sbFetch(path, 'PATCH', result);
  }
  return await sbFetch('competition_results', 'POST', result);
}

// --------------------------------------------------
function generateRoundCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function testSyncConnection() {
  toast('Testing connection...');
  try {
    const code = activeRoundCode || 'CONNECTION-CHECK';
    const response = await fetch('/api/round-sync?code=' + encodeURIComponent(code), { cache: 'no-store' });
    if (response.status === 404 || response.ok) toast('✅ Round setup service is connected.');
    else throw new Error('Server returned ' + response.status + '.');
  } catch(e) {
    toast('❌ Setup service unavailable: ' + e.message + ' Check your connection and retry.');
  }
}

function openStartRoundModal() {
  const suggested = generateRoundCode();
  document.getElementById('start-round-code-input').value = suggested;
  // Update modal description to show which course is being shared
  const courseName = activeCourse ? activeCourse.name : 'your course';
  const descEl = document.querySelector('#start-round-modal p');
  if (descEl) {
    descEl.innerHTML = `Create an invite code for <strong style="color:var(--yellow)">${courseName}</strong>. Share this code with your playing partners -- they join your course automatically and only choose their tee box.`;
  }
  modalOpen('start-round-modal');
}

function closeStartRoundModal() {
  modalClose('start-round-modal');
}

async function confirmStartRound() {
  const codeInput = document.getElementById('start-round-code-input');
  let code = codeInput.value.trim().replace(/\D/g, '');
  if (!/^\d{6}$/.test(code)) { toast('Enter a 6-digit round code'); return; }

  toast('Starting round ' + code + '...');

  try {
    let created = false;
    for (let attempt = 0; attempt < 10 && !created; attempt++) {
      try {
        await roundSyncRequest('create', {
          code,
          courseName: activeCourse ? activeCourse.name : 'Unknown',
          tee: activeCourse ? activeCourse.tee : 'Unknown',
          roundDate: currentRoundDate,
          player: syncPlayerPayload({ name: player.name || 'Player 1' })
        });
        created = true;
      } catch (error) {
        if (error.status !== 409 || error.code !== 'ROUND_CODE_EXISTS') throw error;
        code = generateRoundCode();
        codeInput.value = code;
      }
    }
    if (!created) throw new Error('Could not reserve a unique invite code. Try again.');

    activeRoundCode = code;
    isMarker = false;
    cancelDeferredPartnerClear();
    localStorage.setItem('ec_round_code', code);
    // The group is settled: this course is the round now, and the rest of the
    // home page stays out of the way until it is over.
    lockRoundToCourse('sync');
    await pushVirtualPlayersToRound();
    await pullRoundPlayers(code);
    closeStartRoundModal();
    closeSyncSettingsModal();
    updateSyncIndicator();
    startRoundPolling(code);
    showRoundCode(code);

  } catch(e) {
    reportSyncError(e, 'Round not started');
  }
}

// --------------------------------------------------
async function joinSyncedRound(code) {
  if (!code) return;
  code = code.toUpperCase().trim();
  toast('Connecting to round ' + code + '...');
  try {
    await roundSyncRequest('join', {
      code,
      player: syncPlayerPayload({ name: player.name || 'Player 2' })
    });
    activeRoundCode = code;
    isMarker = true;
    cancelDeferredPartnerClear();
    localStorage.setItem('ec_round_code', code);
    // Joining is starting, from this phone's point of view -- same lock.
    lockRoundToCourse('sync');
    await pullRoundPlayers(code);
    closeJoinRoundModal();
    closeSyncSettingsModal();
    updateSyncIndicator();
    startRoundPolling(code);
    toast('✅ Joined round: ' + code);
    // The roster pull auto-assigns this phone's marker. Only prompt if the
    // group is too small to derive one automatically.
    if (myMarkees.length) {
      toast('📋 You are marking ' + myMarkees.join(', '));
    } else if (getMarkerCandidates().length) {
      promptForMarkees();
    }
  } catch(e) {
    reportSyncError(e, 'Round not joined');
  }
}

function confirmJoinRound() {
  const code = window._joinRoundCode;
  const matchedCourse = window._joinRoundCourse;
  const availableTees = window._joinRoundTees;
  const teeContainer = document.getElementById('join-tee-options');
  const selectedTeeIdx = parseInt(teeContainer?.dataset?.selectedTee || '0');

  if (!code) { toast('Find a round first'); return; }
  if (!matchedCourse) { toast('Tap Find Round first'); return; }

  const selectedTee = (availableTees && availableTees.length > 0)
    ? availableTees[selectedTeeIdx] || availableTees[0]
    : null;

  closeJoinRoundModal();

  // Ensure course is in the courses array and get its numeric index
  // (selectCourse takes a numeric index, NOT an id string)
  if (!courses.find(c => c.id === matchedCourse.id)) {
    courses.push(matchedCourse);
    saveStorage();
  }
  const courseIdx = courses.findIndex(c => c.id === matchedCourse.id);

  // Find the tee index within the normalised course
  const norm = normaliseCourse(matchedCourse);
  const globalTeeIdx = selectedTee
    ? norm.tees.findIndex(t => t.colour === selectedTee.colour)
    : 0;

  // Launch course (navigates to the hole screen) then join round
  selectCourse(courseIdx);
  setTimeout(() => {
    if (globalTeeIdx >= 0) selectTeeByIndex(globalTeeIdx);
    setTimeout(() => joinSyncedRound(code), 400);
  }, 300);
}

// --------------------------------------------------
// notes carries an optional stamp for the row (see VERIFY_AGREED_NOTE). Leaving
// it out clears any stamp already on the row, so a later edit never keeps an
// out-of-date "agreed" mark.
async function pushScore(playerName, holeNumber, grossScore, notes) {
  if (!activeRoundCode) return;
  const recorder = player.name || deviceId;
  const payload = {
    code: activeRoundCode,
    playerName,
    recordedBy: recorder,
    holeNumber,
    grossScore,
    confirmed: true,
    notes: notes || ''
  };
  const pendingKey = queueScoreSync(payload);
  try {
    await roundSyncRequest('score', payload);
    dropPendingScore(pendingKey);
  } catch(e) {
    // The hole is already written on the card and already in the retry queue, so
    // nothing here is lost -- this is only about the copy in the clubhouse, which
    // the flush watch keeps trying for on its own.
    startScoreFlushWatch();
    if (navigator.onLine === false) {
      // Expected out on a course, and nothing is at risk. Said once, calmly, and
      // never repeated hole after hole.
      if (lastSyncError !== 'offline') {
        toast('📵 No signal — scores are safe on this phone and back themselves up later.');
      }
      lastSyncError = 'offline';
    } else {
      reportSyncError(e, 'Score saved on this phone; backup queued');
    }
    throw e;
  }
}

async function pullRoundPlayers(code, suppliedRows) {
  const data = suppliedRows || await sbFetch('round_players?round_code=eq.' + (code || activeRoundCode) + '&order=joined_at.asc');
  if (!data || data.length === 0) return;

  const myName = player.name || deviceId;
  const prevCount = roundPlayerOrder.length;

  // Build full ordered player list
  roundPlayerOrder = data.map(p => p.player_name);
  // Same list with the fields the auto marker rotation needs. This order comes
  // straight from the server snapshot, so every device sees an identical roster.
  syncedRosterMeta = data.map(p => ({
    name: p.player_name,
    noPhone: !!p.no_phone,
    deviceId: p.device_id || ''
  }));

  // Add new players to roundPartners
  data.forEach(p => {
    if (p.device_id === deviceId) return;
    if (p.player_name === myName) return;
    const exists = roundPartners.find(rp => rp.name === p.player_name);
    if (exists) {
      exists.handicap = p.handicap_index ?? exists.handicap;
      exists.gender = p.gender || exists.gender;
      exists.teeColour = p.tee_colour || exists.teeColour;
      exists.noPhone = !!p.no_phone;
      return;
    }

    const fullCourse = courses.find(c => c.id === activeCourse?.id);
    const courseTees = fullCourse ? normaliseCourse(fullCourse).tees : [];
    const teeIdx = courseTees.findIndex(t => t.colour === p.tee_colour);
    const tee = teeIdx >= 0 ? courseTees[teeIdx] : null;
    const { rating, slope } = tee
      ? getTeeRatingSlope(tee, p.gender || 'male')
      : { rating: activeCourse?.rating || null, slope: activeCourse?.slope || null };

    roundPartners.push({
      name: p.player_name,
      handicap: p.handicap_index || null,
      gender: p.gender || 'male',
      teeIdx: teeIdx >= 0 ? teeIdx : null,
      teeColour: p.tee_colour || (activeCourse?.tee || 'Unknown'),
      teeMetres: tee ? tee.totalMetres : (activeCourse?.totalMetres || 0),
      teePar: tee ? tee.par : (activeCourse?.par || 72),
      teeHoles: tee ? tee.holes : (activeCourse?.holes || []),
      rating, slope,
      noPhone: !!p.no_phone, // virtual player registered by another device -- treat as no-phone here too
      _fromSync: true
    });

    const pi = roundPartners.length - 1;
    const pKey = partnerScoreKey(roundPartners[pi], pi);
    if (!scores[pKey]) scores[pKey] = {};
    if (!scores[pKey][currentRoundDate]) {
      scores[pKey][currentRoundDate] = new Array((tee?.holes || activeCourse?.holes || []).length).fill(null);
    }
    toast('👋 ' + p.player_name + ' joined');
  });

  saveStorage();

  // Show all-players-synced banner when group has 2+ and a new player just joined
  if (data.length >= 2 && data.length > prevCount) {
    const names = roundPlayerOrder.join(', ');
    showSyncReadyBanner(names, data.length);
  }

  // Restore this device's manual choices without calculating a rotation.
  restoreManualMarkerAssignment();
}

function showSyncReadyBanner(names, count) {
  // Remove any existing banner
  const existing = document.getElementById('sync-ready-banner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'sync-ready-banner';
  banner.style.cssText = `
    position:fixed; top:0; left:0; right:0; z-index:450;
    background:linear-gradient(135deg,#166534,#15803d);
    color:#fff; padding:14px 16px 12px;
    box-shadow:0 4px 16px rgba(0,0,0,.5);
    animation: slideDown .3s ease;
  `;
  banner.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
      <div>
        <div style="font-size:16px;font-weight:800;color:#FACC15;margin-bottom:2px;">
          ✅ ${count} Players Loaded — Ready to Play!
        </div>
        <div style="font-size:15px;color:#bbf7d0;line-height:1.4;">${names}</div>
      </div>
      <button onclick="document.getElementById('sync-ready-banner').remove()"
        style="background:rgba(255,255,255,.2);border:none;color:#fff;border-radius:50%;width:28px;height:28px;font-size:16px;cursor:pointer;flex-shrink:0;">✕</button>
    </div>
  `;
  document.body.appendChild(banner);

  // Auto-dismiss after 6 seconds. Nothing follows it: the sync confirmation is
  // the only banner the join shows.
  setTimeout(() => {
    if (banner.parentNode) banner.remove();
  }, 6000);
}

function normalisePlayerName(name) {
  return String(name || '').trim().toLowerCase();
}

function getRoundRosterNames() {
  const names = [];
  const addName = name => {
    const cleanName = String(name || '').trim();
    if (cleanName && !names.some(existing => normalisePlayerName(existing) === normalisePlayerName(cleanName))) {
      names.push(cleanName);
    }
  };
  roundPlayerOrder.forEach(addName);
  addName(player.name || deviceId);
  roundPartners.forEach(p => addName(p && p.name));
  return names;
}

function getMarkerCandidates() {
  const myName = normalisePlayerName(player.name || deviceId);
  return getRoundRosterNames().filter(name => normalisePlayerName(name) !== myName);
}

function manualMarkerAssignmentKey(code = activeRoundCode) {
  const playerKey = normalisePlayerName(player.name || deviceId);
  if (code) return code + '|' + playerKey;
  if (!activeCourse) return '';
  const courseKey = activeCourse._scoreKey || activeCourse.id;
  return ['local', courseKey, currentRoundDate, playerKey].join('|');
}

function saveManualMarkerAssignment(isManual = true) {
  const key = manualMarkerAssignmentKey();
  if (!key) return;
  // `manual: true` marks an explicit choice the player made in the modal. Auto
  // selections are stored without it so they recompute as the roster changes.
  const entry = { markees: myMarkees };
  if (isManual) entry.manual = true;
  manualMarkerAssignments[key] = entry;
  saveStorage();
}

// Accepts a single name or an array of names (up to 3). Only names that are on
// the current round roster (and not this device's own player) are kept.
// `isManual` records whether this came from an explicit modal choice (sticky)
// or the automatic roster rotation (recomputed whenever the roster changes).
function applyManualMarkerAssignment(markees, showToast = true, isManual = true) {
  const candidates = getMarkerCandidates();
  const list = Array.isArray(markees) ? markees : [markees];
  const resolved = [];
  list.forEach(name => {
    const match = candidates.find(candidate => normalisePlayerName(candidate) === normalisePlayerName(name));
    if (match && !resolved.includes(match)) resolved.push(match);
  });
  if (!resolved.length) return false;

  myMarkees = resolved.slice(0, 3);
  saveManualMarkerAssignment(isManual);
  updateScorecardFocus();
  updateSyncIndicator();
  updateGhostBadge();
  if (activeCourse) renderHoleTab();
  if (showToast) toast('📋 You are marking ' + myMarkees.join(', '));
  return true;
}

// Works out who this phone should mark from the shared round roster, so a synced
// group is fully covered without anyone tapping through the modal. Two rules:
//   1. No-phone players stay with the phone that registered them (their device_id),
//      because that phone is physically keeping their card.
//   2. Phone players form a rotation in shared roster order -- each marks the next
//      phone player, wrapping around -- so everyone with a phone is marked once.
// Every device runs the same roster through the same rules, so the assignments
// line up across the group. Capped at the 3 markees a single phone can hold.
function computeAutoMarkees() {
  if (!activeRoundCode) return [];
  const roster = syncedRosterMeta;
  if (!Array.isArray(roster) || roster.length < 2) return [];
  const myNorm = normalisePlayerName(player.name || deviceId);
  const markees = [];

  // Rule 1 -- no-phone players registered on this device.
  roster.forEach(entry => {
    if (entry.noPhone && entry.deviceId && entry.deviceId === deviceId &&
        normalisePlayerName(entry.name) !== myNorm &&
        !markees.some(n => normalisePlayerName(n) === normalisePlayerName(entry.name))) {
      markees.push(entry.name);
    }
  });

  // Rule 2 -- next phone player in the rotation.
  const phones = roster.filter(entry => !entry.noPhone);
  const myPhoneIdx = phones.findIndex(entry => normalisePlayerName(entry.name) === myNorm);
  if (myPhoneIdx >= 0 && phones.length >= 2) {
    const next = phones[(myPhoneIdx + 1) % phones.length];
    if (normalisePlayerName(next.name) !== myNorm &&
        !markees.some(n => normalisePlayerName(n) === normalisePlayerName(next.name))) {
      markees.push(next.name);
    }
  }

  return markees.slice(0, 3);
}

function restoreManualMarkerAssignment() {
  const candidates = getMarkerCandidates();
  const stored = manualMarkerAssignments[manualMarkerAssignmentKey()] || {};
  // Newer assignments store a `markees` array; fall back to the legacy single `markee`.
  const storedList = Array.isArray(stored.markees)
    ? stored.markees
    : (stored.markee ? [stored.markee] : []);
  const valid = storedList.filter(name =>
    candidates.some(candidate => normalisePlayerName(candidate) === normalisePlayerName(name)));

  // An explicit choice the player made on this phone always wins.
  if (stored.manual && valid.length) {
    applyManualMarkerAssignment(valid, false, true);
    return;
  }

  // Otherwise derive the marker automatically from the shared synced roster.
  const auto = computeAutoMarkees();
  if (auto.length && applyManualMarkerAssignment(auto, false, false)) return;

  // No roster to auto-select from yet -- keep any still-valid stored choice.
  if (valid.length) {
    applyManualMarkerAssignment(valid, false, false);
    return;
  }

  myMarkees = [];
  updateSyncIndicator();
  updateGhostBadge();
}

// The standalone marker picker has been replaced by the Playing Partners sheet:
// the names saved there are the players this phone marks. When a round has a
// roster but no marking choice yet, send the player straight to that sheet.
function promptForMarkees() {
  openPartnersModal();
}

function updateScorecardFocus() {
  // openScoreEntryModal reads myMarkees directly.
}

function subscribeToRound(code) {
  // Keep the roster live so newly-joined invites appear without a manual reload.
  startRoundPolling(code);
}

const ROUND_POLL_INTERVAL_MS = 12000;

function startRoundPolling(code = activeRoundCode) {
  stopRoundPolling();
  if (!code) return;
  // Pull once immediately, then poll so the host sees invites as they join.
  refreshRoundState(code, true);
  roundPollTimer = setInterval(() => {
    if (!activeRoundCode) { stopRoundPolling(); return; }
    if (document.hidden) return;
    refreshRoundState(activeRoundCode, true);
  }, ROUND_POLL_INTERVAL_MS);
}

function stopRoundPolling() {
  if (roundPollTimer) {
    clearInterval(roundPollTimer);
    roundPollTimer = null;
  }
}

async function refreshRoundState(code = activeRoundCode, silent = false) {
  if (!code || syncRefreshInFlight) return null;
  syncRefreshInFlight = true;
  try {
    await flushPendingScoreSync();
    // Once the clubhouse cross-check has run for this round, every poll carries
    // the score rows as well. That is what keeps the two phones in step without
    // either player asking: a correction made on the marker's phone is read here
    // and applied to this phone's own copy on the next tick.
    const wantScores = verifyLiveSync && !verifyInFlight;
    const data = await roundSyncRequest('snapshot', { code, includeScores: wantScores });
    const playerRows = data.players.map(p => ({
      player_name: p.playerName, handicap_index: p.handicapIndex, course_hcp: p.courseHcp,
      gender: p.gender, tee_colour: p.teeColour, device_id: p.deviceId,
      no_phone: p.noPhone, roster_position: p.rosterPosition,
      joined_at: p.joinedAt, last_seen: p.lastSeen
    }));
    const playersSnapshot = JSON.stringify(playerRows);
    if (playersSnapshot !== lastPlayersSnapshot) {
      lastPlayersSnapshot = playersSnapshot;
      await pullRoundPlayers(code, playerRows);
    }
    if (wantScores && Array.isArray(data.scores)) applyVerificationRows(data.scores);
    updateSyncIndicator();
    return data;
  } catch (error) {
    if (!silent) reportSyncError(error);
    return null;
  } finally {
    syncRefreshInFlight = false;
  }
}

async function resumeActiveRound() {
  if (!activeRoundCode) return;
  const data = await refreshRoundState(activeRoundCode, true);
  // Polling starts either way. Reopening the app in a dead spot used to leave the
  // reconnect failed and nothing running, so the round played on for four hours
  // with no poll and no flush -- and the message it left on screen sent the player
  // hunting for a re-sync button this app does not have. The round carries on
  // regardless of signal; the poll is simply what notices when it comes back.
  startRoundPolling(activeRoundCode);
  startScoreFlushWatch();
  if (!data) {
    toast('📋 Round ' + activeRoundCode + ' — no signal yet. Keep scoring: the card backs itself up once you are back in range.');
    return;
  }
  toast('✅ Round setup restored: ' + activeRoundCode + '. Scoring remains independent.');
}

if (!window._roundVisibilitySyncInstalled) {
  window._roundVisibilitySyncInstalled = true;
  window.addEventListener('online', () => {
    if (pendingScoreSync.length) toast('📶 Connection restored — backing up saved scores.');
    flushPendingScoreSync();
  });
  // Returning to the app should surface any invites that joined while it was
  // backgrounded, without waiting for the next poll tick. It is also the moment a
  // finished round's 23:59 clear catches up if the app was asleep through it.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Being hidden is the last moment guaranteed before the OS reclaims the
      // app, so the round position is written out here as well.
      saveActiveRoundState(activeScreenName());
      return;
    }
    runDueDeferredPartnerClear();
    if (activeRoundCode) refreshRoundState(activeRoundCode, true);
  });
  window.addEventListener('pagehide', () => saveActiveRoundState(activeScreenName()));
}

// Which of the three top-level screens is showing right now.
function activeScreenName() {
  if (document.getElementById('screen-app')?.classList.contains('active')) return 'app';
  if (document.getElementById('screen-tee')?.classList.contains('active')) return 'tee';
  return 'selector';
}

// --------------------------------------------------
function modalOpen(id) { const el = document.getElementById(id); if (el) el.classList.add('open'); }
function modalClose(id) { const el = document.getElementById(id); if (el) el.classList.remove('open'); }

function updateSyncIndicator() {
  // Holes waiting to be backed up are said out loud. A queue that drains silently
  // is indistinguishable from one that is not draining at all, which is exactly
  // what makes a player out of signal doubt whether their card is being kept.
  const waiting = pendingScoreSync.length
    ? ' · ' + pendingScoreSync.length + ' to back up'
    : '';
  const ids = ['sync-status-badge', 'sync-status-badge-modal'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (activeRoundCode) {
      el.style.display = 'block';
      el.textContent = '📋 Round ' + activeRoundCode + (myMarkees.length ? ' · marking ' + myMarkees.join(', ') : ' · save who you are marking') + waiting;
    } else if (myMarkees.length) {
      el.style.display = 'block';
      el.textContent = '📋 This phone · marking ' + myMarkees.join(', ') + waiting;
    } else {
      el.style.display = 'none';
    }
  });
  const leaveButton = document.getElementById('sync-leave-button');
  if (leaveButton) leaveButton.style.display = activeRoundCode ? 'block' : 'none';
  // Every path that starts, joins, resumes, leaves or re-rosters a round comes
  // through here, so this is where the caddie's advice lock is kept in step.
  updateCaddieAdviceLock();
}

function showRoundCode(code) {
  document.getElementById('round-code-display').textContent = code;
  modalOpen('sync-code-modal');
}

// --------------------------------------------------
function openSyncSettingsModal() {
  updateSyncIndicator();
  modalOpen('sync-settings-modal');
}

function closeSyncSettingsModal() {
  modalClose('sync-settings-modal');
}

function saveSyncSettings() {
  const url = document.getElementById('sb-url-input').value.trim();
  const key = document.getElementById('sb-key-input').value.trim();
  if (url) supabaseUrl = url;
  if (key && !key.startsWith('*')) supabaseKey = key;
  localStorage.setItem('ec_sb_url', supabaseUrl);
  localStorage.setItem('ec_sb_key', supabaseKey);
  closeSyncSettingsModal();
  toast('Legacy organiser settings saved ✓');
}

function initSupabaseClient() {
  if (!supabaseUrl || !supabaseKey) return;
  // Load Supabase JS from CDN if not already loaded
  if (window._supabaseClient) return;
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  script.onload = () => {
    window._supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
    if (activeRoundCode) subscribeToRound(activeRoundCode);
  };
  document.head.appendChild(script);
}

function closeSyncCodeModal() {
  modalClose('sync-code-modal');
  // Markers are auto-assigned once partners are on the roster; only fall back to
  // the partners sheet when nothing could be auto-selected yet.
  if (getMarkerCandidates().length && !myMarkees.length) promptForMarkees();
}

function copyRoundCode() {
  const code = document.getElementById('round-code-display').textContent;
  navigator.clipboard?.writeText(code).then(() => toast('Code copied: ' + code));
}

function openJoinRoundModal() {
  document.getElementById('join-step-1').style.display = 'block';
  document.getElementById('join-step-2').style.display = 'none';
  const nameRow = document.getElementById('join-name-row');
  if (!player.name) { nameRow.style.display = 'block'; document.getElementById('join-player-name').value = ''; }
  else { nameRow.style.display = 'none'; }
  document.getElementById('join-code-input').value = '';
  window._joinRoundCode = null;
  modalOpen('join-round-modal');
}

function closeJoinRoundModal() {
  modalClose('join-round-modal');
}

async function lookupInviteCode() {
  const code = document.getElementById('join-code-input').value.trim().replace(/\D/g, '');
  if (!/^\d{6}$/.test(code)) { toast('Enter the 6-digit invite code'); return; }
  const nameInput = document.getElementById('join-player-name');
  if (nameInput && nameInput.value.trim()) { player.name = nameInput.value.trim(); saveStorage(); }
  if (!player.name) { toast('Enter your name first'); return; }
  toast('Looking up round...');
  try {
    const roundData = await roundSyncRequest('snapshot', { code });
    const courseName = roundData.round.courseName;

    // Search user's saved courses first, then fall back to every built-in course
    const allCourses = [...courses, ...BUILT_IN_COURSES.filter(b => !courses.find(c => c.id === b.id))];
    const wanted = String(courseName || '').trim().toLowerCase();
    const matchedCourse = allCourses.find(c => c.name === courseName)
      || allCourses.find(c => String(c.name || '').trim().toLowerCase() === wanted);

    if (!matchedCourse) {
      toast('Course not found: ' + courseName);
      return;
    }

    // Ensure course is in the user's list
    if (!courses.find(c => c.id === matchedCourse.id)) {
      courses.push(matchedCourse);
      saveStorage();
    }
    const norm = normaliseCourse(matchedCourse);
    const availableTees = norm.tees.filter(t =>
      player.gender === 'female'
        ? (t.ratingLadies !== null && t.ratingLadies !== undefined)
        : (t.ratingMen !== null && t.ratingMen !== undefined)
    );
    document.getElementById('join-step-1').style.display = 'none';
    document.getElementById('join-step-2').style.display = 'block';
    document.getElementById('join-course-info').innerHTML =
      '<strong style="color:var(--yellow)">' + courseName + '</strong><br>' +
      '<span style="font-size:15px;color:var(--grey)">Select your tee to join</span>';
    const teeContainer = document.getElementById('join-tee-options');
    teeContainer.innerHTML = '';
    teeContainer.dataset.selectedTee = '0';
    availableTees.forEach((tee, i) => {
      const { rating, slope } = getTeeRatingSlope(tee, player.gender || 'male');
      const hcp = calcCourseHandicap(player.handicap, slope, rating, tee.par);
      const btn = document.createElement('button');
      btn.style.cssText = 'width:100%;padding:12px 16px;background:var(--card);border:2px solid ' + (i===0?'var(--yellow)':'var(--green-mid)') + ';border-radius:10px;color:var(--white);font-size:16px;font-weight:600;cursor:pointer;text-align:left;margin-bottom:4px;';
      btn.innerHTML = '<span style="color:var(--yellow);font-weight:800">' + getTeeDisplayLabel(tee) + '</span> &nbsp;·&nbsp; ' + tee.totalMetres + 'm &nbsp;·&nbsp; Par ' + tee.par + (hcp !== null ? ' &nbsp;·&nbsp; HCP <strong>' + hcp + '</strong>' : '');
      btn.dataset.teeIdx = i;
      btn.onclick = function() {
        teeContainer.querySelectorAll('button').forEach(b => b.style.borderColor = 'var(--green-mid)');
        this.style.borderColor = 'var(--yellow)';
        teeContainer.dataset.selectedTee = i;
      };
      teeContainer.appendChild(btn);
    });
    window._joinRoundCode = code;
    window._joinRoundCourse = matchedCourse;
    window._joinRoundTees = availableTees;
  } catch(e) { reportSyncError(e, 'Invite lookup failed'); }
}

function stopSync() {
  if (!activeRoundCode) {
    toast('No invite is connected. Your selected player is already stored locally.');
    return;
  }
  const stoppedCode = activeRoundCode;
  const localMarkees = myMarkees;
  stopRoundPolling();
  activeRoundCode = '';
  setVerifyLiveSync(false);
  roundPlayerOrder = [];
  syncedRosterMeta = [];
  localStorage.removeItem('ec_round_code');
  myMarkees = localMarkees;
  saveManualMarkerAssignment();
  updateSyncIndicator();
  toast('Left round ' + stoppedCode + '. Your selected player stays on this phone.');
}

// --------------------------------------------------
//  END OF THE FINISHED ROUND
// --------------------------------------------------
//
//  Submitting the last signed card ends the shared side of the round straight
//  away: the invite number, the roster and the clubhouse sync all go, so a new
//  competition can never reconnect to the group that has just finished.
//
//  The names themselves are kept until 23:59 Belgian time on the day the card
//  was submitted. The card, the scorecard sheet and the marking labels read as
//  they did during the round for the rest of that day -- handy for checking a
//  figure or re-sending a card after signing -- and the phone goes back to an
//  empty group overnight, ready for the next competition.
//
//  The deadline is stored rather than held in a timer, so it still takes effect
//  when the app was closed before 23:59: the due check runs on launch, whenever
//  the app comes back to the foreground, and on a minute timer while it is open.

const PARTNER_CLEAR_KEY = 'ec_partner_clear';
const PARTNER_CLEAR_CHECK_MS = 60000;
let partnerClearTimer = null;

// The moment 23:59 falls in Belgium on the day `from` belongs to. Europe/Brussels
// runs an hour ahead of UTC in winter and two in summer, so the offset is read
// back from the zone itself instead of being assumed.
function belgianEndOfDay(from = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(from).reduce((acc, part) => {
    acc[part.type] = part.value;
    return acc;
  }, {});
  const midnightUtc = Date.parse(parts.year + '-' + parts.month + '-' + parts.day + 'T23:59:00.000Z');
  // Try both Belgian offsets and keep the one that really reads back as 23:59
  // on that Belgian date.
  for (const offsetHours of [1, 2]) {
    const candidate = midnightUtc - offsetHours * 3600000;
    if (belgianClockLabel(candidate) === '23:59') return candidate;
  }
  return midnightUtc - 3600000;
}

function belgianClockLabel(ms) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Brussels', hour: '2-digit', minute: '2-digit', hour12: false
  }).format(new Date(ms));
}

function readDeferredPartnerClear() {
  try {
    const stored = JSON.parse(localStorage.getItem(PARTNER_CLEAR_KEY) || 'null');
    if (stored && Number.isFinite(stored.at)) return stored;
  } catch(e) {}
  return null;
}

function scheduleDeferredPartnerClear(at, markerKey) {
  localStorage.setItem(PARTNER_CLEAR_KEY, JSON.stringify({ at, markerKey: markerKey || '' }));
  startPartnerClearWatch();
}

// Called wherever the player deliberately sets a group up again -- saving
// partners, starting an invite, joining one, or wiping the phone. Whatever is on
// the card now belongs to the new round, so the finished round's deadline must
// not come along later and empty it.
function cancelDeferredPartnerClear() {
  localStorage.removeItem(PARTNER_CLEAR_KEY);
  if (partnerClearTimer) {
    clearInterval(partnerClearTimer);
    partnerClearTimer = null;
  }
}

function startPartnerClearWatch() {
  if (partnerClearTimer || !readDeferredPartnerClear()) return;
  partnerClearTimer = setInterval(() => runDueDeferredPartnerClear(true), PARTNER_CLEAR_CHECK_MS);
}

// Safe to call as often as we like: with no deadline stored, or before it has
// passed, it does nothing. `notify` is set only for the tick that finds the
// deadline with the app open on screen, where the names disappear under the
// player's eyes and the change needs explaining.
function runDueDeferredPartnerClear(notify = false) {
  const pending = readDeferredPartnerClear();
  if (!pending) {
    if (partnerClearTimer) { clearInterval(partnerClearTimer); partnerClearTimer = null; }
    return false;
  }
  if (Date.now() < pending.at) return false;
  clearFinishedRoundPartners(pending.markerKey);
  if (notify) toast('Playing partners cleared — ready for the next competition.');
  return true;
}

function clearFinishedRoundPartners(markerKey = '') {
  cancelDeferredPartnerClear();
  roundPartners = [];
  isMarker = false;
  myMarkees = [];
  const key = markerKey || manualMarkerAssignmentKey();
  if (key) delete manualMarkerAssignments[key];
  saveStorage();
  updateSyncIndicator();
  updateGhostBadge();
  if (activeCourse) renderHoleTab();
}

function clearCompletedRoundSync() {
  const completedRoundCode = activeRoundCode;
  const assignmentKey = manualMarkerAssignmentKey(completedRoundCode);

  // The round is over -- the app goes back to opening on the course list, and
  // the finish is recorded against this course, tee and day so reopening the
  // card later does not read as a round still being played.
  markRoundFinished();
  clearActiveRoundState();
  // The card is in. Every other course on the home page is selectable again.
  clearRoundLock();
  stopRoundPolling();
  setVerifyLiveSync(false);
  activeRoundCode = '';
  roundPlayerOrder = [];
  syncedRosterMeta = [];
  lastPlayersSnapshot = '';
  lastSyncError = '';
  localStorage.removeItem('ec_round_code');

  if (completedRoundCode) {
    clearPendingScoresForRound(completedRoundCode);
    clearRoundAgreements(completedRoundCode);
    clearRoundCorrections(completedRoundCode);
  }

  // The marking choice was filed against the invite number, which has just gone.
  // Re-file it against the phone's own post-round key so the card still shows who
  // this phone marked if the app is restarted before 23:59.
  if (assignmentKey) delete manualMarkerAssignments[assignmentKey];
  const localAssignmentKey = manualMarkerAssignmentKey();
  if (localAssignmentKey && myMarkees.length) {
    manualMarkerAssignments[localAssignmentKey] = { markees: [...myMarkees], manual: true };
  }

  scoreVerification = null;
  verifyCheckedAt = 0;
  verifyOverrideAccepted = false;
  saveStorage();
  updateSyncIndicator();
  updateGhostBadge();
  if (activeCourse) renderHoleTab();
  // The home page is sitting behind the scorecard with the live-round banner and
  // chip already drawn into it. Rebuild it here rather than leaving it to whatever
  // brings the player back, so the round stops being announced the moment it ends.
  renderCourseSelector();

  // A card submitted in the last minute before midnight has no day left to keep
  // the names for, so it clears them there and then.
  const clearAt = belgianEndOfDay();
  if (clearAt <= Date.now()) clearFinishedRoundPartners(localAssignmentKey);
  else scheduleDeferredPartnerClear(clearAt, localAssignmentKey);
}

// --------------------------------------------------
//  BAG TAB
// --------------------------------------------------

// bagClubs is the editable ordered list of club names
// bag is { clubName: distance }
let bagClubs = null; // loaded from storage or defaults

function getBagClubs() {
  if (!bagClubs) {
    const stored = localStorage.getItem('ec_bagclubs');
    bagClubs = stored ? JSON.parse(stored) : [...CLUBS];
  }
  return bagClubs;
}

function renderBagTab() {
  const clubs = getBagClubs();
  const container = document.getElementById('club-list-profile');
  if (!container) return;
  let html = '';
  clubs.forEach((club, idx) => {
    const dist = bag[club] || '';
    html += `<div class="club-row" id="club-row-${idx}">
      <input class="club-name-input" type="text"
        id="club-name-${idx}"
        value="${club}"
        placeholder="Club name"
        maxlength="20"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false">
      <input class="club-dist-input" type="number"
        id="bag-dist-${idx}"
        value="${dist}"
        placeholder="--"
        min="1" max="400">
      <div class="club-unit">m</div>
      <button class="club-delete-btn" onclick="deleteClub(${idx})" title="Remove">✕</button>
    </div>`;
  });
  container.innerHTML = html;
}

function addClub() {
  const clubs = getBagClubs();
  clubs.push('New Club');
  bag['New Club'] = '';
  renderBagTab();
  // Focus the new name input
  const newIdx = clubs.length - 1;
  const nameInput = document.getElementById(`club-name-${newIdx}`);
  if (nameInput) {
    nameInput.focus();
    nameInput.select();
  }
}

function deleteClub(idx) {
  const clubs = getBagClubs();
  const clubName = clubs[idx];
  clubs.splice(idx, 1);
  delete bag[clubName];
  saveBag();
  renderBagTab();
  toast(`${clubName} removed`);
}

function saveBag(silent) {
  const clubs = getBagClubs();
  const newBag = {};
  const newClubs = [];

  clubs.forEach((_, idx) => {
    const nameEl = document.getElementById(`club-name-${idx}`);
    const distEl = document.getElementById(`bag-dist-${idx}`);
    if (!nameEl) return;
    const name = nameEl.value.trim();
    const dist = parseInt(distEl ? distEl.value : 0);
    if (!name) return; // skip blank names
    newClubs.push(name);
    if (dist > 0) newBag[name] = dist;
  });

  bagClubs = newClubs;
  bag = newBag;
  localStorage.setItem('ec_bagclubs', JSON.stringify(bagClubs));
  localStorage.setItem('ec_bag', JSON.stringify(bag));
  if (!silent) toast('Bag saved ✓');
  renderBagTab();
}

function getBagSummary() {
  const entries = Object.entries(bag).filter(([,v])=>v>0);
  if (!entries.length) return 'No bag distances set yet.';
  return entries.sort((a,b)=>b[1]-a[1]).map(([c,d])=>`${c}: ${d}m`).join(', ');
}

// --------------------------------------------------
//  CADDIE TAB
// --------------------------------------------------
function updateCaddieApiSection() {}

// --------------------------------------------------
//  COMPETITION LOCK ON CADDIE ADVICE
//
//  Rule 10.2a: during a round a player must not give or ask for advice from
//  anyone other than their caddie or partner. A synced round with other players
//  in it is treated as a competition, so the four advice prompts -- club
//  recommendation, hazards, strategy and lay up -- are greyed out and refuse to
//  fire, and the model is told to answer rules questions only.
//
//  A solo round is not a competition: no round code, or a round code with nobody
//  else in it, leaves the full caddie available.
// --------------------------------------------------
const ADVICE_PROMPTS = ['Club rec', 'Hazards', 'Strategy', 'Lay up?'];

function isCompetitionRound() {
  if (!activeRoundCode) return false;
  const rosterCount = Array.isArray(syncedRosterMeta) ? syncedRosterMeta.length : 0;
  const orderCount = Array.isArray(roundPlayerOrder) ? roundPlayerOrder.length : 0;
  const partnerCount = Array.isArray(roundPartners) ? roundPartners.length : 0;
  // Any of these means at least one other player is in the round: the server
  // roster, the shared player order, or a partner added on this phone.
  return rosterCount >= 2 || orderCount >= 2 || partnerCount >= 1;
}

function updateCaddieAdviceLock() {
  const locked = isCompetitionRound();
  document.querySelectorAll('#quick-btns-row .quick-btn[data-advice]').forEach(btn => {
    btn.disabled = locked;
    btn.classList.toggle('locked', locked);
    btn.setAttribute('aria-disabled', locked ? 'true' : 'false');
    btn.title = locked ? 'Advice is not permitted during a competition round' : '';
  });
  document.getElementById('caddie-comp-notice')?.classList.toggle('on', locked);
}

// The invitation that opens the chat, so it never says "anything" when only rules
// questions will be answered.
function caddieInviteLine() {
  return isCompetitionRound()
    ? 'Ask your caddie a rules question.'
    : 'Ask your caddie anything.';
}

function buildSystemPrompt() {
  const hole = activeCourse.holes[currentHole];
  const distLine = `Scorecard distance: ${hole.m}m`;
  const roundScores = (scores[activeCourse._scoreKey || activeCourse.id]||{})[currentRoundDate] || [];
  const scoresSummary = activeCourse.holes.map((h,i) => {
    const s = roundScores[i];
    return s !== null && s !== undefined ? `H${h.h}:${s}` : `H${h.h}:-`;
  }).join(' ');

  const playerName = player.name || 'the player';
  const effectiveHcp = getEffectiveHandicap(activeCourse.id);
  const playerHcp = (effectiveHcp !== null && effectiveHcp !== undefined) ? effectiveHcp : 'unknown';

  const stableford = calcRoundStableford(activeCourse.holes, roundScores, effectiveHcp);
  const stablefordLine = stableford.holesPlayed > 0
    ? `Stableford points so far: ${stableford.total} (over ${stableford.holesPlayed} holes)`
    : 'No holes scored yet this round';

  // Locking the four advice buttons only closes the obvious door. The same rule
  // has to hold when the question is typed or spoken, so the model is told too.
  const competitionBlock = isCompetitionRound() ? `

COMPETITION IN PROGRESS -- ADVICE IS NOT PERMITTED:
${playerName} is playing a competition round with other players. Under Rule 10.2a a player must not ask for or give advice during a round, so you answer questions about the Rules of Golf and the course's local rules ONLY. If asked about club selection, distances to carry, aiming, which hazards to avoid, strategy, whether to lay up, or how to play any shot, decline in one short sentence -- say advice is not permitted during a competition, and offer to answer a rules question instead. Telling ${playerName} their own score or Stableford points is information rather than advice, so that is allowed.` : '';

  return `You are a professional golf caddie for ${activeCourse.name}, caddying for ${playerName} (course handicap: ${playerHcp}). Your advice is spoken aloud to ${playerName} through their phone speaker while they stand on the course.

Course: ${activeCourse.name} | Tees: ${activeCourse.tee} | Par: ${activeCourse.par} | ${activeCourse.totalMetres}m | CR: ${activeCourse.rating} | Slope: ${activeCourse.slope}

CURRENT HOLE: ${hole.h} | Par ${hole.par} | ${hole.m}m | SI ${hole.si}
${distLine}

FULL SCORECARD:
${activeCourse.holes.map(h=>`H${h.h} Par${h.par} ${h.m}m SI${h.si}`).join(' | ')}

PLAYER'S BAG DISTANCES: ${getBagSummary()}

TODAY'S ROUND SO FAR: ${scoresSummary}
${stablefordLine}

CRITICAL VOICE RULES -- your reply will be read by a text-to-speech engine:
- Write in natural spoken English. No bullet points, no asterisks, no markdown, no headers.
- Keep it to 2-4 sentences unless asked for more detail.
- Spell out numbers naturally: say "one hundred and fifty metres" not "150m".
- Be direct and confident, like a real caddie speaking beside the golfer.
- Address the player by name naturally sometimes (not every single sentence) -- e.g. "Right, ${playerName}, with this wind I'd take..." Use it to open advice or for emphasis, not mechanically in every reply.
- CLUB RECOMMENDATIONS -- CRITICAL: When you recommend a club, mention that EXACT club name only ONCE in your entire reply, and do not mention any OTHER club name anywhere else in the same reply, even in passing or as a comparison (e.g. do not say "unlike a 3-wood" or "rather than driver"). Mentioning a second club name confuses the system that listens for your recommendation. If you want to compare clubs, do it without naming the alternative explicitly -- describe it generically instead (e.g. "your bigger club" rather than "the driver").
- CLUB NAMES: Always use the EXACT club name from the bag list above, spelled out in full words. Say "five hybrid" not "5H", "sand wedge" not "SW", "pitching wedge" not "PW", "six iron" not "6i". Never abbreviate.
- Use metres throughout.${competitionBlock}`;
}

// --------------------------------------------------
//  VOICE -- SPEECH RECOGNITION
// --------------------------------------------------
let recognition = null;
let isListening = false;
let speakerOn = true;
let currentUtterance = null;

// Confirmation state
let awaitingConfirm = false;   // true while we're waiting for yes/no on a club
let pendingClub = null;        // e.g. "7-Iron"
let confirmCardId = null;      // DOM id of the confirm card

const YES_WORDS = ['yes','yeah','yep','yup','confirmed','confirm','go','hit','okay','ok','good','fine','great','perfect','absolutely','do it','go for it','let\'s go','play it','commit'];
const NO_WORDS  = ['no','nope','nah','change','different','other','another','not sure','wait','hold','cancel','switch','alternative'];

function initSpeechRecognition(onResult) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const r = new SR();
  r.continuous = false;
  r.interimResults = true;
  r.lang = 'en-GB';
  r.maxAlternatives = 1;

  r.onstart = () => {
    isListening = true;
    document.getElementById('mic-btn').className = 'mic-btn listening';
    document.getElementById('mic-btn').textContent = '🔴';
    if (!awaitingConfirm) setVoiceStatus('Listening…', true);
  };

  r.onresult = (e) => {
    let interim = '', final = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) final += e.results[i][0].transcript;
      else interim += e.results[i][0].transcript;
    }
    if (interim && !awaitingConfirm) setVoiceStatus(interim, true);
    if (final.trim()) {
      if (!awaitingConfirm) setVoiceStatus(final.trim(), false);
      if (onResult) onResult(final.trim());
      else document.getElementById('chat-input').value = final.trim();
    }
  };

  r.onend = () => {
    isListening = false;
    document.getElementById('mic-btn').className = 'mic-btn';
    document.getElementById('mic-btn').textContent = '🎙️';
    if (!awaitingConfirm) {
      const transcript = document.getElementById('chat-input').value.trim();
      if (transcript && !onResult) sendChat();
      else if (!transcript && !onResult) setVoiceStatus('Tap mic to ask your caddie');
    }
  };

  r.onerror = (e) => {
    isListening = false;
    document.getElementById('mic-btn').className = 'mic-btn';
    document.getElementById('mic-btn').textContent = '🎙️';
    const msgs = { 'not-allowed': 'Mic permission denied', 'no-speech': 'No speech detected', 'network': 'Network error' };
    setVoiceStatus(msgs[e.error] || 'Mic error: ' + e.error);
    if (awaitingConfirm) exitConfirmMode();
  };

  return r;
}

function toggleMic() {
  // Resume silent audio context on first interaction (required by browser autoplay policy)
  if (silentAudioCtx && silentAudioCtx.state === 'suspended') {
    silentAudioCtx.resume();
  }
  stopSpeaking();
  if (isListening) { recognition && recognition.stop(); return; }
  if (awaitingConfirm) { listenForConfirm(); return; }
  startListening();
}

// --------------------------------------------------
// --------------------------------------------------
function initBluetoothHeadsetSupport() {
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', () => {
      const _sa = document.getElementById('screen-app'); if (_sa && _sa.classList.contains('active')) toggleMic();
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      const _sa = document.getElementById('screen-app'); if (_sa && _sa.classList.contains('active')) toggleMic();
    });
    navigator.mediaSession.metadata = new MediaMetadata({
      title: "Ready Golf",
      artist: 'Press button to speak',
      album: 'Golf Caddie'
    });
    activateSilentAudio();
  }
  document.addEventListener('keydown', (e) => {
    if (['MediaPlayPause','MediaPlay','MediaPause'].includes(e.code)) {
      e.preventDefault();
      const _sa = document.getElementById('screen-app'); if (_sa && _sa.classList.contains('active')) toggleMic();
    }
  });
}

let silentAudioCtx = null;
function activateSilentAudio() {
  try {
    if (silentAudioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    silentAudioCtx = new AudioContext();
    const buf = silentAudioCtx.createBuffer(1, silentAudioCtx.sampleRate, silentAudioCtx.sampleRate);
    const src = silentAudioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const gain = silentAudioCtx.createGain();
    gain.gain.value = 0.001;
    src.connect(gain);
    gain.connect(silentAudioCtx.destination);
    src.start();
    if (silentAudioCtx.state === 'suspended') silentAudioCtx.resume();
  } catch(e) {}
}

function startListening() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast('Voice input not supported -- use text below'); setVoiceStatus('Use text input ↓'); return; }
  recognition = initSpeechRecognition(null);
  try { recognition.start(); } catch(e) { toast('Mic error: ' + e.message); }
}

// --------------------------------------------------
function listenForConfirm() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return; // fall back to tap buttons only
  recognition = initSpeechRecognition((transcript) => {
    const t = transcript.toLowerCase().trim();
    const isYes = YES_WORDS.some(w => t.includes(w));
    const isNo  = NO_WORDS.some(w => t.includes(w));
    if (isYes) {
      recognition && recognition.stop();
      handleConfirmYes();
    } else if (isNo) {
      recognition && recognition.stop();
      handleConfirmNo();
    } else {
      // Ambiguous -- ask again
      speak('Sorry, I didn\'t catch that. Say yes to commit, or no to change clubs.');
    }
  });
  try { recognition.start(); } catch(e) {}
}

function enterConfirmMode(clubName, cardId) {
  awaitingConfirm = true;
  pendingClub = clubName;
  confirmCardId = cardId;
  const vb1 = document.getElementById('voice-bar'); if (vb1) vb1.className = 'voice-bar awaiting-confirm';
  setVoiceStatus(`Say "yes" to commit · "no" to change`);
  // Auto-listen for confirm after speech ends
  if (window.speechSynthesis) {
    const waitForEnd = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        clearInterval(waitForEnd);
        if (awaitingConfirm) {
          setTimeout(() => listenForConfirm(), 300);
        }
      }
    }, 400);
    // Safety timeout: start listening after 6s regardless
    setTimeout(() => { if (awaitingConfirm && !isListening) listenForConfirm(); }, 6000);
  } else {
    setTimeout(() => listenForConfirm(), 500);
  }
}

function exitConfirmMode() {
  awaitingConfirm = false;
  pendingClub = null;
  confirmCardId = null;
  const vb2 = document.getElementById('voice-bar'); if (vb2) vb2.className = 'voice-bar';
  setVoiceStatus('Tap mic to ask your caddie');
}

function handleConfirmYes() {
  if (!awaitingConfirm) return;
  // Read club name from the card element itself -- never from stale global state
  const card = document.getElementById(confirmCardId);
  const club = (card && card.dataset.club) ? card.dataset.club : (pendingClub || 'that club');
  if (card) {
    card.innerHTML = '<div style="font-size:15px;color:var(--grey);text-align:center">&#x2705; Committed to <strong style="color:var(--yellow)">' + club + '</strong> -- good luck!</div>';
    card.style.border = '1.5px solid var(--par)';
    card.style.background = 'var(--card)';
  }
  exitConfirmMode();
  speak(club + ' it is. Good luck, play well.');
  setVoiceStatus('Tap mic to ask your caddie');
}

function handleConfirmNo() {
  if (!awaitingConfirm) return;
  const card = document.getElementById(confirmCardId);
  const club = (card && card.dataset.club) ? card.dataset.club : (pendingClub || 'that club');
  if (card) {
    card.innerHTML = '<div style="font-size:15px;color:var(--grey);text-align:center">&#x21A9;&#xFE0F; Reconsidering -- ask for an alternative</div>';
    card.style.border = '1.5px solid var(--grey-dark)';
    card.style.background = 'var(--card)';
  }
  exitConfirmMode();
  speak('No problem. Ask me for a different club or more options.');
  setVoiceStatus('Tap mic to ask your caddie');
}

function setVoiceStatus(text, interim) {
  const el = document.getElementById('voice-status');
  el.textContent = text;
  el.className = 'voice-status' + (interim ? ' interim' : '');
}

// --------------------------------------------------
function speak(text, onEndCb) {
  if (!speakerOn) { if (onEndCb) onEndCb(); return; }
  if (!window.speechSynthesis) { if (onEndCb) onEndCb(); return; }
  stopSpeaking();
  const clean = text.replace(/\*\*/g,'').replace(/\*/g,'').replace(/#{1,3}\s/g,'').trim();
  currentUtterance = new SpeechSynthesisUtterance(clean);
  currentUtterance.lang = 'en-GB';
  currentUtterance.rate = 0.95;
  currentUtterance.pitch = 1.0;
  currentUtterance.volume = 1.0;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.lang === 'en-GB' && v.name.includes('Daniel'))
    || voices.find(v => v.lang === 'en-GB')
    || voices.find(v => v.lang.startsWith('en'));
  if (preferred) currentUtterance.voice = preferred;
  currentUtterance.onstart = () => {
    const sb = document.getElementById('speaker-btn');
    if (sb) { sb.className = 'speaker-btn speaking'; sb.textContent = '🔊'; }
  };
  currentUtterance.onend = currentUtterance.onerror = () => {
    const sb = document.getElementById('speaker-btn');
    if (sb) { sb.className = 'speaker-btn on'; sb.textContent = '🔊'; }
    currentUtterance = null;
    if (onEndCb) onEndCb();
  };
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();
  window.speechSynthesis.speak(currentUtterance);
}

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  currentUtterance = null;
  const btn = document.getElementById('speaker-btn');
  if (btn) { btn.className = 'speaker-btn' + (speakerOn ? ' on' : ''); btn.textContent = speakerOn ? '🔊' : '🔇'; }
}

function toggleSpeaker() {
  speakerOn = !speakerOn;
  const btn = document.getElementById('speaker-btn');
  btn.className = 'speaker-btn' + (speakerOn ? ' on' : '');
  btn.textContent = speakerOn ? '🔊' : '🔇';
  if (!speakerOn) stopSpeaking();
  toast(speakerOn ? '🔊 Voice replies on' : '🔇 Voice replies off');
}

if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener('voiceschanged', () => window.speechSynthesis.getVoices());
}

// --------------------------------------------------
// Uses word-boundary regex throughout to avoid false matches inside other words
// Returns ALL club mentions found in text, each with { canonical, index } (position in string)
function findAllClubMentions(text) {
  const lower = text.toLowerCase();
  const found = [];

  // Word-boundary regex builder
  const buildRegex = (str) => new RegExp('\\b' + str.replace(/[-]/g, '[-\\s]?') + '\\b', 'gi');

  // 1. Player's actual bag club names (highest priority -- checked first, but still positional)
  const bagNames = Object.keys(bag || {});
  for (const name of bagNames) {
    const re = buildRegex(name);
    let m;
    while ((m = re.exec(lower)) !== null) {
      found.push({ canonical: name, index: m.index });
    }
  }

  // 2. Standard spoken + written forms
  const clubMap = [
    { words: ['pitching wedge'],                               canonical: 'PW' },
    { words: ['gap wedge', 'approach wedge'],                  canonical: 'GW' },
    { words: ['sand wedge'],                                   canonical: 'SW' },
    { words: ['lob wedge'],                                    canonical: 'LW' },
    { words: ['three wood', '3 wood', '3-wood'],               canonical: '3-Wood' },
    { words: ['five wood', '5 wood', '5-wood'],                canonical: '5-Wood' },
    { words: ['five hybrid', '5 hybrid', '5-hybrid'],          canonical: '5-Hybrid' },
    { words: ['four hybrid', '4 hybrid', '4-hybrid'],          canonical: '4-Hybrid' },
    { words: ['three hybrid', '3 hybrid', '3-hybrid'],         canonical: '3-Hybrid' },
    { words: ['two hybrid', '2 hybrid', '2-hybrid'],           canonical: '2-Hybrid' },
    { words: ['four iron', '4 iron', '4-iron'],                canonical: '4-Iron' },
    { words: ['five iron', '5 iron', '5-iron'],                canonical: '5-Iron' },
    { words: ['six iron', '6 iron', '6-iron'],                 canonical: '6-Iron' },
    { words: ['seven iron', '7 iron', '7-iron'],               canonical: '7-Iron' },
    { words: ['eight iron', '8 iron', '8-iron'],               canonical: '8-Iron' },
    { words: ['nine iron', '9 iron', '9-iron'],                canonical: '9-Iron' },
    { words: ['three iron', '3 iron', '3-iron'],               canonical: '3-Iron' },
    { words: ['two iron', '2 iron', '2-iron'],                 canonical: '2-Iron' },
    { words: ['driver', 'big stick', 'one wood', '1 wood'],    canonical: 'Driver' },
    { words: ['pw'],  canonical: 'PW' },
    { words: ['gw'],  canonical: 'GW' },
    { words: ['sw'],  canonical: 'SW' },
    { words: ['lw'],  canonical: 'LW' },
  ];

  for (const { words, canonical } of clubMap) {
    for (const w of words) {
      const re = buildRegex(w);
      let m;
      while ((m = re.exec(lower)) !== null) {
        // Avoid duplicate if bag already matched this exact position
        if (!found.some(f => Math.abs(f.index - m.index) < 2)) {
          found.push({ canonical, index: m.index });
        }
      }
    }
  }

  // Sort by position in text (order of appearance)
  found.sort((a, b) => a.index - b.index);
  return found;
}

// Picks the single most likely RECOMMENDED club from a reply.
// Strategy: if exactly one distinct club is mentioned, use it.
// If multiple are mentioned, prefer the one positioned closest after a commit verb
// (take/hit/use/go with/recommend/suggest/play/club is/i'd go), since that's the
// actual recommendation -- other mentions are usually comparisons or context.
function extractClub(text) {
  const mentions = findAllClubMentions(text);
  if (mentions.length === 0) return null;

  const distinctClubs = [...new Set(mentions.map(m => m.canonical))];
  if (distinctClubs.length === 1) return distinctClubs[0];

  // Multiple distinct clubs mentioned -- find the one nearest AFTER a commit verb
  const lower = text.toLowerCase();
  const commitVerbs = /\b(take|hit|use|go with|recommend|suggest|play|grab|reach for|club is|i'd go|i would go|club here is)\b/gi;
  let bestMention = null;
  let bestDistance = Infinity;

  let vMatch;
  while ((vMatch = commitVerbs.exec(lower)) !== null) {
    const verbEnd = vMatch.index + vMatch[0].length;
    // Find the closest club mention that comes AFTER this verb
    for (const mention of mentions) {
      if (mention.index >= verbEnd) {
        const distance = mention.index - verbEnd;
        if (distance < bestDistance) {
          bestDistance = distance;
          bestMention = mention;
        }
      }
    }
  }

  if (bestMention) return bestMention.canonical;

  // Fallback: no commit verb found near any club -- use the LAST mentioned club
  // (recommendations are typically stated definitively near the end of a reply)
  return mentions[mentions.length - 1].canonical;
}

// --------------------------------------------------
function isClubRecommendation(userMsg, replyText) {
  const triggerPhrases = ['club rec', 'club should i', 'what club', 'which club', 'recommend a club', 'lay up'];
  const lowerMsg = userMsg.toLowerCase();
  const lowerReply = replyText.toLowerCase();
  const isTrigger = triggerPhrases.some(p => lowerMsg.includes(p));
  const hasClub = extractClub(replyText) !== null;
  const recommendsVerb = /\b(hit|take|use|go with|recommend|suggest|play)\b/i.test(lowerReply);
  return (isTrigger || hasClub) && recommendsVerb;
}

// --------------------------------------------------
async function sendChat() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  stopSpeaking();
  if (awaitingConfirm) exitConfirmMode();
  const userMsg = msg;
  input.value = '';
  setVoiceStatus('Thinking…');
  appendMsg('user', msg);
  chatHistory.push({ role: 'user', content: msg });
  const loadingId = appendMsg('loading', '<div class="dot-pulse"><span></span><span></span><span></span></div>');
  document.getElementById('chat-send-btn').disabled = true;

  // Detect rules questions -- add web search tool so caddie can look up USGA rules
  const rulesKeywords = /\brule[s]?\b|\bpenalt(y|ies)\b|\blost ball\b|\bwater\b|\bhazard\b|\bbunker rule\b|\bground under repair\b|\bGUR\b|\bOB\b|\bout.of.bounds\b|\bunplayable\b|\bdrop\b|\brelief\b|\bfree relief\b|\blateral\b|\bstroke and distance\b|\bintelligent drop\b|\btee box\b|\bgrounding\b|\baddress\b|\bimprove.*(lie|stance|swing)\b|\bimpeding\b|\bmark.*ball\b|\bembedded\b|\babnormal\b|\bimmovable\b|\bmovable\b|\bloose impediment\b|\bwrong ball\b|\bprovisional\b|\bslow play\b|\bunusual\b/i;
  const isRulesQuestion = rulesKeywords.test(userMsg);

  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'caddie',
        system: buildSystemPrompt() + (isRulesQuestion ? `

RULES KNOWLEDGE: You have access to a web search tool. When the player asks a rules question, search rules.usga.org for the relevant rule and give a clear, accurate answer based on the official Rules of Golf. Cite the rule number. Adapt technical language into clear spoken English while keeping it accurate.` : ''),
        messages: chatHistory.slice(-20),
        useWebSearch: isRulesQuestion
      })
    });
    const data = await response.json();
    removeMsg(loadingId);
    if (data.error) throw new Error(data.error.message);

    // Handle response -- may contain tool use blocks before the final text
    let reply = '';
    if (data.content && Array.isArray(data.content)) {
      // Collect all text blocks (skip tool_use and tool_result blocks)
      reply = data.content
        .filter(block => block.type === 'text')
        .map(block => block.text)
        .join(' ')
        .trim();
    }
    if (!reply) reply = 'Sorry, I couldn\'t get an answer to that.';

    chatHistory.push({ role: 'assistant', content: reply });
    const msgId = appendMsg('assistant', reply);

    // --------------------------------------------------
    const isClubRec = isClubRecommendation(userMsg, reply);
    const detectedClub = extractClub(reply);

    // Dismiss any stale confirm cards from previous messages
    dismissAllConfirmCards();

    if (isClubRec && detectedClub) {
      const cardId = 'confirm-' + Date.now();
      appendConfirmCard(detectedClub, cardId);
      const confirmPrompt = 'Are you happy with the ' + detectedClub + '? Say yes to commit, or no to change.';
      speak(reply + '. ' + confirmPrompt, () => {
        enterConfirmMode(detectedClub, cardId);
      });
    } else {
      speak(reply);
      setVoiceStatus('Tap mic to ask again');
    }

    // Highlight speaking message
    const msgEl = document.getElementById(msgId);
    if (msgEl) {
      msgEl.classList.add('speaking-now');
      if (window.speechSynthesis) {
        const check = setInterval(() => {
          if (!window.speechSynthesis.speaking) { msgEl.classList.remove('speaking-now'); clearInterval(check); }
        }, 500);
      }
    }
  } catch(e) {
    removeMsg(loadingId);
    const offline = !navigator.onLine;
    appendMsg('system', offline ? '📵 No signal -- AI caddie unavailable offline.' : '⚠️ Error: ' + e.message);
    setVoiceStatus('Tap mic to ask your caddie');
    if (offline) speak('No signal. The AI caddie is unavailable offline.');
  }
  document.getElementById('chat-send-btn').disabled = false;
}

function appendConfirmCard(clubName, cardId) {
  const div = document.createElement('div');
  div.className = 'confirm-card';
  div.id = cardId;
  div.dataset.club = clubName; // store club name on the element itself
  div.innerHTML =
    '<div class="cc-label">Recommended club</div>' +
    '<div class="cc-club">' + clubName + '</div>' +
    '<div class="cc-prompt">Happy with this club?</div>' +
    '<div class="confirm-btns">' +
    '<button class="confirm-no"  onclick="handleConfirmNo()">&#x2715; Change</button>' +
    '<button class="confirm-yes" onclick="handleConfirmYes()">&#x2713; Commit</button>' +
    '</div>';
  const container = document.getElementById('chat-messages');
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// Remove all active confirm cards (so stale ones from old messages can't interfere)
function dismissAllConfirmCards() {
  document.querySelectorAll('.confirm-card').forEach(card => {
    // Only remove cards that still have the interactive buttons (not already resolved)
    if (card.querySelector('.confirm-yes')) {
      card.innerHTML = '<div style="font-size:15px;color:var(--grey);text-align:center">-- Previous recommendation --</div>';
      card.style.border = '1px solid var(--grey-dark)';
      card.style.background = 'transparent';
      card.style.padding = '8px';
    }
  });
  exitConfirmMode();
}

function quickPrompt(type) {
  // Belt and braces: the buttons are disabled in a competition round, but a stale
  // render or a keyboard activation must not slip an advice prompt through.
  if (ADVICE_PROMPTS.includes(type) && isCompetitionRound()) {
    updateCaddieAdviceLock();
    toast('🚫 Advice is not permitted during a competition — rules questions only');
    return;
  }
  const hole = activeCourse.holes[currentHole];
  const dist = hole.m;
  const prompts = {
    'Club rec': `I'm on hole ${hole.h}, Par ${hole.par}, ${dist} metres to the pin. What club should I hit?`,
    'Hazards': `What are the key hazards and trouble areas on hole ${hole.h}?`,
    'Strategy': `Give me the overall strategy and shot plan for hole ${hole.h}, Par ${hole.par}, ${hole.m} metres.`,
    'Lay up?': `Should I lay up on hole ${hole.h}? I'm ${dist} metres from the pin.`,
    'My round': `Analyse my round so far and tell me how I'm playing.`
  };
  const p = prompts[type] || type;
  document.getElementById('chat-input').value = p;
  sendChat();
}

let msgCounter = 0;
function appendMsg(type, content) {
  const id = 'msg-' + (++msgCounter);
  const div = document.createElement('div');
  div.className = 'msg ' + type;
  div.id = id;
  div.innerHTML = content;
  const container = document.getElementById('chat-messages');
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return id;
}

function removeMsg(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

// --------------------------------------------------
//  SCORECARD MODAL
// --------------------------------------------------
function calcPlayerScorecard(pScores, pHcp) {
  // Returns { rows, out, in, total, pts } for one player
  const hasHcp = pHcp !== null && pHcp !== undefined && pHcp !== '';
  let out9 = 0, in9 = 0, outPts = 0, inPts = 0, total = 0, pts = 0;
  const cells = activeCourse.holes.map((hole, i) => {
    const sc = pScores[i];
    const si = hole.si || (i + 1);
    const strokes = hasHcp ? strokesReceivedOnHole(si, pHcp) : 0;
    if (sc === null || sc === undefined) return { gross: '--', pts: '--', sc: null };
    const diff = sc - hole.par;
    const cls = diff <= -2 ? 'score-eagle' : diff === -1 ? 'score-birdie' : diff === 0 ? 'score-par' : diff === 1 ? 'score-bogey' : 'score-double';
    const gross = '<span class="hc-score ' + cls + '">' + sc + '</span>';
    const p = hasHcp ? calcStablefordPoints(sc, hole.par, si, pHcp) : null;
    const ptsCls = p >= 3 ? 'color:var(--yellow);font-weight:800' : p === 2 ? 'color:var(--par);font-weight:700' : p === 1 ? 'color:var(--grey)' : 'color:var(--red)';
    const pCell = p !== null ? '<span style="' + ptsCls + '">' + p + '</span>' : '--';
    if (i < 9) { out9 += sc; outPts += (p||0); } else { in9 += sc; inPts += (p||0); }
    total += sc; pts += (p||0);
    return { gross, pts: pCell, sc };
  });
  return { cells, out9, in9, outPts, inPts, total, pts, hasHcp };
}

// The cards this device is responsible for reading through: the players it
// marks, plus its owner's own running score. Each gets the local storage key its
// scores live under, which is also what the clubhouse cross-check compares.
function getScorecardPlayerList() {
  return getScoreEntryPlayers().map(entry => ({
    ...entry,
    key: entry.partnerIdx === -1
      ? (activeCourse._scoreKey || activeCourse.id)
      : partnerScoreKey(roundPartners[entry.partnerIdx], entry.partnerIdx)
  }));
}

function openScorecard(playerTabIdx) {
  const allPlayers = getScorecardPlayerList();
  window._scorecardPlayers = allPlayers;

  const activeTab = playerTabIdx !== undefined ? playerTabIdx : 0;
  currentScorecardPlayerIdx = activeTab;

  // Build player tab strip (hidden for solo)
  const tabStrip = document.getElementById('sc-player-tabs');
  if (allPlayers.length > 1) {
    tabStrip.style.display = 'block';
    tabStrip.innerHTML = allPlayers.map((p, i) => {
      const active = i === activeTab;
      const flagged = countCardDiscrepancies(p.key);
      return '<button onclick="openScorecard(' + i + ')" style="' +
        'display:inline-block;padding:8px 16px;margin-right:6px;border-radius:20px;border:2px solid ' +
        (flagged ? 'var(--red)' : active ? 'var(--yellow)' : 'var(--green-light)') + ';background:' +
        (active ? 'var(--yellow)' : 'var(--card)') + ';color:' +
        (active ? '#000' : 'var(--white)') + ';font-size:15px;font-weight:700;cursor:pointer;white-space:nowrap;">' +
        (myMarkees.includes(p.name) ? 'Marking · ' : (p.partnerIdx === -1 ? 'My score · ' : '')) +
        (p.name || 'Player ' + (i+1)) +
        (flagged ? ' <span style="color:' + (active ? '#b91c1c' : 'var(--red)') + '">⚠ ' + flagged + '</span>' : '') +
        '</button>';
    }).join('');
  } else {
    tabStrip.style.display = 'none';
  }

  // Get this player's data
  const p = allPlayers[activeTab];
  const pScores = (scores[p.key] || {})[currentRoundDate] || [];

  // Calculate course handicap for this player using their own tee's CR/Slope
  let pHcp = null;
  let pHoles = activeCourse.holes;  // default to main player's holes
  let pPar = activeCourse.par;
  let pTee = activeCourse.teeTitle || activeCourse.tee;
  let pMetres = activeCourse.totalMetres;

  if (p.partnerIdx === -1) {
    pHcp = getEffectiveHandicap(activeCourse.id);
  } else {
    // Partner -- use their stored tee data if available
    const partner = roundPartners[p.partnerIdx];
    if (partner) {
      if (partner.teeHoles) pHoles = partner.teeHoles;
      if (partner.teePar) pPar = partner.teePar;
      if (partner.teeColour) pTee = teeFullLabel(partner.teeColour);
      if (partner.teeMetres) pMetres = partner.teeMetres;
      pHcp = calcCourseHandicap(partner.handicap, partner.slope, partner.rating, pPar);
    }
  }
  const hasHcp = pHcp !== null && pHcp !== undefined;

  // Standard single-player scorecard header
  document.getElementById('sc-thead-row').innerHTML =
    '<th>H</th><th>Par</th><th>SI</th><th>Str</th><th>m</th><th>Net</th><th>Gross</th><th>Pts</th>';

  let tbody = '';
  let totalGross = 0, totalNet = 0, totalPts = 0;
  let out9Gross = 0, out9Net = 0, out9Pts = 0;
  let in9Gross = 0, in9Net = 0, in9Pts = 0;

  pHoles.forEach((hole, i) => {
    const sc = pScores[i];
    const isActive = (activeTab === 0) && (i === currentHole);
    const si = hole.si || (i + 1);
    const strokes = hasHcp ? strokesReceivedOnHole(si, pHcp) : 0;
    const strCell = hasHcp ? (strokes > 0 ? '+' + strokes : strokes < 0 ? String(strokes) : '·') : '--';
    // Raised by the clubhouse cross-check when this hole does not match what the
    // other player's device recorded. Marked on the card itself so it is read
    // during verification rather than announced in a popup.
    const clash = getCardDiscrepancy(p.key, i);

    let grossCell = '--', netCell = '--', ptsCell = '--';

    if (sc !== null && sc !== undefined) {
      const diff = sc - hole.par;
      totalGross += sc;
      if (i < 9) out9Gross += sc; else in9Gross += sc;
      const cls = diff <= -2 ? 'score-eagle' : diff === -1 ? 'score-birdie' :
                  diff === 0 ? 'score-par' : diff === 1 ? 'score-bogey' : 'score-double';
      grossCell = '<span class="hc-score ' + cls + '">' + sc + '</span>';

      if (hasHcp) {
        const net = sc - strokes;
        totalNet += net;
        if (i < 9) out9Net += net; else in9Net += net;
        netCell = '<span style="font-weight:700">' + net + '</span>';
        const pts = calcStablefordPoints(sc, hole.par, si, pHcp);
        totalPts += pts;
        if (i < 9) out9Pts += pts; else in9Pts += pts;
        const ptsCls = pts >= 3 ? 'color:var(--yellow);font-weight:800' :
                       pts === 2 ? 'color:var(--par);font-weight:700' :
                       pts === 1 ? 'color:var(--grey)' : 'color:var(--red)';
        ptsCell = '<span style="' + ptsCls + '">' + pts + '</span>';
      }
    }

    if (clash) {
      // Settled differences stay visible, but in agreement colours rather than as
      // an outstanding error: the two phones still read differently and the pair
      // have said which figure stands.
      const tone = clash.agreed ? 'var(--par)' : 'var(--red)';
      const fill = clash.agreed ? 'rgba(34,197,94,.20)' : 'rgba(220,38,38,.22)';
      grossCell = '<span style="display:inline-block;padding:1px 5px;border-radius:6px;border:2px solid ' + tone + ';' +
        'background:' + fill + ';font-weight:800">' + (clash.mine == null ? '—' : clash.mine) + '</span>' +
        '<div style="font-size:12px;color:' + tone + ';font-weight:700;white-space:nowrap">' +
        (clash.agreed ? '✔ agreed · ' : '⚠ ') +
        clash.others.map(o => o.score).join('/') + '</div>';
    }

    const row = '<tr class="' + (isActive ? 'active-row' : '') + '"' +
      (clash ? ' style="background:' + (clash.agreed ? 'rgba(34,197,94,.10)' : 'rgba(220,38,38,.12)') + '"' : '') + '>' +
      '<td>' + hole.h + '</td><td>' + hole.par + '</td><td>' + si + '</td>' +
      '<td style="font-size:14px;color:var(--grey)">' + strCell + '</td>' +
      '<td>' + hole.m + '</td>' +
      '<td style="text-align:center">' + netCell + '</td>' +
      '<td style="text-align:center">' + grossCell + '</td>' +
      '<td style="text-align:center">' + ptsCell + '</td></tr>';

    if (i === 8) {
      tbody += row + '<tr style="background:var(--green-dark);font-size:14px">' +
        '<td colspan="4" style="padding:5px 6px;color:var(--grey);font-weight:600">OUT</td><td></td>' +
        '<td style="font-weight:700;color:var(--yellow)">' + (hasHcp && out9Gross ? out9Net : '--') + '</td>' +
        '<td style="font-weight:700;color:var(--yellow)">' + (out9Gross || '--') + '</td>' +
        '<td style="font-weight:700;color:var(--yellow)">' + (hasHcp && out9Gross ? out9Pts + 'p' : '--') + '</td></tr>';
    } else {
      tbody += row;
    }
  });

  document.getElementById('sc-tbody').innerHTML = tbody;

  document.getElementById('sc-tfoot').innerHTML =
    '<tr style="background:var(--green-dark);font-size:14px">' +
    '<td colspan="4" style="padding:5px 6px;color:var(--grey);font-weight:600">IN</td><td></td>' +
    '<td style="font-weight:700;color:var(--yellow)">' + (hasHcp && in9Gross ? in9Net : '--') + '</td>' +
    '<td style="font-weight:700;color:var(--yellow)">' + (in9Gross || '--') + '</td>' +
    '<td style="font-weight:700;color:var(--yellow)">' + (hasHcp && in9Gross ? in9Pts + 'p' : '--') + '</td></tr>' +
    '<tr style="background:var(--green-mid)">' +
    '<td colspan="4" style="padding:8px 6px;font-weight:800">TOTAL</td>' +
    '<td style="font-weight:700">' + pMetres + '</td>' +
    '<td style="font-weight:800;color:var(--yellow)">' + (hasHcp && totalGross ? totalNet : '--') + '</td>' +
    '<td style="font-weight:800;color:var(--yellow);font-size:16px">' + (totalGross || '--') + '</td>' +
    '<td style="font-weight:800;color:var(--yellow);font-size:16px">' + (hasHcp && totalPts ? totalPts + 'p' : '--') + '</td></tr>' +
    '<tr style="background:var(--card);font-size:14px">' +
    '<td colspan="6" style="padding:6px;color:var(--grey)">' +
    (p.name || 'You') + (pTee ? ' · ' + pTee + ' Tees' : '') + (hasHcp ? ' · Course HCP ' + pHcp : ' · No HCP set') +
    '</td><td colspan="2" style="font-weight:700;color:var(--yellow);font-size:15px">' +
    (hasHcp && totalPts ? totalPts + ' pts' : '') + '</td></tr>';

  // Print header
  const el1 = document.getElementById('sc-print-title');
  const el2 = document.getElementById('sc-print-meta');
  if (el1) el1.textContent = activeCourse.name + ' -- ' + pTee + ' Tees';
  if (el2) el2.textContent = (p.name || 'Player') + ' · HCP ' + (pHcp || '?') + ' · ' + currentRoundDate + ' · Par ' + pPar;

  renderVerifyPanel();
  modalOpen('scorecard-modal');
}


function closeScorecard() {
  modalClose('scorecard-modal');
}

// --------------------------------------------------
//  VERIFY SCORES  (end-of-round hand-off)
// --------------------------------------------------
// Finishing a round no longer drops the player straight into the email form.
// They get a message pointing at the Verify Scores tab instead, so the cards are
// read through hole by hole first; emailing and submitting still happen from the
// scorecard sheet, via its 📧 button.
function showRoundCompleteMessage() {
  document.getElementById('tabbar-verify')?.classList.add('verify-pending');
  // The verification phase starts here, so this phone begins carrying the other
  // cards' score rows on its round poll. A correction made by a marker then
  // reaches the player whether or not they have the Verify Scores tab open.
  if (activeRoundCode) setVerifyLiveSync(true);
  modalOpen('round-complete-modal');
}

function closeRoundCompleteModal() {
  modalClose('round-complete-modal');
}

// The Verify Scores tab is a shortcut into the scorecard sheet rather than a
// pane of its own, so it never takes the active tab highlight.
function openVerifyScores() {
  document.getElementById('tabbar-verify')?.classList.remove('verify-pending');
  openScorecard();
  // Opening Verify Scores is the clubhouse moment: the round is over, the phone
  // is back on wifi or a decent signal, and there is time to settle any
  // difference face to face. That is the only place the cross-check runs -- it
  // is deliberately never triggered hole by hole out on the course.
  ensureScoreVerification({ refresh: true });
}

function goToVerifyScores() {
  closeRoundCompleteModal();
  openVerifyScores();
}

// --------------------------------------------------
//  CLUBHOUSE SCORE CROSS-CHECK
//
//  A card is only valid in competition if the player and the marker agree on it.
//  Each device keeps two kinds of record: the official cards of the players it
//  marks, and its owner's own running score. Both are pushed to the round with a
//  "recorded by" tag, so once the group is back in the clubhouse every hole can
//  be compared against the other side's copy of the same hole.
//
//  The comparison runs here, on demand, and needs a connection -- never mid-round
//  on the course where 4g comes and goes. Anything that does not match is marked
//  in red on the scorecard itself and again on the way into Sign & Send, so it is
//  settled before the card leaves the phone.
//
//  Only the marker who holds a card may change a score during verification, and
//  only on a hole that does not match. The player whose card it is sees the same
//  difference as a message and nothing more -- they settle it with their marker,
//  who makes the correction on the phone holding the card. The differences are
//  reported per card, on the scorecard tab of the player they belong to, so a
//  marker reading through three cards is never shown three cards' worth of
//  differences at once.
//
//  A difference has two possible endings, and both are handled here:
//    * the marker's card is wrong -- they correct the hole (Fix hole), which is
//      the case the flow was originally built for. The correction is stamped as
//      it goes up, and the player's phone brings its own copy into line by
//      itself: both phones clear the hole with no tapping on the player's side;
//    * the marker's card is right -- there is nothing for them to type in, since
//      the stale number is on the player's own phone. The marker confirms their
//      figure as the agreed one, and the player's phone adopts it automatically
//      in the same way.
//
//  Staying in step is what makes that automatic: once the cross-check has run for
//  a round, the round poll carries every recorded copy of every hole, so a
//  correction made on one phone reaches the other within a poll tick without
//  either player asking for it. See applyVerificationRows.
// --------------------------------------------------
let scoreVerification = null;      // last report, see buildVerificationReport
let verifyInFlight = false;
let verifyCheckedAt = 0;
let verifyOverrideAccepted = false; // player chose to send despite differences
// Set only while a marker is correcting one flagged hole on one card, cleared as
// soon as the score entry sheet closes. See fixVerifiedHole.
let verifyFixTarget = null;
// True once the cross-check has run for this round: from then on the round poll
// also carries the score rows, so corrections travel between phones on their own.
let verifyLiveSync = false;
// Fingerprint of the score rows the current verdict was built from, so a poll tick
// that brings nothing new does not repaint the scorecard.
let lastVerifyRowsSnapshot = '';
const VERIFY_FRESH_MS = 2 * 60 * 1000;
// Written into the synced card row when a marker confirms their figure is the one
// both players agreed, so the player's phone can show that it came from a
// conversation rather than looking like a plain disagreement.
const VERIFY_AGREED_NOTE = 'agreed-at-verification';
// Written when a marker corrects a flagged hole on the card they hold. The
// player's phone treats a stamped figure as the agreed one and updates its own
// copy without being asked.
const VERIFY_CORRECTED_NOTE = 'corrected-at-verification';

function myRecorderName() {
  return player.name || deviceId;
}

// Live sync is remembered against the round code, so closing the app in the
// clubhouse and reopening it does not quietly switch the automatic updates off.
function setVerifyLiveSync(on) {
  verifyLiveSync = !!on && !!activeRoundCode;
  if (verifyLiveSync) {
    localStorage.setItem('ec_verify_live_round', activeRoundCode);
  } else {
    localStorage.removeItem('ec_verify_live_round');
    lastVerifyRowsSnapshot = '';
  }
}

// --------------------------------------------------
//  SETTLED DIFFERENCES
//
//  Holes where the two cards still read differently but the pair have agreed
//  which figure stands. Kept per round, per player, per hole, and stamped with
//  both figures as they were when the agreement was made: if either side edits
//  that hole again the stamp no longer matches and the hole is reported fresh, so
//  an agreement can never hide a later change.
// --------------------------------------------------
function saveVerifyAgreements() {
  localStorage.setItem('ec_verify_agreements', JSON.stringify(verifyAgreements));
}

function verifyAgreementKey(playerName, holeIndex, code = activeRoundCode) {
  return [code || 'solo', normalisePlayerName(playerName), holeIndex].join('|');
}

// Both sides of the hole as the app saw them at the moment of agreement.
function verifyAgreementSignature(mine, others) {
  const otherScores = others.map(o => Number(o.score)).sort((a, b) => a - b).join(',');
  return (mine == null ? '-' : mine) + '>' + otherScores;
}

function isHoleAgreed(playerName, holeIndex, signature) {
  const entry = verifyAgreements[verifyAgreementKey(playerName, holeIndex)];
  return !!entry && entry.signature === signature;
}

function recordHoleAgreement(clash, role) {
  verifyAgreements[verifyAgreementKey(clash.player, clash.holeIndex)] = {
    signature: clash.signature || verifyAgreementSignature(clash.mine, clash.others),
    agreedScore: clash.mine,
    role,
    at: new Date().toISOString()
  };
  saveVerifyAgreements();
}

function clearHoleAgreement(playerName, holeIndex) {
  const key = verifyAgreementKey(playerName, holeIndex);
  if (!(key in verifyAgreements)) return;
  delete verifyAgreements[key];
  saveVerifyAgreements();
}

function clearRoundAgreements(code) {
  const prefix = (code || 'solo') + '|';
  let changed = false;
  Object.keys(verifyAgreements).forEach(key => {
    if (key.startsWith(prefix)) { delete verifyAgreements[key]; changed = true; }
  });
  if (changed) saveVerifyAgreements();
}

// --------------------------------------------------
//  CORRECTIONS MADE AS THE MARKER
//
//  A marker who corrects a flagged hole has done everything the card needs: the
//  official figure is now the agreed one. The player's own copy is still stale
//  until their phone syncs, so the hole would otherwise keep reporting a
//  difference on the marker's phone for something they have already put right.
//  Each correction is remembered here, and while the card still reads the
//  corrected figure the hole is shown as settled rather than as an open error.
// --------------------------------------------------
function saveVerifyCorrections() {
  localStorage.setItem('ec_verify_corrections', JSON.stringify(verifyCorrections));
}

function verifyCorrectionKey(playerName, holeIndex, code = activeRoundCode) {
  return [code || 'solo', normalisePlayerName(playerName), holeIndex].join('|');
}

function recordVerifyCorrection(playerName, holeIndex, score) {
  verifyCorrections[verifyCorrectionKey(playerName, holeIndex)] = {
    score: Number(score),
    at: new Date().toISOString()
  };
  saveVerifyCorrections();
}

function getVerifyCorrection(playerName, holeIndex) {
  return verifyCorrections[verifyCorrectionKey(playerName, holeIndex)] || null;
}

function clearRoundCorrections(code) {
  const prefix = (code || 'solo') + '|';
  let changed = false;
  Object.keys(verifyCorrections).forEach(key => {
    if (key.startsWith(prefix)) { delete verifyCorrections[key]; changed = true; }
  });
  Object.keys(verifyAutoApplied).forEach(key => {
    if (key.startsWith(prefix)) { delete verifyAutoApplied[key]; changed = true; }
  });
  if (changed) { saveVerifyCorrections(); saveVerifyAutoApplied(); }
}

// --------------------------------------------------
//  CORRECTIONS ADOPTED AUTOMATICALLY
//
//  The last figure this phone pulled in from a marker's stamped correction, per
//  hole. Kept so the same correction is never adopted twice: if the player later
//  changes that hole themselves the figure is left exactly as they typed it, and
//  only a fresh correction from the marker moves it again.
// --------------------------------------------------
function saveVerifyAutoApplied() {
  localStorage.setItem('ec_verify_auto_applied', JSON.stringify(verifyAutoApplied));
}

function lastAutoAppliedScore(playerName, holeIndex) {
  const entry = verifyAutoApplied[verifyCorrectionKey(playerName, holeIndex)];
  return entry ? Number(entry.score) : null;
}

function recordAutoApplied(playerName, holeIndex, score) {
  verifyAutoApplied[verifyCorrectionKey(playerName, holeIndex)] = {
    score: Number(score),
    at: new Date().toISOString()
  };
  saveVerifyAutoApplied();
}

// Runs the cross-check unless a recent clean-enough report is already in hand.
async function ensureScoreVerification({ refresh = false } = {}) {
  const fresh = verifyCheckedAt && (Date.now() - verifyCheckedAt) < VERIFY_FRESH_MS;
  if (!refresh && fresh && scoreVerification) return scoreVerification;
  return runScoreVerification();
}

async function runScoreVerification() {
  if (verifyInFlight) return scoreVerification;
  if (!activeRoundCode || !activeCourse) {
    scoreVerification = { status: 'solo', mismatches: [], awaiting: 0, crossChecked: 0 };
    renderVerifyPanel();
    renderEmailVerifyPanel();
    return scoreVerification;
  }
  if (!navigator.onLine) {
    scoreVerification = { status: 'offline', mismatches: [], awaiting: 0, crossChecked: 0 };
    renderVerifyPanel();
    renderEmailVerifyPanel();
    return scoreVerification;
  }

  verifyInFlight = true;
  renderVerifyPanel();
  renderEmailVerifyPanel();
  try {
    // Anything still sitting in the offline retry queue goes up first, otherwise
    // this device's own holes would look "not yet cross-checked".
    await flushPendingScoreSync();
    const data = await roundSyncRequest('snapshot', { code: activeRoundCode, includeScores: true });
    verifyInFlight = false;
    applyVerificationRows(data.scores || [], { force: true });
    verifyOverrideAccepted = false;
    return scoreVerification;
  } catch (error) {
    scoreVerification = {
      status: 'error',
      message: error instanceof Error ? error.message : 'The other cards could not be read.',
      mismatches: [], awaiting: 0, crossChecked: 0
    };
  } finally {
    verifyInFlight = false;
  }

  // Repaint the sheet so the flagged holes appear, then the panels.
  if (document.getElementById('scorecard-modal')?.classList.contains('open')) {
    openScorecard(currentScorecardPlayerIdx);
  }
  renderVerifyPanel();
  renderEmailVerifyPanel();
  return scoreVerification;
}

// The single place a set of synced score rows turns into a verdict, used by the
// clubhouse check and by the round poll alike. Corrections a marker has stamped
// are taken onto this phone's own copy first, so the hole is already settled by
// the time the verdict is drawn and neither player has to tap anything.
//
// Poll ticks that carry nothing new are dropped rather than repainting the sheet
// every few seconds: the rows are fingerprinted, and a repeat fingerprint with a
// verdict already in hand only refreshes how recently the check ran.
function applyVerificationRows(rows, { force = false } = {}) {
  const fingerprint = JSON.stringify(rows);
  if (!force && scoreVerification && fingerprint === lastVerifyRowsSnapshot) {
    verifyCheckedAt = Date.now();
    return scoreVerification;
  }
  lastVerifyRowsSnapshot = fingerprint;
  scoreVerification = buildVerificationReport(rows);
  if (adoptMarkerCorrections()) {
    // Local figures moved, so the same rows now read differently -- rebuild rather
    // than asking the server again.
    scoreVerification = buildVerificationReport(rows);
  }
  verifyCheckedAt = Date.now();
  setVerifyLiveSync(true);
  if (document.getElementById('scorecard-modal')?.classList.contains('open')) {
    openScorecard(currentScorecardPlayerIdx);
  }
  renderVerifyPanel();
  renderEmailVerifyPanel();
  return scoreVerification;
}

// The player's side of a correction, done for them. Their marker holds the
// official card, so once that card carries a stamped figure -- corrected or
// confirmed as the agreed one -- there is nothing for the player to decide: their
// own copy is brought into line here and pushed back, which is what clears the
// difference on the marker's phone too. A figure the player has since changed
// themselves is left alone; only a fresh stamp from the marker moves it again.
function adoptMarkerCorrections() {
  const report = scoreVerification;
  if (!report || !report.mismatches || !report.mismatches.length) return 0;
  const applied = [];

  report.mismatches.forEach(clash => {
    if (clash.iAmMarker) return;                       // this phone holds the card
    const stamped = clash.others.filter(o =>
      o.note.includes(VERIFY_CORRECTED_NOTE) || o.note.includes(VERIFY_AGREED_NOTE));
    const figures = [...new Set(stamped.map(o => Number(o.score)))]
      .filter(score => Number.isInteger(score) && score >= 1 && score <= 30);
    if (figures.length !== 1) return;                  // no single agreed figure
    const agreedScore = figures[0];
    // Already taken once: either it is still on the card (nothing to do) or the
    // player has changed that hole since, and their own entry stands.
    if (lastAutoAppliedScore(clash.player, clash.holeIndex) === agreedScore) return;

    if (!writeLocalScore(clash.playerKey, clash.holeIndex, agreedScore)) return;
    recordAutoApplied(clash.player, clash.holeIndex, agreedScore);
    clearHoleAgreement(clash.player, clash.holeIndex);
    applied.push({ clash, score: agreedScore });
  });

  if (!applied.length) return 0;

  saveStorage();
  renderHoleStrip();
  renderMyScoreStrip();
  if (activeRoundCode) {
    // Send the updated copy straight back, so the marker's phone sees the hole
    // agree without anyone reopening Verify Scores there either.
    applied.forEach(entry => {
      pushScore(entry.clash.player, entry.clash.holeIndex + 1, entry.score).catch(() => {});
    });
  }
  const first = applied[0];
  toast(applied.length === 1
    ? '✅ Your marker corrected hole ' + first.clash.holeNumber + ' to ' + first.score +
      ' — your card was updated automatically.'
    : '✅ Your marker corrected ' + applied.length + ' holes — your card was updated automatically.');
  return applied.length;
}

// Writes one hole onto a card this phone keeps, creating the round's array if the
// card has never been scored. Returns false when the figure is already there.
function writeLocalScore(playerKey, holeIndex, score) {
  const players = window._scorecardPlayers || getScorecardPlayerList();
  const entry = players.find(p => p.key === playerKey);
  const holeCount = ((entry && entry.holes) || activeCourse.holes).length;
  if (!scores[playerKey]) scores[playerKey] = {};
  if (!scores[playerKey][currentRoundDate]) {
    scores[playerKey][currentRoundDate] = new Array(holeCount).fill(null);
  }
  if (scores[playerKey][currentRoundDate][holeIndex] === score) return false;
  scores[playerKey][currentRoundDate][holeIndex] = score;
  return true;
}

// Compares every hole this device holds against the same hole as recorded by any
// other device in the round. Rows recorded by this phone are excluded from the
// "other side" so a card is never checked against itself.
function buildVerificationReport(rows) {
  const mine = normalisePlayerName(myRecorderName());
  const byPlayerHole = new Map();
  rows.forEach(row => {
    if (normalisePlayerName(row.recordedBy) === mine) return;
    const key = normalisePlayerName(row.playerName) + '|' + Number(row.holeNumber);
    if (!byPlayerHole.has(key)) byPlayerHole.set(key, []);
    byPlayerHole.get(key).push({
      recorder: String(row.recordedBy || 'Other card'),
      score: Number(row.grossScore),
      note: String(row.notes || '')
    });
  });

  const mismatches = [];
  const agreed = [];
  const perCard = {};
  const awaitingByCard = {};
  const crossCheckedByCard = {};
  let awaiting = 0, crossChecked = 0;

  getScorecardPlayerList().forEach(p => {
    const name = p.name || myRecorderName() || 'Player';
    const norm = normalisePlayerName(name);
    const holes = p.holes || activeCourse.holes;
    const localScores = (scores[p.key] || {})[currentRoundDate] || [];
    // A no-phone player has no device of their own, so their card can never have
    // a second copy. Their holes are not counted as "waiting to be compared".
    const noPhone = p.partnerIdx !== -1 && !!(roundPartners[p.partnerIdx] || {}).noPhone;
    perCard[p.key] = {};
    awaitingByCard[p.key] = 0;
    crossCheckedByCard[p.key] = 0;

    holes.forEach((hole, i) => {
      const local = localScores[i];
      const others = byPlayerHole.get(norm + '|' + (i + 1)) || [];
      const hasLocal = local !== null && local !== undefined;
      if (!hasLocal && !others.length) return;      // hole simply not played yet
      if (!others.length) {                         // no second copy yet
        if (!noPhone) { awaiting++; awaitingByCard[p.key]++; }
        return;
      }

      const differing = others.filter(o => !hasLocal || o.score !== Number(local));
      // Both copies now read the same, so any agreement recorded on this hole has
      // served its purpose and is dropped.
      if (!differing.length) {
        crossChecked++;
        crossCheckedByCard[p.key]++;
        clearHoleAgreement(name, i);
        return;
      }

      const clash = {
        player: name,
        playerKey: p.key,
        holeIndex: i,
        holeNumber: hole.h || (i + 1),
        // Kept so the panel can colour each figure against par, the way the hole
        // strip does.
        par: hole.par,
        mine: hasLocal ? Number(local) : null,
        others: differing,
        isMyOwnScore: p.partnerIdx === -1,
        // Only the marker holding the official card may correct it. A partner
        // entry on this phone is always a card this device marks; the owner's own
        // row is their personal copy, which their own marker corrects for them.
        iAmMarker: p.partnerIdx !== -1 || myMarkees.includes(name),
        // The marker has already confirmed their figure as the agreed one on
        // their own phone, so this difference is waiting on the player's copy.
        markerConfirmed: differing.some(o => o.note.includes(VERIFY_AGREED_NOTE)),
        // The marker corrected this hole on the card they hold; the figure below is
        // the corrected one, on its way to the other phone.
        markerCorrected: differing.some(o => o.note.includes(VERIFY_CORRECTED_NOTE))
      };
      clash.signature = verifyAgreementSignature(clash.mine, differing);

      // A hole this phone corrected as the marker is already settled from this
      // side: the card carries the agreed figure and only the player's stale copy
      // is still catching up. Recording it keeps the card out of the red without
      // hiding the difference -- it moves to the settled list, and any later edit
      // on either phone changes the signature and reopens it.
      const myCorrection = clash.iAmMarker ? getVerifyCorrection(name, i) : null;
      if (myCorrection && clash.mine === Number(myCorrection.score) &&
          !isHoleAgreed(name, i, clash.signature)) {
        recordHoleAgreement(clash, 'marker-corrected');
      }

      clash.agreed = isHoleAgreed(name, i, clash.signature);
      clash.agreedRole = (verifyAgreements[verifyAgreementKey(name, i)] || {}).role || '';
      (clash.agreed ? agreed : mismatches).push(clash);
      perCard[p.key][i] = clash;
    });
  });

  return {
    status: mismatches.length ? 'mismatch' : 'clean',
    mismatches, agreed, perCard, awaiting, crossChecked, awaitingByCard, crossCheckedByCard
  };
}

// Re-splits the differences in the report on hand between "still open" and
// "settled", without going back to the server. Used straight after an agreement
// is recorded or undone so the card and the panels answer immediately, even in a
// clubhouse with no signal.
function reapplyVerifyAgreements() {
  const report = scoreVerification;
  if (!report || !report.perCard) return;
  const mismatches = [];
  const agreed = [];
  [...(report.mismatches || []), ...(report.agreed || [])]
    .sort((a, b) => (a.player === b.player ? a.holeIndex - b.holeIndex : a.player.localeCompare(b.player)))
    .forEach(clash => {
      clash.agreed = isHoleAgreed(clash.player, clash.holeIndex, clash.signature);
      clash.agreedRole = (verifyAgreements[verifyAgreementKey(clash.player, clash.holeIndex)] || {}).role || '';
      (clash.agreed ? agreed : mismatches).push(clash);
    });
  report.mismatches = mismatches;
  report.agreed = agreed;
  report.status = mismatches.length ? 'mismatch' : 'clean';
  if (!mismatches.length) verifyOverrideAccepted = false;
  if (document.getElementById('scorecard-modal')?.classList.contains('open')) {
    openScorecard(currentScorecardPlayerIdx);
  }
  renderVerifyPanel();
  renderEmailVerifyPanel();
}

function getCardDiscrepancy(playerKey, holeIndex) {
  return scoreVerification?.perCard?.[playerKey]?.[holeIndex] || null;
}

// Only holes still open count as flagged: a hole the pair have settled is shown
// on the card as agreed, not as an outstanding error.
function countCardDiscrepancies(playerKey) {
  return Object.values(scoreVerification?.perCard?.[playerKey] || {})
    .filter(clash => !clash.agreed).length;
}

function verifyClashLine(clash) {
  const par = verifyClashPar(clash);
  const others = clash.others
    .map(o => escapeVerifyText(o.recorder) + ' has ' + verifyScoreChip(o.score, par))
    .join(', ');
  const ownLabel = clash.isMyOwnScore ? 'your score' : 'your score for ' + escapeVerifyText(clash.player);
  return 'Hole <strong>' + clash.holeNumber + '</strong> · ' + ownLabel + ' shows ' +
    (clash.mine == null ? '<strong>no score</strong>' : verifyScoreChip(clash.mine, par)) + ', ' + others;
}

// The par this hole was played to, so a figure in the panel can be coloured the
// same way it is on the hole strip. Older reports carry no par, so the card the
// difference belongs to is asked for it.
function verifyClashPar(clash) {
  if (clash.par) return clash.par;
  const card = (window._scorecardPlayers || []).find(p => p.key === clash.playerKey);
  const holes = (card && card.holes) || activeCourse?.holes || [];
  return (holes[clash.holeIndex] || {}).par || null;
}

// A score in the panel is shown the way the scorecard's Gross column shows it:
// the bare figure, coloured by its standing against par. No filled chip, so the
// number itself stays the most legible thing in the line.
function verifyScoreChip(score, par) {
  const value = Number(score);
  if (!Number.isInteger(value)) return '<span class="verify-score score-none">—</span>';
  const diff = par ? value - par : null;
  const cls = diff == null ? 'score-none' :
    diff <= -2 ? 'score-eagle' : diff === -1 ? 'score-birdie' :
    diff === 0 ? 'score-par' : diff === 1 ? 'score-bogey' : 'score-double';
  return '<span class="verify-score ' + cls + '">' + value + '</span>';
}

// The distinct figures the other card(s) hold, so the player can accept one of
// them onto their own copy.
function verifyOtherScores(clash) {
  return [...new Set(clash.others.map(o => Number(o.score)))].filter(score => Number.isInteger(score));
}

function escapeVerifyText(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// The panel that sits above the scorecard table.
function renderVerifyPanel() {
  const el = document.getElementById('sc-verify-panel');
  if (!el) return;
  const box = (border, bg, html) =>
    '<div style="border:1.5px solid ' + border + ';background:' + bg + ';border-radius:10px;' +
    'padding:10px 12px;margin-bottom:12px;font-size:14px;line-height:1.45">' + html + '</div>';
  const recheck = '<button onclick="runScoreVerification()" style="margin-top:8px;padding:8px 12px;' +
    'background:var(--card);border:1.5px solid var(--green-light);color:var(--white);border-radius:8px;' +
    'font-size:14px;font-weight:700;cursor:pointer">🔄 Check again</button>';

  if (verifyInFlight) {
    el.innerHTML = box('var(--green-light)', 'rgba(255,255,255,.04)',
      '<strong>Cross-checking the cards…</strong><br>Comparing every hole with the other players\' devices.');
    return;
  }
  const report = scoreVerification;
  if (!report) {
    el.innerHTML = box('var(--green-light)', 'rgba(255,255,255,.04)',
      '<strong>Score check</strong><br>Runs automatically when you open Verify Scores after the round.' + recheck);
    return;
  }
  if (report.status === 'solo') {
    el.innerHTML = box('var(--green-light)', 'rgba(255,255,255,.04)',
      '<strong>No shared round code</strong><br>There is no marker card on another device to compare with, so nothing to cross-check.');
    return;
  }
  if (report.status === 'offline') {
    el.innerHTML = box('var(--yellow)', 'rgba(250,204,21,.12)',
      '<strong>⚠️ Cross-check needs a connection</strong><br>Do this in the clubhouse on wifi or 4G — the scores stay safe on this phone until then.' + recheck);
    return;
  }
  if (report.status === 'error') {
    el.innerHTML = box('var(--red)', 'rgba(220,38,38,.12)',
      '<strong>⚠️ The other cards could not be read</strong><br>' + escapeVerifyText(report.message) + recheck);
    return;
  }

  // From here the panel speaks about one card only: the one whose tab is open.
  // A marker reading through three cards settles them a card at a time, and the
  // tab strip carries the ⚠ counts for the cards not on screen.
  const players = window._scorecardPlayers || getScorecardPlayerList();
  const card = players[currentScorecardPlayerIdx] || players[0];
  const cardKey = card ? card.key : '';
  const isOwnCard = !!card && card.partnerIdx === -1;
  const cardTitle = isOwnCard ? 'your own score' : escapeVerifyText(card?.name || 'this card') + '’s card';
  const onThisCard = entry => entry.clash.playerKey === cardKey;
  // Indices stay those of the full report, since that is what the buttons act on.
  const cardMismatches = report.mismatches.map((clash, i) => ({ clash, i })).filter(onThisCard);
  const cardAgreed = (report.agreed || []).map((clash, i) => ({ clash, i })).filter(onThisCard);
  const awaitingCount = report.awaitingByCard ? (report.awaitingByCard[cardKey] || 0) : report.awaiting;
  const crossCheckedCount = report.crossCheckedByCard
    ? (report.crossCheckedByCard[cardKey] || 0)
    : report.crossChecked;

  const awaitingNote = awaitingCount
    ? '<div style="color:var(--grey);margin-top:6px">' + awaitingCount +
      ' hole' + (awaitingCount === 1 ? ' on this card has' : 's on this card have') +
      ' no second copy to compare with yet — the other phone may not have synced.</div>'
    : '';

  // Nothing here names another player's card. A difference on a card that is not
  // on screen is carried by the ⚠ count on its own tab in the strip above, and
  // each player meets the message on their own scorecard tab.

  // Holes on this card that still read differently on the two phones but have
  // been settled. Listed so the pair can see exactly what was settled and take it
  // back if it was settled in error.
  const agreedBlock = cardAgreed.length
    ? '<div style="margin:12px 0 6px;color:var(--grey)">Settled — ' +
      (cardAgreed.length === 1 ? 'this hole still reads' : 'these holes still read') +
      ' differently on the two phones, but the figure below is the one that stands:</div>' +
      '<ul style="margin:0;padding-left:18px">' + cardAgreed.map(entry =>
        '<li style="margin-bottom:6px">✔ ' + verifyClashLine(entry.clash) +
        (entry.clash.agreedRole === 'marker-corrected'
          ? '<div style="color:var(--grey);font-size:13px">Corrected by you on this card — ' +
            escapeVerifyText(entry.clash.player) + '’s phone picks the new figure up on its own.</div>'
          : '') +
        ' <button onclick="undoHoleAgreement(' + entry.i + ')" ' +
        'style="margin-left:4px;padding:3px 9px;background:transparent;border:1.5px solid var(--grey);' +
        'color:var(--grey);border-radius:7px;font-size:12px;font-weight:700;cursor:pointer">Undo</button></li>'
      ).join('') + '</ul>'
    : '';

  // This card reads the same on both phones. Once a difference has been settled
  // this is the panel the pair are left looking at, so it says the two things
  // that matter and nothing else: the card matches, and how many holes were
  // compared to know that. Any difference left in the round shows as a ⚠ count
  // on the other cards' tabs in the strip above.
  if (!cardMismatches.length) {
    el.innerHTML = box('var(--par)', 'rgba(34,197,94,.12)',
      '<strong>✅ ' + (isOwnCard ? 'Your score matches the official card' : 'This card matches ' +
        escapeVerifyText(card?.name || 'the player') + '’s own copy') + '</strong><br>' +
      crossCheckedCount + ' hole' + (crossCheckedCount === 1 ? ' on ' : 's on ') + cardTitle +
      (crossCheckedCount === 1 ? ' was' : ' were') + ' cross-checked.');
    return;
  }

  // Two lists, because the two roles do different things with a difference.
  // The marker's holes carry a Fix button; the player's own holes are read only,
  // so a card can never be quietly edited by the person it belongs to.
  const markerClashes = cardMismatches.filter(entry => entry.clash.iAmMarker);
  const playerClashes = cardMismatches.filter(entry => !entry.clash.iAmMarker);

  // A marker settles a difference by correcting the hole on the card they hold:
  // one button, one honest ending. The other phone updates itself afterwards, so
  // nothing is asked of the player.
  const markerBlock = markerClashes.length
    ? '<ul style="margin:4px 0 0;padding-left:18px">' + markerClashes.map(entry =>
        '<li style="margin-bottom:8px">' + verifyClashLine(entry.clash) +
        ' <button onclick="fixVerifiedHole(' + entry.i + ')" ' +
        'style="margin-left:4px;padding:4px 10px;background:var(--yellow);border:none;color:#000;' +
        'border-radius:7px;font-size:13px;font-weight:800;cursor:pointer">Fix hole ' +
        entry.clash.holeNumber + '</button></li>'
      ).join('') + '</ul>'
    : '';

  // The player's side. Their marker holds the card, so this block is read only:
  // there is no button here, only the standing of each hole and a line telling
  // them who to settle it with.
  const playerBlock = playerClashes.length
    ? '<div style="margin:' + (markerBlock ? '12px' : '4px') + ' 0 8px">Check with your marker ' +
      'to fix the score discrepancy.</div>' +
      '<ul style="margin:0;padding-left:18px">' + playerClashes.map(entry =>
        '<li style="margin-bottom:8px">' + verifyClashLine(entry.clash) +
        (entry.clash.markerCorrected
          ? '<div style="color:var(--par);font-size:13px;font-weight:700">✔ Your marker has corrected this hole. ' +
            'Your copy was changed on this phone afterwards, so it has been left as you entered it.</div>'
          : entry.clash.markerConfirmed
            ? '<div style="color:var(--par);font-size:13px;font-weight:700">✔ Your marker has confirmed their figure as the agreed one.</div>'
            : '') +
        '</li>'
      ).join('') + '</ul>'
    : '';

  el.innerHTML = box('var(--red)', 'rgba(220,38,38,.14)',
    '<strong style="color:var(--red)">⚠️ ' + cardMismatches.length + ' score difference' +
    (cardMismatches.length === 1 ? '' : 's') + ' on ' + cardTitle + '</strong>' +
    '<div style="margin:4px 0 0">The holes below are marked in red on this card.</div>' +
    markerBlock + playerBlock + agreedBlock + awaitingNote + recheck);
}

// Jumps to the disputed hole with the score entry open, so the agreed figure can
// be typed in straight away. Only reachable for a card this device marks: a
// player cannot change their own score off the back of a difference, and no hole
// that already matches can be opened this way.
function fixVerifiedHole(mismatchIndex) {
  const clash = scoreVerification?.mismatches?.[mismatchIndex];
  if (!clash) return;
  if (!clash.iAmMarker) {
    toast('Only the marker holding this card can change the score — agree it with them.');
    return;
  }
  const players = window._scorecardPlayers || getScorecardPlayerList();
  const idx = players.findIndex(p => p.key === clash.playerKey);
  // Narrows the score entry to the one flagged card, so the correction cannot
  // spill over onto another player's hole while the sheet is open.
  verifyFixTarget = { playerKey: clash.playerKey, holeIndex: clash.holeIndex, name: clash.player };
  closeScorecard();
  goToHole(clash.holeIndex);
  if (idx >= 0) currentScorecardPlayerIdx = idx;
  openScoreEntryModal();
}

// The other ending: the marker's card already holds the figure both players
// agreed, so there is nothing on this phone to correct -- the stale number is on
// the player's own phone, which this device cannot write to. Recording the
// agreement stops the hole being reported as an open error here, and the stamp on
// the synced card row is what the player's phone reads to bring its own copy into
// line by itself. The two figures on this phone are kept exactly as they are, so
// the card that gets signed is still the one the marker kept.
function confirmVerifiedHole(mismatchIndex) {
  const clash = scoreVerification?.mismatches?.[mismatchIndex];
  if (!clash) return;
  if (!clash.iAmMarker) {
    toast('Only the marker holding this card can confirm the score.');
    return;
  }
  if (clash.mine == null) {
    toast('There is no score on this hole yet — enter the agreed score with Fix hole.');
    return;
  }
  recordHoleAgreement(clash, 'marker');
  recordVerifyCorrection(clash.player, clash.holeIndex, clash.mine);
  if (activeRoundCode) {
    pushScore(clash.player, clash.holeIndex + 1, clash.mine, VERIFY_AGREED_NOTE).catch(() => {});
  }
  reapplyVerifyAgreements();
  toast('Hole ' + clash.holeNumber + ' confirmed at ' + clash.mine + ' — ' +
    (clash.player || 'the player') + '’s phone updates itself.');
}

// The player's side of the same conversation, kept as a manual shortcut. A marker
// who corrects or confirms a hole sends a stamped figure, and this phone takes it
// on by itself (see adoptMarkerCorrections) -- but a player who has already agreed
// the figure out loud can still bring their own copy into line here without
// waiting for the next sync.
function acceptMarkerScore(mismatchIndex, score) {
  const clash = scoreVerification?.mismatches?.[mismatchIndex];
  if (!clash) return;
  if (clash.iAmMarker) {
    toast('You hold this card — use Fix hole to change it.');
    return;
  }
  const agreedScore = Number(score);
  if (!Number.isInteger(agreedScore) || agreedScore < 1 || agreedScore > 30) return;

  writeLocalScore(clash.playerKey, clash.holeIndex, agreedScore);
  recordAutoApplied(clash.player, clash.holeIndex, agreedScore);
  saveStorage();
  renderHoleStrip();
  renderMyScoreStrip();
  if (activeRoundCode) {
    pushScore(clash.player, clash.holeIndex + 1, agreedScore).catch(() => {});
  }

  // Settle it locally first so the card reads right even with no signal, then ask
  // the server for a fresh verdict -- where the hole now simply matches.
  recordHoleAgreement(clash, 'player');
  reapplyVerifyAgreements();
  toast('Hole ' + clash.holeNumber + ' set to ' + agreedScore + ' to match the official card.');
  if (navigator.onLine) runScoreVerification();
}

// Puts a settled hole back on the open list, for a pair who agreed too quickly.
// A hole settled because this phone corrected it as the marker also drops that
// record, otherwise the next cross-check would simply settle it again.
function undoHoleAgreement(agreedIndex) {
  const clash = scoreVerification?.agreed?.[agreedIndex];
  if (!clash) return;
  clearHoleAgreement(clash.player, clash.holeIndex);
  const correctionKey = verifyCorrectionKey(clash.player, clash.holeIndex);
  if (correctionKey in verifyCorrections) {
    delete verifyCorrections[correctionKey];
    saveVerifyCorrections();
  }
  reapplyVerifyAgreements();
  toast('Hole ' + clash.holeNumber + ' is back on the list of differences.');
}

// Any edit makes the last verdict stale: the red marks are cleared and the check
// re-runs next time Verify Scores is opened, so a corrected hole is never left
// showing an old difference (or an old all-clear). Live sync is left on, so the
// next poll rebuilds the verdict from the rows on the server by itself.
function invalidateScoreVerification() {
  if (!scoreVerification && !verifyCheckedAt) return;
  scoreVerification = null;
  verifyCheckedAt = 0;
  lastVerifyRowsSnapshot = '';
  verifyOverrideAccepted = false;
  renderVerifyPanel();
  renderEmailVerifyPanel();
}

// Track which player tab is currently open in the scorecard
let currentScorecardPlayerIdx = 0;

function resetCurrentHoleScore() {
  const allPlayers = window._scorecardPlayers || [
    { name: player.name || 'You', key: activeCourse._scoreKey || activeCourse.id },
    ...roundPartners.map((p, pi) => ({ name: p.name, key: partnerScoreKey(p, pi) }))
  ];
  const p = allPlayers[currentScorecardPlayerIdx] || allPlayers[0];
  const isSelf = p.name === (player.name || 'You');
  const label = isSelf ? 'your' : p.name + "'s";

  if (!confirm('Clear ' + label + ' score for hole ' + (currentHole + 1) + '?')) return;

  if (scores[p.key] && scores[p.key][currentRoundDate]) {
    scores[p.key][currentRoundDate][currentHole] = null;
    saveStorage();
    renderHoleStrip();
    invalidateScoreVerification();
    openScorecard(currentScorecardPlayerIdx);
    toast('Hole ' + (currentHole + 1) + ' cleared for ' + (isSelf ? 'you' : p.name));
  }
}

function resetAllScores() {
  if (!confirm('Reset ALL scores, remove playing partners and stop sync for this round? This cannot be undone.')) return;

  // 1. Clear scores for all players (main + all partners)
  const scoreKey = activeCourse._scoreKey || activeCourse.id;
  if (scores[scoreKey]) {
    scores[scoreKey][currentRoundDate] = new Array(activeCourse.holes.length).fill(null);
  }
  roundPartners.forEach((p, pi) => {
    const pKey = partnerScoreKey(p, pi, activeCourse);
    if (scores[pKey]) {
      scores[pKey][currentRoundDate] = new Array((p.teeHoles || activeCourse.holes).length).fill(null);
    }
  });

  // 2. Remove all partners (keep only the profile owner)
  roundPartners = [];

  // 3. Clear the setup code for this device
  const resetRoundCode = activeRoundCode;
  const resetAssignmentKey = manualMarkerAssignmentKey(resetRoundCode);
  stopRoundPolling();
  activeRoundCode = '';
  isMarker = false;
  myMarkees = [];
  roundPlayerOrder = [];
  syncedRosterMeta = [];
  localStorage.removeItem('ec_round_code');
  if (resetAssignmentKey) delete manualMarkerAssignments[resetAssignmentKey];
  clearPendingScoresForRound(resetRoundCode);
  clearRoundAgreements(resetRoundCode);
  clearRoundCorrections(resetRoundCode);
  setVerifyLiveSync(false);
  cancelDeferredPartnerClear();
  // The group and the invite have both gone, so this course no longer holds the
  // rest of the home page.
  clearRoundLock();

  // 4. Save and refresh UI
  saveStorage();
  // The course stays open with an empty card, so the round to reopen on is this
  // one, back at the 1st.
  currentHole = 0;
  saveActiveRoundState('app');
  renderHoleTab();
  renderHoleStrip();
  invalidateScoreVerification();
  closeScorecard();
  updateSyncIndicator();
  toast('Round reset — scores, partners, and setup code cleared');
}

function shareScorecard() {
  const sheet = document.getElementById('scorecard-sheet-content');
  sheet.querySelectorAll('.sc-print-only').forEach(el => el.style.display = 'block');
  window.print();
  setTimeout(() => {
    sheet.querySelectorAll('.sc-print-only').forEach(el => el.style.display = 'none');
  }, 2000);
}

// --------------------------------------------------
//  EMAIL SCORECARD
// --------------------------------------------------

// Map a tee name (e.g. "White", "Yellow (Men)") to a CSS colour for the
// scorecard swatch. Returns '' when the name has no recognisable colour.
function teeColourHex(name) {
  const t = String(name || '').toLowerCase();
  if (t.includes('white')) return '#ffffff';
  if (t.includes('yellow')) return '#f4d03f';
  if (t.includes('red')) return '#e74c3c';
  if (t.includes('blue')) return '#3498db';
  if (t.includes('green')) return '#27ae60';
  if (t.includes('black')) return '#111111';
  if (t.includes('gold')) return '#d4af37';
  if (t.includes('orange')) return '#e67e22';
  if (t.includes('silver') || t.includes('grey') || t.includes('gray')) return '#bdc3c7';
  if (t.includes('bronze') || t.includes('copper')) return '#b87333';
  if (t.includes('pink')) return '#ff69b4';
  if (t.includes('purple')) return '#8e44ad';
  return '';
}

function buildScorecardHtml(playerName, playerKey, pHcp, pHoles, pPar, pTee, explicitScores) {
  const pScores = explicitScores || (scores[playerKey] || {})[currentRoundDate] || [];
  const hasHcp = pHcp !== null && pHcp !== undefined;
  const holes = pHoles || activeCourse.holes;

  // Show the full tee name (e.g. "57 Yellow") rather than just the colour.
  pTee = teeFullLabel(pTee);

  // Tee-colour swatch shown next to the Hole column, under the player name.
  const teeHex = teeColourHex(pTee);
  const teeLabel = pTee
    ? `<br><span style="font-weight:normal;font-size:14px;color:#ffffff;">` +
      (teeHex ? `<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${teeHex};border:1px solid #ffffff;vertical-align:middle;margin-right:3px;"></span>` : '') +
      `${pTee}</span>`
    : '';

  let out9G = 0, out9N = 0, out9P = 0;
  let in9G = 0, in9N = 0, in9P = 0;
  let totalGross = 0, totalNet = 0, totalPts = 0;
  let outPar = 0, inPar = 0;
  // Shots received are a property of the hole and the handicap, so they total up
  // for the nine whether or not a score has been entered yet.
  let out9S = 0, in9S = 0, totalStrokes = 0;

  let rows = '';
  holes.forEach((hole, i) => {
    const sc = pScores[i];
    const si = hole.si || (i + 1);
    const strokes = hasHcp ? strokesReceivedOnHole(si, pHcp) : 0;
    const gross = sc !== null && sc !== undefined ? sc : '--';
    const net = (sc !== null && sc !== undefined && hasHcp) ? sc - strokes : '--';
    const pts = (sc !== null && sc !== undefined && hasHcp)
      ? calcStablefordPoints(sc, hole.par, si, pHcp) : '--';

    // Score colour coding
    let scoreColor = '';
    if (sc !== null && sc !== undefined) {
      const diff = sc - hole.par;
      if (diff <= -2) scoreColor = 'background:#FFD700;color:#000;border-radius:50%;';
      else if (diff === -1) scoreColor = 'background:#c8f7c5;color:#000;border-radius:50%;';
      else if (diff === 0) scoreColor = '';
      else if (diff === 1) scoreColor = 'background:#ffeaa7;';
      else scoreColor = 'background:#ffcccc;';
    }

    if (i < 9) { outPar += hole.par; }
    else { inPar += hole.par; }

    if (hasHcp) {
      totalStrokes += strokes;
      if (i < 9) { out9S += strokes; }
      else { in9S += strokes; }
    }

    if (sc !== null && sc !== undefined) {
      totalGross += sc;
      if (i < 9) { out9G += sc; }
      else { in9G += sc; }
      if (hasHcp) {
        const n = sc - strokes;
        const p = calcStablefordPoints(sc, hole.par, si, pHcp);
        totalNet += n; totalPts += p;
        if (i < 9) { out9N += n; out9P += p; }
        else { in9N += n; in9P += p; }
      }
    }

    const rowBg = i % 2 === 0 ? '' : 'background:#f9f9f9;';
    rows += `<tr style="${rowBg}">
      <td style="padding:6px;text-align:center;${rowBg}"><strong>${hole.h}</strong></td>
      <td style="padding:6px;text-align:center;${rowBg}">${hole.par}</td>
      <td style="padding:6px;text-align:center;color:#999;${rowBg}">${si}</td>
      <td style="padding:6px;text-align:center;color:#b8860b;font-weight:bold;${rowBg}">${hasHcp ? strokes : '--'}</td>
      <td style="padding:6px;text-align:center;${scoreColor}padding:4px;">${gross}</td>
      <td style="padding:6px;text-align:center;${rowBg}">${hasHcp ? net : '--'}</td>
      <td style="padding:6px;text-align:center;color:#1a7a0a;font-weight:bold;${rowBg}">${hasHcp ? pts : '--'}</td>
    </tr>`;

    if (i === 8) {
      rows += `<tr>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;" colspan="3"><strong>OUT (Par ${outPar})</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${hasHcp ? out9S : '--'}</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${out9G || '--'}</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${hasHcp && out9G ? out9N : '--'}</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${hasHcp && out9G ? out9P + 'p' : '--'}</strong></td>
      </tr>`;
    }
  });

  return `<div style="padding:20px 28px;border-bottom:2px solid #f0f0f0;">
    <div style="font-size:17px;font-weight:bold;color:#1a3a0a;margin-bottom:4px;">${playerName}</div>
    <div style="font-size:15px;color:#666;margin-bottom:14px;">${pTee} Tees &nbsp;·&nbsp; Par ${pPar}${hasHcp ? ' &nbsp;·&nbsp; Course HCP ' + pHcp : ''}</div>
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;font-size:15px;">
      <tr>
        <th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Hole${teeLabel}</th>
        <th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Par</th>
        <th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">SI</th>
        <th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">STR</th>
        <th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Gross</th>
        <th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Net</th>
        <th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Pts</th>
      </tr>
      ${rows}
      <tr>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;" colspan="3"><strong>IN (Par ${inPar})</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${hasHcp ? in9S : '--'}</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${in9G || '--'}</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${hasHcp && in9G ? in9N : '--'}</strong></td>
        <td style="padding:7px 6px;text-align:center;font-weight:bold;background:#e8f5e9;"><strong>${hasHcp && in9G ? in9P + 'p' : '--'}</strong></td>
      </tr>
      <tr>
        <td style="padding:8px 6px;text-align:center;font-weight:bold;background:#1a3a0a;color:white;" colspan="3"><strong>TOTAL (Par ${pPar})</strong></td>
        <td style="padding:8px 6px;text-align:center;font-weight:bold;background:#1a3a0a;color:white;"><strong>${hasHcp ? totalStrokes : '--'}</strong></td>
        <td style="padding:8px 6px;text-align:center;font-weight:bold;background:#1a3a0a;color:white;"><strong>${totalGross || '--'}</strong></td>
        <td style="padding:8px 6px;text-align:center;font-weight:bold;background:#1a3a0a;color:white;"><strong>${hasHcp && totalGross ? totalNet : '--'}</strong></td>
        <td style="padding:8px 6px;text-align:center;font-weight:bold;background:#1a3a0a;color:#FACC15;"><strong>${hasHcp && totalPts ? totalPts + 'p' : '--'}</strong></td>
      </tr>
    </table>
  </div>`;
}

function buildGroupScorecardHtml(ghostOverride) {
  // Every device sends the official card of whoever it's marking, never its own
  // owner's card -- that's true for every marking relationship, no-phone or not,
  // since a self-filled card isn't valid for competition. So the emailed header
  // and scores are always my markee's, built from their data. Pass a specific
  // ghost to build that markee's card; otherwise the primary markee is used.
  const ghost = ghostOverride !== undefined ? ghostOverride : getGhostMarkee();
  if (ghost) {
    const gp = ghost.partner;
    const gpHcp = gp.handicap != null
      ? Math.round(gp.handicap * ((gp.slope || activeCourse.slope || 113) / 113) + ((gp.rating || activeCourse.rating || activeCourse.par) - (gp.teePar || activeCourse.par)))
      : null;
    return buildScorecardHtml(
      gp.name || 'Player',
      ghost.key,
      gpHcp,
      ghost.holes,
      gp.teePar || activeCourse.par,
      gp.teeColour || activeCourse.tee
    );
  }
  const myKey = activeCourse._scoreKey || activeCourse.id;
  const myHcp = getEffectiveHandicap(activeCourse.id);
  return buildScorecardHtml(
    player.name || 'Player 1',
    myKey,
    myHcp,
    activeCourse.holes,
    activeCourse.par,
    activeCourse.tee
  );
}
// Default address scorecards are sent to unless the organiser overrides it.
const DEFAULT_SCORECARD_EMAIL = 'osullivanbel@gmail.com';

function openEmailScorecardModal() {
  const emailInput = document.getElementById('scorecard-email-input');
  const compInput = document.getElementById('scorecard-competition-input');
  if (emailInput) emailInput.value = localStorage.getItem('ec_scorecard_email') || DEFAULT_SCORECARD_EMAIL;
  if (compInput) compInput.value = localStorage.getItem('ec_competition_name') || 'IGC';
  modalOpen('email-scorecard-modal');
  // Last gate before the card leaves the phone: make sure the cross-check has run
  // recently and show anything that does not match.
  renderEmailVerifyPanel();
  ensureScoreVerification();
}

function closeEmailScorecardModal() {
  modalClose('email-scorecard-modal');
}

// Shows the cross-check verdict inside the email sheet and keeps the Sign & Send
// button honest: while holes disagree it points back at the card instead.
function renderEmailVerifyPanel() {
  const el = document.getElementById('email-verify-panel');
  const sendBtn = document.getElementById('email-sign-send-btn');
  const anywayBtn = document.getElementById('email-send-anyway-btn');
  if (!el || !sendBtn) return;

  const setPanel = (border, bg, html) => {
    el.style.display = 'block';
    el.innerHTML = '<div style="border:1.5px solid ' + border + ';background:' + bg + ';border-radius:10px;' +
      'padding:10px 12px;font-size:14px;line-height:1.45">' + html + '</div>';
  };
  if (anywayBtn) anywayBtn.style.display = 'none';
  sendBtn.textContent = '✍️ Sign & Send Scorecard';
  sendBtn.style.opacity = '1';

  if (verifyInFlight) {
    setPanel('var(--green-light)', 'rgba(255,255,255,.04)', 'Cross-checking the cards with the other players…');
    return;
  }
  const report = scoreVerification;
  if (!report || report.status === 'solo') { el.style.display = 'none'; el.innerHTML = ''; return; }
  if (report.status === 'offline') {
    setPanel('var(--yellow)', 'rgba(250,204,21,.12)',
      '⚠️ The cards were not cross-checked — this phone is offline. Connect to wifi or 4G in the clubhouse and reopen Verify Scores.');
    return;
  }
  if (report.status === 'error') {
    setPanel('var(--yellow)', 'rgba(250,204,21,.12)',
      '⚠️ The other cards could not be read, so the scores were not cross-checked.');
    return;
  }
  if (report.status === 'clean') {
    const settled = (report.agreed || []).length;
    setPanel('var(--par)', 'rgba(34,197,94,.12)',
      '✅ Player and marker cards agree on all ' + report.crossChecked + ' cross-checked holes.' +
      (settled ? ' ' + settled + ' hole' + (settled === 1 ? '' : 's') +
        ' still read differently on the two phones but ' + (settled === 1 ? 'was' : 'were') +
        ' settled by agreement.' : ''));
    return;
  }

  const list = report.mismatches.slice(0, 6).map(c => '<li>' + verifyClashLine(c) + '</li>').join('');
  const more = report.mismatches.length > 6
    ? '<div style="color:var(--grey)">…and ' + (report.mismatches.length - 6) + ' more.</div>' : '';
  // Who can actually act on these decides what the panel asks for. This panel is
  // the whole-round gate on the way out, so it counts every card -- the per-card
  // detail sits on the scorecard tabs.
  const mine = report.mismatches.filter(c => c.iAmMarker).length;
  const theirs = report.mismatches.length - mine;
  const markerAsk = 'correct the card, or confirm your figure if the card is already right — the player’s phone then updates itself';
  const playerAsk = 'ask your marker to correct the card, and your own copy updates itself when they do';
  let action = '';
  if (mine && theirs) {
    action = '<div style="margin-top:6px">' + mine + ' ' + (mine === 1 ? 'hole is' : 'holes are') +
      ' on a card you hold — ' + markerAsk + '. The other ' +
      theirs + ' ' + (theirs === 1 ? 'is' : 'are') + ' on your own score — ' + playerAsk + '.</div>';
  } else if (theirs) {
    action = '<div style="margin-top:6px">' + (theirs === 1 ? 'This hole is' : 'These holes are') +
      ' on your own score, not on the official card — ' + playerAsk +
      '. Settle it before sending.</div>';
  } else {
    action = '<div style="margin-top:6px">You hold ' + (mine === 1 ? 'this card' : 'these cards') +
      ' — agree the score with the player in Verify Scores, then ' + markerAsk + ', before sending.</div>';
  }
  setPanel('var(--red)', 'rgba(220,38,38,.14)',
    '<strong style="color:var(--red)">⚠️ ' + report.mismatches.length + ' hole' +
    (report.mismatches.length === 1 ? '' : 's') + ' do not match the other card</strong>' +
    '<ul style="margin:6px 0 0;padding-left:18px">' + list + '</ul>' + more + action);
  sendBtn.textContent = '📋 Review the flagged holes';
  if (anywayBtn) anywayBtn.style.display = 'block';
}

// Sign & Send goes through here so a card with unresolved differences cannot be
// sent by accident. Sending anyway stays possible -- it just has to be chosen.
function signAndSendGuard() {
  if (scoreVerification?.status === 'mismatch' && !verifyOverrideAccepted) {
    closeEmailScorecardModal();
    const first = scoreVerification.mismatches[0];
    const players = window._scorecardPlayers || getScorecardPlayerList();
    const idx = first ? players.findIndex(p => p.key === first.playerKey) : -1;
    openScorecard(idx >= 0 ? idx : currentScorecardPlayerIdx);
    return;
  }
  openSignatureModal();
}

function sendScorecardDespiteDifferences() {
  verifyOverrideAccepted = true;
  openSignatureModal();
}

async function sendScorecardEmail(playerSigDataUrl, markerSigDataUrl, opts = {}) {
  // opts.ghost   -- the specific markee card being sent (defaults to primary).
  // opts.submit  -- whether to post results to the leaderboard afterwards.
  //                 When signing several cards in one flow, only the last card
  //                 submits, since submitGroupToLeaderboard covers every markee.
  const ghost = opts.ghost !== undefined ? opts.ghost : getGhostMarkee();
  const doSubmit = opts.submit !== false;
  const emailTo = document.getElementById('scorecard-email-input')?.value.trim();
  const competitionName = document.getElementById('scorecard-competition-input')?.value.trim() || 'IGC';
  const serviceId = 'service_j4bj8e9';
  const templateId = 'template_t8baoxo';
  const publicKey = 'RdORchlPOVzUNTWxF';

  if (!emailTo) { toast('Enter an email address'); return false; }

  localStorage.setItem('ec_scorecard_email', emailTo);
  localStorage.setItem('ec_competition_name', competitionName);

  try {
    toast('Sending scorecard...');
    if (!window.emailjs) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
        s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      window.emailjs.init({ publicKey });
    }

    let scorecardHtml = buildGroupScorecardHtml(ghost);
    const groupName = [player.name, ...roundPartners.map(p => p.name)].filter(Boolean).join(', ');

    if (playerSigDataUrl || markerSigDataUrl) {
      const { playerName: pName, markerName: mName } = getSignatureRoles(ghost);
      const sigDate = new Date().toLocaleString('en-GB');
      const emptySigBox = '<div style="width:260px;height:80px;border:1px solid #ccc;background:#fff;display:inline-block;"></div>';

      function sigImgTag(url) {
        if (!url || url.length < 10) return emptySigBox;
        return `<img src="${url}" width="260" height="80" style="border:1px solid #ccc;display:block;background:#fff;">`;
      }

      scorecardHtml += `
        <table width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid #1a5c2a;margin-top:24px;font-family:Arial,sans-serif;">
          <tr>
            <td width="50%" style="padding:12px 8px 8px;vertical-align:top;">
              <div style="font-size:14px;color:#333;font-weight:bold;margin-bottom:2px;">PLAYER: ${pName}</div>
              <div style="font-size:14px;color:#666;font-style:italic;margin-bottom:6px;">I certify this is my correct score</div>
              ${sigImgTag(playerSigDataUrl)}
              <div style="font-size:14px;color:#999;margin-top:4px;">${sigDate}</div>
            </td>
            <td width="50%" style="padding:12px 8px 8px;vertical-align:top;">
              <div style="font-size:14px;color:#333;font-weight:bold;margin-bottom:2px;">MARKER: ${mName}</div>
              <div style="font-size:14px;color:#666;font-style:italic;margin-bottom:6px;">I certify I have checked this score</div>
              ${sigImgTag(markerSigDataUrl)}
              <div style="font-size:14px;color:#999;margin-top:4px;">${sigDate}</div>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding:6px 8px;">
              <div style="font-size:14px;color:#999;font-style:italic;">If signature images are not visible, please enable images in your email client (Outlook: click "Click here to download pictures").</div>
            </td>
          </tr>
        </table>`;
    }

    await window.emailjs.send(serviceId, templateId, {
      to_email: emailTo,
      competition: competitionName,
      group_name: groupName,
      course: activeCourse.name,
      tees: teeFullLabel(ghost ? (ghost.partner.teeColour || activeCourse.tee) : activeCourse.tee),
      date: currentRoundDate,
      round_code: activeRoundCode || 'N/A',
      scorecard_html: scorecardHtml,
      player_sig_url: playerSigDataUrl || '',
      marker_sig_url: markerSigDataUrl || ''
    });
    const sentName = getSignatureRoles(ghost).playerName;
    if (doSubmit) {
      toast('Scorecard emailed -- submitting to leaderboard...');
      await submitGroupToLeaderboard(competitionName);
      toast('✅ Sent to ' + emailTo + ' and submitted to leaderboard');
      getCoursesWithResultsToday().then(r => renderCourseList(r));
    } else {
      toast('✅ ' + sentName + "'s card sent to " + emailTo);
    }
    return true;

  } catch(e) {
    console.error('sendScorecardEmail error:', e);
    toast('❌ Failed at: ' + (e.text || e.message || JSON.stringify(e)));
    return false;
  }
}

async function submitGroupToLeaderboard(competitionName) {
  if (!competitionName) competitionName = 'IGC';
  if (!supabaseUrl) { console.warn('No Supabase URL'); return; }

  // Posts one player's result to the leaderboard, computed from their own
  // handicap/tee/holes. Returns true only if scores actually existed locally.
  async function submitPlayerResult(submittedName, submittedTee, submittedPar, holes, hcp, scoreKey, roundCode) {
    const pScores = (scores[scoreKey] || {})[currentRoundDate] || [];
    const hasScores = pScores.some(s => s !== null && s !== undefined);
    if (!hasScores) {
      console.warn('submitGroupToLeaderboard: no scores to submit for ' + submittedName + ' -- skipping');
      return false;
    }
    let gross = 0, net = 0, pts = 0;
    const holePoints = {};
    holes.forEach((hole, i) => {
      const sc = pScores[i];
      if (sc === null || sc === undefined) return;
      const strokes = hcp !== null ? strokesReceivedOnHole(hole.si, hcp) : 0;
      const holePts = hcp !== null ? calcStablefordPoints(sc, hole.par, hole.si, hcp) : 0;
      gross += sc;
      net += (sc - strokes);
      pts += holePts;
      holePoints[i + 1] = holePts;
    });

    const saved = await saveCompetitionResult({
      competition_name: competitionName,
      round_date: currentRoundDate,
      player_name: submittedName,
      course: activeCourse.name,
      tee: submittedTee,
      course_hcp: hcp,
      course_par: submittedPar,
      gross_score: gross || null,
      net_score: (hcp !== null && hcp !== undefined) ? net : null,
      stableford_points: (hcp !== null && hcp !== undefined) ? pts : null,
      hole_points: holePoints,
      round_code: roundCode
    });
    if (!saved) throw new Error('Could not save ' + submittedName + "'s leaderboard result.");
    return true;
  }

  const ghostHcp = gp => gp.handicap != null
    ? Math.round(gp.handicap * ((gp.slope || activeCourse.slope || 113) / 113) + ((gp.rating || activeCourse.rating || activeCourse.par) - (gp.teePar || activeCourse.par)))
    : null;
  const liveRoundCode = (activeRoundCode && !activeRoundCode.startsWith('solo_')) ? activeRoundCode : null;

  // The cards this phone signs & sends are always the cards of whoever it is
  // marking -- never the device owner's own self-kept score -- because a
  // self-filled card isn't valid for competition. Each marked player (up to 3)
  // is posted using their own handicap/tee/holes. When nobody is being marked
  // (solo or before a player to mark is chosen) we fall back to the owner's card.
  const ghosts = getGhostMarkees();
  const submittedNames = new Set();
  if (ghosts.length) {
    for (const ghost of ghosts) {
      const gp = ghost.partner;
      await submitPlayerResult(gp.name || 'Player', gp.teeColour || activeCourse.tee,
        gp.teePar || activeCourse.par || 72, ghost.holes, ghostHcp(gp), ghost.key, liveRoundCode);
      submittedNames.add(normalisePlayerName(gp.name));
    }
  } else {
    await submitPlayerResult(player.name || 'Player', activeCourse.tee, activeCourse.par || 72,
      activeCourse.holes, getEffectiveHandicap(activeCourse.id), activeCourse._scoreKey || activeCourse.id, liveRoundCode);
    submittedNames.add(normalisePlayerName(player.name));
  }

  // Also submit noPhone (ghost) partners' scores recorded by their marker --
  // this runs whether or not the cards above had scores, skipping anyone already
  // posted as a marked player above.
  const ghostPartners = roundPartners.filter(p => p.noPhone && p.name);
  for (const gp of ghostPartners) {
    if (submittedNames.has(normalisePlayerName(gp.name))) continue;
    const gpIdx = roundPartners.indexOf(gp);
    const gpKey = partnerScoreKey(roundPartners[gpIdx], gpIdx);
    await submitPlayerResult(gp.name, gp.teeColour || activeCourse.tee,
      gp.teePar || activeCourse.par || 72, gp.teeHoles || activeCourse.holes, ghostHcp(gp), gpKey, null);
    submittedNames.add(normalisePlayerName(gp.name));
  }
}

// Countback: compare two players over last N holes
function countback(a, b) {
  const aH = a.hole_points || {};
  const bH = b.hole_points || {};
  for (const n of [9, 6, 3, 1]) {
    let aSum = 0, bSum = 0;
    for (let h = 19 - n; h <= 18; h++) {
      aSum += aH[h] || 0;
      bSum += bH[h] || 0;
    }
    if (aSum !== bSum) return bSum - aSum;
  }
  return 0; // true tie
}

function sortLeaderboard(players) {
  return [...players].sort((a, b) => {
    const diff = (b.stableford_points || 0) - (a.stableford_points || 0);
    if (diff !== 0) return diff;
    return countback(a, b);
  });
}

function buildLeaderboardHtml(results, competitionName) {
  const sorted = sortLeaderboard(results);
  let rows = '';
  let rank = 1;
  sorted.forEach((p, i) => {
    const prevSame = i > 0 && sorted[i-1].stableford_points === p.stableford_points;
    const cb = prevSame ? (countback(sorted[i-1], p) === 0 ? ' (tied)' : ' (CB)') : '';
    const bg = i % 2 === 0 ? '' : 'background:#f9f9f9;';
    // Vs par calculation
    const gross = p.gross_score || 0;
    const par = p.course_par || activeCourse?.par || 72;
    const diff = gross - par;
    const vsPar = gross && par ? (diff === 0 ? 'E' : diff > 0 ? '+' + diff : '' + diff) : '--';
    const vsParColor = diff < 0 ? '#15803d' : diff === 0 ? '#333' : '#dc2626';
    rows += '<tr>' +
      '<td style="padding:8px 6px;text-align:center;font-weight:bold;' + bg + '">' + rank + '</td>' +
      '<td style="padding:8px 6px;font-weight:600;' + bg + '">' + p.player_name + '</td>' +
      '<td style="padding:8px 6px;text-align:center;color:#666;' + bg + '">' + (p.tee || '') + '</td>' +
      '<td style="padding:8px 6px;text-align:center;' + bg + '">' + (p.course_hcp ?? '--') + '</td>' +
      '<td style="padding:8px 6px;text-align:center;' + bg + '">' + (p.gross_score || '--') + '</td>' +
      '<td style="padding:8px 6px;text-align:center;font-weight:700;color:' + vsParColor + ';' + bg + '">' + vsPar + '</td>' +
      '<td style="padding:8px 6px;text-align:center;' + bg + '">' + (p.net_score || '--') + '</td>' +
      '<td style="padding:8px 6px;text-align:center;color:#1a7a0a;font-weight:bold;' + bg + '">' + (p.stableford_points || '--') + 'p' + cb + '</td>' +
      '</tr>';
    if (!prevSame) rank = i + 2;
  });

  return '<div style="padding:20px 28px;">' +
    '<div style="font-size:17px;font-weight:bold;color:#1a3a0a;margin-bottom:14px;">' + competitionName + ' -- Results</div>' +
    '<table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;font-size:15px;">' +
    '<tr>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">#</th>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:left;">Player</th>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Tee</th>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">HCP</th>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Gross</th>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">+/-</th>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Net</th>' +
    '<th style="background:#1a3a0a;color:#FACC15;padding:7px 6px;text-align:center;">Pts</th>' +
    '</tr>' +
    rows +
    '</table>' +
    '<div style="font-size:14px;color:#999;margin-top:10px;">CB = countback applied (last 9, 6, 3, 1 holes)</div>' +
    '</div>';
}

// --------------------------------------------------
//  STANDINGS
function openStandingsModal() {
  closeEmailScorecardModal();
  modalOpen('standings-modal');
  loadStandings();
}

function openResultsForCourse(courseName) {
  // Set a temporary course name override for the standings query
  window._resultsCourseName = courseName;
  modalOpen('standings-modal');
  loadStandings(courseName);
}

function closeStandingsModal() {
  modalClose('standings-modal');
}

async function loadStandings(courseName, sortBy = 'pts') {
  const el = document.getElementById('standings-content');
  if (!el) return;
  el.innerHTML = '<div style="text-align:center;color:var(--grey);padding:20px;">Loading...</div>';

  const competitionName = document.getElementById('scorecard-competition-input')?.value.trim()
    || localStorage.getItem('ec_competition_name') || 'IGC';
  const course = courseName || (activeCourse ? activeCourse.name : '') || window._resultsCourseName || '';

  try {
    const results = await sbFetch(
      'competition_results?competition_name=eq.' + encodeURIComponent(competitionName) +
      '&round_date=eq.' + currentRoundDate +
      (course ? '&course=eq.' + encodeURIComponent(course) : '') +
      '&order=id.desc'
    );

    if (!results || results.length === 0) {
      el.innerHTML = '<div style="text-align:center;color:var(--grey);padding:20px;">No results yet for ' +
        (course || competitionName) + ' today.<br><br>Results appear here as each group sends their scorecard.</div>';
      return;
    }

    // Deduplicate — keep only most recent per player
    const seen = new Set();
    const unique = results.filter(r => {
      if (seen.has(r.player_name)) return false;
      seen.add(r.player_name);
      return true;
    });

    // Sort by selected column
    let sorted;
    if (sortBy === 'gross') {
      sorted = [...unique].sort((a, b) => (a.gross_score || 999) - (b.gross_score || 999));
    } else if (sortBy === 'net') {
      sorted = [...unique].sort((a, b) => (a.net_score || 999) - (b.net_score || 999));
    } else {
      sorted = sortLeaderboard(unique); // default: Stableford with countback
    }

    // Store course safely for sort clicks
    window._standingsCourse = course || '';
    const thStyle = (col) => {
      const active = sortBy === col;
      return `padding:8px 6px;color:${active ? '#fff' : 'var(--yellow)'};text-align:center;cursor:pointer;` +
             `${active ? 'background:rgba(255,255,255,.15);border-radius:4px;' : ''}user-select:none;`;
    };

    let html = '<div style="font-size:15px;color:var(--grey);margin-bottom:10px;">' +
      competitionName + ' &nbsp;·&nbsp; ' + (course || 'All courses') +
      ' &nbsp;·&nbsp; ' + currentRoundDate +
      ' &nbsp;·&nbsp; ' + unique.length + ' players</div>';

    html += '<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:15px;">';
    html += '<tr style="background:var(--green-mid);">' +
      '<th style="padding:8px 6px;color:var(--yellow);text-align:center;">#</th>' +
      '<th style="padding:8px 6px;color:var(--yellow);text-align:left;">Player</th>' +
      '<th style="padding:8px 6px;color:var(--yellow);text-align:center;">CH</th>' +
      `<th onclick="loadStandings(window._standingsCourse,'gross')" style="${thStyle('gross')}">Gross${sortBy==='gross'?' ▲':''}</th>` +
      `<th onclick="loadStandings(window._standingsCourse,'net')" style="${thStyle('net')}">Net${sortBy==='net'?' ▲':''}</th>` +
      `<th onclick="loadStandings(window._standingsCourse,'pts')" style="${thStyle('pts')}">Pts${sortBy==='pts'?' ▼':''}</th>` +
      '</tr>';

    let rank = 1;
    sorted.forEach((p, i) => {
      const nextSame = sortBy === 'pts' && i < sorted.length - 1 && sorted[i+1].stableford_points === p.stableford_points;
      const isCB = nextSame && countback(p, sorted[i+1]) !== 0;
      const rowBg = i % 2 === 0 ? 'var(--card)' : 'var(--bg)';
      const rankLabel = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : rank;
      const prevSame = sortBy === 'pts' && i > 0 && sorted[i-1].stableford_points === p.stableford_points;
      html += '<tr style="background:' + rowBg + ';">' +
        '<td style="padding:8px 6px;text-align:center;font-weight:bold;">' + rankLabel + '</td>' +
        '<td style="padding:8px 6px;font-weight:600;">' + p.player_name +
          (isCB ? ' <span style="font-size:14px;color:var(--grey)">(CB)</span>' : '') + '</td>' +
        '<td style="padding:8px 6px;text-align:center;color:var(--grey);">' + (p.course_hcp ?? '--') + '</td>' +
        '<td style="padding:8px 6px;text-align:center;' + (sortBy==='gross'?'color:var(--yellow);font-weight:700;':'') + '">' + (p.gross_score || '--') + '</td>' +
        '<td style="padding:8px 6px;text-align:center;' + (sortBy==='net'?'color:var(--yellow);font-weight:700;':'') + '">' + (p.net_score || '--') + '</td>' +
        '<td style="padding:8px 6px;text-align:center;color:#4ade80;font-weight:bold;">' + (p.stableford_points || '--') + 'p</td>' +
        '</tr>';
      if (!prevSame) rank = i + 2;
    });

    html += '</table>';
    if (sortBy === 'pts') html += '<div style="font-size:14px;color:var(--grey);margin-top:8px;text-align:center;">CB = countback applied (last 9, 6, 3, 1 holes)</div>';
    html += '<div style="font-size:14px;color:var(--grey);margin-top:4px;text-align:center;">Tap Gross, Net or Pts to sort</div>';
    el.innerHTML = html;
  } catch(e) {
    el.innerHTML = '<div style="color:var(--red);padding:20px;">Error loading standings: ' + e.message + '</div>';
  }
}


async function sendResultsSummaryEmail() {
  const emailTo = document.getElementById('scorecard-email-input')?.value.trim()
    || localStorage.getItem('ec_scorecard_email') || '';
  const competitionName = localStorage.getItem('ec_competition_name') || 'IGC';
  const serviceId = 'service_j4bj8e9';
  const templateId = 'template_t8baoxo';
  const publicKey = 'RdORchlPOVzUNTWxF';

  if (!emailTo) { toast('Enter an email address first'); return; }
  toast('Fetching all results...');

  try {
    const results = await sbFetch(
      'competition_results?competition_name=eq.' + encodeURIComponent(competitionName) +
      '&round_date=eq.' + currentRoundDate +
      '&order=id.desc'
    );

    if (!results || results.length === 0) {
      toast('No results found for ' + competitionName);
      return;
    }

    // Deduplicate -- keep most recent per player
    const seen = new Set();
    const unique = results.filter(r => {
      if (seen.has(r.player_name)) return false;
      seen.add(r.player_name);
      return true;
    });

    if (!window.emailjs) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
        s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      window.emailjs.init({ publicKey });
    }

    const leaderboardHtml = buildLeaderboardHtml(unique, competitionName);

    await window.emailjs.send(serviceId, templateId, {
      to_email: emailTo,
      competition: competitionName + ' -- Final Results',
      group_name: results.length + ' players',
      course: activeCourse ? activeCourse.name : '',
      tees: 'All tees',
      date: currentRoundDate,
      round_code: 'SUMMARY',
      scorecard_html: leaderboardHtml
    });

    toast('Results summary sent to ' + emailTo);
  } catch(e) {
    toast('Failed: ' + (e.text || e.message));
  }
}


// --------------------------------------------------
//  ADD COURSE MODAL
// --------------------------------------------------
function openAddCourse() {
  // Check if API key needed for upload
  modalOpen('add-course-modal');
}

function closeAddCourse() {
  modalClose('add-course-modal');
  resetUploadForm();
}

function switchMethod(method) {
  document.getElementById('method-upload').style.display = method === 'upload' ? 'block' : 'none';
  document.getElementById('method-manual').style.display = method === 'manual' ? 'block' : 'none';
  document.getElementById('method-tab-upload').className = 'method-tab' + (method === 'upload' ? ' active' : '');
  document.getElementById('method-tab-manual').className = 'method-tab' + (method === 'manual' ? ' active' : '');
}

function buildManualHolesGrid() {
  const grid = document.getElementById('manual-holes-grid');
  let html = '';
  for (let h = 1; h <= 18; h++) {
    html += `<div class="hole-form-card">
      <div class="hfc-num">Hole ${h}</div>
      <div class="hole-form-inputs">
        <div>
          <input type="number" id="mn-h${h}-par" placeholder="4" min="3" max="6">
          <div class="input-lbl">Par</div>
        </div>
        <div>
          <input type="number" id="mn-h${h}-m" placeholder="350" min="50" max="700">
          <div class="input-lbl">Metres</div>
        </div>
        <div>
          <input type="number" id="mn-h${h}-si" placeholder="1" min="1" max="18">
          <div class="input-lbl">SI</div>
        </div>
      </div>
    </div>`;
  }
  grid.innerHTML = html;
}

let extractedCourseData = null;

async function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  document.getElementById('upload-drop').querySelector('p').textContent = file.name;
  document.getElementById('upload-drop').classList.add('has-file');
  document.getElementById('upload-processing').style.display = 'block';
  document.getElementById('upload-preview').style.display = 'none';

  try {
    // Read file as base64
    const base64 = await new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result.split(',')[1]);
      r.onerror = rej;
      r.readAsDataURL(file);
    });

    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf';
    if (!isImage && !isPdf) throw new Error('Unsupported file type');

    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'course_import',
        file: { mediaType: file.type, data: base64 }
      })
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);

    let json = data.content[0].text.trim();
    json = json.replace(/```json\n?/g,'').replace(/```\n?/g,'').trim();
    extractedCourseData = JSON.parse(json);

    // Normalise: if the AI returned old flat format, wrap it
    if (!extractedCourseData.tees && extractedCourseData.holes) {
      extractedCourseData = {
        name: extractedCourseData.name,
        tees: [{
          colour: extractedCourseData.tee || 'Unknown',
          totalMetres: extractedCourseData.totalMetres,
          par: extractedCourseData.par,
          ratingMen: extractedCourseData.rating || null,
          slopeMen: extractedCourseData.slope || null,
          ratingLadies: null,
          slopeLadies: null,
          holes: extractedCourseData.holes
        }]
      };
    }

    // Normalise tees: convert old rating/slope to correct men/ladies fields
    if (extractedCourseData.tees) {
      const tees = extractedCourseData.tees;

      tees.forEach(tee => {
        // Ensure all gender fields exist
        if (tee.ratingMen === undefined) tee.ratingMen = null;
        if (tee.slopeMen === undefined) tee.slopeMen = null;
        if (tee.ratingLadies === undefined) tee.ratingLadies = null;
        if (tee.slopeLadies === undefined) tee.slopeLadies = null;

        // Convert legacy flat rating/slope fields
        if (tee.rating !== undefined || tee.slope !== undefined) {
          const colour = (tee.colour || '').toLowerCase();
          const isBlue = colour === 'blue' || colour === 'bleu';
          const isRed  = colour === 'red'  || colour === 'rouge';

          if (isBlue || isRed) {
            // Blue and Red: CR/Slope from card → ladies only
            // Men's CR/Slope left null — enter manually via ✏️
            tee.ratingLadies = tee.rating || null;
            tee.slopeLadies  = tee.slope  || null;
            tee.ratingMen    = null;
            tee.slopeMen     = null;
          } else {
            // White, Yellow, numeric tees → men only
            tee.ratingMen    = tee.rating || null;
            tee.slopeMen     = tee.slope  || null;
            tee.ratingLadies = tee.ratingLadies || null;
            tee.slopeLadies  = tee.slopeLadies  || null;
          }
          delete tee.rating;
          delete tee.slope;
        }

        // Also handle case where AI already put Blue/Red into ratingMen — move to ladies
        const colour = (tee.colour || '').toLowerCase();
        const isBlue = colour === 'blue' || colour === 'bleu';
        const isRed  = colour === 'red'  || colour === 'rouge';
        if ((isBlue || isRed) && tee.ratingMen && !tee.ratingLadies) {
          tee.ratingLadies = tee.ratingMen;
          tee.slopeLadies  = tee.slopeMen;
          tee.ratingMen    = null;
          tee.slopeMen     = null;
        }
      });
    }

    // Populate preview form
    document.getElementById('up-name').value = extractedCourseData.name || '';
    // Hide the old single-tee fields, show tee summary instead
    const tees = extractedCourseData.tees || [];
    document.getElementById('up-tee').value = tees[0]?.colour || 'Yellow';
    document.getElementById('up-total').value = tees[0]?.totalMetres || '';
    document.getElementById('up-par').value = tees[0]?.par || '';
    document.getElementById('up-cr').value = tees[0]?.rating || '';
    document.getElementById('up-slope').value = tees[0]?.slope || '';

    const teesText = tees.map(t =>
      `${t.colour} Tees -- Par ${t.par}, ${t.totalMetres}m, CR ${t.rating}, Slope ${t.slope}\n` +
      (t.holes || []).slice(0,3).map(h => `  H${h.h}: Par ${h.par}, ${h.m}m, SI ${h.si}`).join('\n') +
      (t.holes && t.holes.length > 3 ? `\n  ...and ${t.holes.length - 3} more holes` : '')
    ).join('\n\n');
    document.getElementById('up-holes-preview').textContent = teesText || 'No holes extracted';

    document.getElementById('upload-processing').style.display = 'none';
    document.getElementById('upload-preview').style.display = 'block';

  } catch(e) {
    document.getElementById('upload-processing').style.display = 'none';
    toast('Error reading scorecard: ' + e.message);
  }
}

function resetUploadForm() {
  document.getElementById('upload-drop').querySelector('p').textContent = 'Tap to pick a scorecard photo or PDF';
  document.getElementById('upload-drop').classList.remove('has-file');
  document.getElementById('upload-processing').style.display = 'none';
  document.getElementById('upload-preview').style.display = 'none';
  document.getElementById('file-input').value = '';
  extractedCourseData = null;
}

function saveUploadedCourse() {
  if (!extractedCourseData) return;
  const name = document.getElementById('up-name').value.trim() || extractedCourseData.name;
  const tees = extractedCourseData.tees || [];
  if (!name || tees.length === 0) { toast('Course data incomplete'); return; }
  if (tees.some(t => !t.holes || t.holes.length < 9)) { toast('Some tees have fewer than 9 holes'); return; }

  const course = { id: 'course-' + Date.now(), name, tees };
  courses.push(course);
  saveStorage();
  closeAddCourse();
  renderCourseSelector();
  toast('Course added: ' + name + ' (' + tees.length + ' tee' + (tees.length > 1 ? 's' : '') + ')');
}

function saveManualCourse() {
  const name = document.getElementById('mn-name').value.trim();
  if (!name) { toast('Enter a course name'); return; }
  const tee = document.getElementById('mn-tee').value;
  const par = parseInt(document.getElementById('mn-par').value);
  const totalMetres = parseInt(document.getElementById('mn-total').value) || 0;
  const rating = parseFloat(document.getElementById('mn-cr').value) || null;
  const slope = parseInt(document.getElementById('mn-slope').value) || null;

  const holes = [];
  for (let h = 1; h <= 18; h++) {
    const p = parseInt(document.getElementById(`mn-h${h}-par`).value);
    const m = parseInt(document.getElementById(`mn-h${h}-m`).value);
    const si = parseInt(document.getElementById(`mn-h${h}-si`).value) || h;
    if (!p || !m) { toast(`Fill in Par and Metres for hole ${h}`); return; }
    holes.push({ h, par: p, m, si });
  }

  const calculatedTotal = holes.reduce((s,h) => s + h.m, 0);
  const calculatedPar = holes.reduce((s,h) => s + h.par, 0);

  const course = {
    id: 'course-' + Date.now(),
    name,
    tees: [{
      colour: tee,
      totalMetres: totalMetres || calculatedTotal,
      par: par || calculatedPar,
      rating: rating || null,
      slope: slope || null,
      holes
    }]
  };
  courses.push(course);
  saveStorage();
  closeAddCourse();
  renderCourseSelector();
  toast('Course added: ' + name);
}

function showHoleImage() {
  if (!activeCourse) return;
  const hole = activeCourse.holes[currentHole];
  if (!hole) return;

  const courseRef = courses.find(c => normaliseCourse(c).id === activeCourse.id);
  const img = courseRef && courseRef.holeImages ? courseRef.holeImages[hole.h] : hole.img || null;

  if (!img) { toast('No image for this hole'); return; }

  const modal = document.getElementById('hole-image-modal');
  const imgEl = document.getElementById('hole-image-img');
  const label = document.getElementById('hole-image-label');
  if (!modal || !imgEl) return;
  imgEl.src = img;
  if (label) label.textContent = activeCourse.name + ' — Hole ' + hole.h + '  Par ' + hole.par;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeHoleImage() {
  const modal = document.getElementById('hole-image-modal');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';
}

// Official "course conditions" / greens status pages, keyed by course id.
// Rendered as a "Check Course Conditions" link at the bottom of each local rules modal.
const COURSE_CONDITIONS_URLS = {
  'empereur': 'https://golf-empereur.com/golf/',
  'pierpont': 'https://pierpont.be/fr/les-parcours/etat-des-terrains',
  'enghien-arenberg': 'https://golfclubenghien.com/fr/les-parcours/etat-des-terrains',
  'royal-limburg-golf': 'https://klgc.be/course-conditions/',
  'national-golf-brussels': 'https://www.thenationalgolf.be/en/play/course-status',
  'steenhoven-country-club': 'https://steenhoven.be/baanstatus/',
  'rigenee-golf': 'https://www.rigenee.be/etat-des-terrains',
  'la-bawette': 'https://golflabawette.green/parcours/',
  'mont-garni': 'https://www.golfmontgarni.be/fr/parcours',
  'royal-waterloo-lion': 'https://www.rwgc.be/',
  'royal-waterloo-marache': 'https://www.rwgc.be/',
  'louvain-la-neuve': 'https://www.golflln.com/',
  'royal-zoute-championship': 'https://www.rzgc.be/golf/course-conditions',
  'royal-ostend': 'https://rogc.eu/',
  'millennium-golf': 'https://millenniumgolf.be/',
  'royal-hainaut-etangs-bruyeres': 'https://golfhainaut.be/',
  'royal-hainaut-quesnoy-etangs': 'https://golfhainaut.be/',
  'royal-hainaut-bruyeres-quesnoy': 'https://golfhainaut.be/'
};

function openLocalRules(courseId) {
  const course = courses.find(c => normaliseCourse(c).id === courseId);
  if (!course) return;
  const c = normaliseCourse(course);
  const modal = document.getElementById('local-rules-modal');
  const title = document.getElementById('local-rules-title');
  const body = document.getElementById('local-rules-body');
  if (!modal || !title || !body) return;
  title.textContent = c.name + ' — Local Rules';
  // Convert phone numbers to clickable tel: links
  const text = (c.localRules || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Make URLs clickable
  let linked = text.replace(
    /(https?:\/\/[^\s]+)/g,
    function(url) {
      const clean = url.replace(/[.,)]+$/, '');
      return '<a href="' + clean + '" target="_blank" rel="noopener" style="color:#4ade80;text-decoration:underline;">' + clean + '</a>';
    }
  );
  // Convert phone numbers to clickable tel: links
  linked = linked.replace(
    /(\b\d[\d\s]{6,}\d\b)/g,
    function(num) {
      const clean = num.replace(/\s/g, '');
      return '<a href="tel:' + clean + '" style="color:#4ade80;text-decoration:underline;">' + num + '</a>';
    }
  );
  // Append a "Check Course Conditions" link to the club's official greens-status page.
  const conditionsUrl = COURSE_CONDITIONS_URLS[c.id];
  if (conditionsUrl) {
    linked += '<div style="margin-top:16px;padding-top:12px;border-top:1px solid rgba(255,255,255,.15);">'
      + '<a href="' + conditionsUrl + '" target="_blank" rel="noopener" '
      + 'style="display:inline-block;font-weight:700;color:#4ade80;text-decoration:underline;">'
      + '⛳ Check Course Conditions</a></div>';
  }
  body.innerHTML = linked;
  modalOpen('local-rules-modal');
}

function closeLocalRules() { modalClose('local-rules-modal'); }

// --------------------------------------------------
//  SIGNATURES
// --------------------------------------------------
let _sigDrawing = {};
let _sigData = { player: null, marker: null };

// When marking several players, each one gets their own card to sign & send.
// _signQueue holds the markee cards still to sign, _signPos is the one on
// screen. A solo/no-markee round runs as a single-entry queue of [null].
let _signQueue = [null];
let _signPos = 0;

function openSignatureModal() {
  const ghosts = getGhostMarkees();
  _signQueue = ghosts.length ? ghosts : [null];
  _signPos = 0;
  showSignatureCard();
}

// Renders the signature modal for the card at _signPos: sets the player/marker
// names, the "Card X of Y" progress line and the button label, and initialises
// fresh canvases.
function showSignatureCard() {
  const ghost = _signQueue[_signPos];
  const { playerName: pName, markerName: mName, isSolo } = getSignatureRoles(ghost);

  document.getElementById('sig-player-name').textContent = pName;
  document.getElementById('sig-marker-name').textContent = mName || 'No marker (solo round)';

  // Show/hide marker section based on whether there's a marker
  const markerSection = document.getElementById('sig-marker-section');
  if (markerSection) markerSection.style.display = isSolo ? 'none' : 'block';

  const total = _signQueue.length;
  const isLast = _signPos >= total - 1;
  const progress = document.getElementById('sig-progress');
  if (progress) {
    if (total > 1) {
      progress.style.display = 'block';
      progress.textContent = 'Card ' + (_signPos + 1) + ' of ' + total + ' · ' + pName;
    } else {
      progress.style.display = 'none';
    }
  }
  const btn = document.getElementById('sig-confirm-btn');
  if (btn) {
    btn.disabled = false;
    btn.textContent = isLast ? '📤 Confirm & Send Scorecard' : '➡️ Confirm & Next Card';
  }

  _sigData = { player: null, marker: null };
  modalOpen('signature-modal');
  setTimeout(() => {
    initSigCanvas('player');
    if (!isSolo) initSigCanvas('marker');
  }, 100);
}

function closeSignatureModal() { modalClose('signature-modal'); }

function initSigCanvas(role) {
  const canvas = document.getElementById('sig-' + role + '-canvas');
  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();
  const w = rect.width > 0 ? Math.floor(rect.width) : 320;
  canvas.width = w;
  canvas.height = 200;

  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.fillStyle = '#cccccc';
  ctx.font = '13px Arial';
  ctx.fillText('Sign here ✍', 10, 105);
  ctx.fillStyle = '#000000';

  let drawing = false;
  let hasSigned = false;

  // Track strokes as SVG paths for email-safe export
  let svgPaths = [];
  let currentPath = [];

  function getXY(e) {
    const r = canvas.getBoundingClientRect();
    const src = e.touches ? e.touches[0] : e;
    return [+(src.clientX - r.left).toFixed(1), +(src.clientY - r.top).toFixed(1)];
  }

  function startDraw(e) {
    if (!hasSigned) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#000000';
      hasSigned = true;
    }
    drawing = true;
    const [x, y] = getXY(e);
    currentPath = [[x, y]];
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function moveDraw(e) {
    if (!drawing) return;
    const [x, y] = getXY(e);
    currentPath.push([x, y]);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function endDraw() {
    if (!drawing) return;
    drawing = false;
    if (currentPath.length > 1) svgPaths.push([...currentPath]);
    // Build SVG string for email
    const svgW = canvas.width, svgH = canvas.height;
    let pathStr = svgPaths.map(pts =>
      'M ' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L ')
    ).join(' ');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" style="background:#fff;border:1px solid #ccc;border-radius:4px;">` +
      `<rect width="${svgW}" height="${svgH}" fill="#ffffff"/>` +
      (pathStr ? `<path d="${pathStr}" stroke="#000000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` : '') +
      `</svg>`;
    _sigData[role] = svg;
  }

  canvas.onmousedown  = (e) => { e.preventDefault(); startDraw(e); };
  canvas.onmousemove  = (e) => { e.preventDefault(); moveDraw(e); };
  canvas.onmouseup    = (e) => { endDraw(); };
  canvas.onmouseleave = (e) => { endDraw(); };
  canvas.ontouchstart = (e) => { e.preventDefault(); startDraw(e); };
  canvas.ontouchmove  = (e) => { e.preventDefault(); moveDraw(e); };
  canvas.ontouchend   = (e) => { e.preventDefault(); endDraw(); };

  // Store ref to reset paths on clear
  canvas._resetSig = () => { svgPaths = []; currentPath = []; hasSigned = false; };
}

function clearSig(role) {
  const canvas = document.getElementById('sig-' + role + '-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#cccccc';
  ctx.font = '13px Arial';
  ctx.fillText('Sign here ✍', 10, 105);
  if (canvas._resetSig) canvas._resetSig();
  _sigData[role] = null;
}

async function uploadSignatureToSupabase(role, canvas) {
  // Use the SVG path data captured during drawing
  const svgData = _sigData[role];
  if (!svgData) throw new Error('No signature data for ' + role);

  const filename = `sig_${role}_${Date.now()}.svg`;
  const uploadUrl = supabaseUrl + '/storage/v1/object/signatures/' + filename;

  const res = await fetch(uploadUrl, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + supabaseKey,
      'Content-Type': 'image/svg+xml',
      'x-upsert': 'true'
    },
    body: svgData
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error('Upload ' + role + ' failed (' + res.status + '): ' + err);
  }

  const publicUrl = supabaseUrl + '/storage/v1/object/public/signatures/' + filename;
  console.log('Signature uploaded:', publicUrl);
  return publicUrl;
}

// Upload a captured signature (stored as SVG in _sigData) as a PNG to Supabase
// storage and return its public URL. Falls back to a base64 PNG / SVG data URL
// if the upload fails, so the email always has something to render. Shared by
// the group Sign & Send flow and the scan/manual card flow.
async function uploadSigAsPng(role) {
  const svgData = _sigData[role];
  if (!svgData) return null;
  const filename = 'sig_' + role + '_' + Date.now() + '.png';

  // Convert SVG to PNG via canvas for maximum email compatibility
  let uploadBlob;
  try {
    const img = new Image();
    const svgBlob = new Blob([svgData], {type: 'image/svg+xml'});
    const svgUrl = URL.createObjectURL(svgBlob);
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = svgUrl;
    });
    const cvs = document.createElement('canvas');
    cvs.width = 320; cvs.height = 120;
    const ctx = cvs.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 320, 120);
    ctx.drawImage(img, 0, 0, 320, 120);
    URL.revokeObjectURL(svgUrl);
    uploadBlob = await new Promise(resolve => cvs.toBlob(resolve, 'image/png'));
  } catch(e) {
    console.warn('SVG to PNG conversion failed:', e);
    // Fall back to SVG upload
    uploadBlob = new Blob([svgData], {type: 'image/svg+xml'});
  }

  try {
    const res = await fetch(supabaseUrl + '/storage/v1/object/signatures/' + filename, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + supabaseKey,
        'Content-Type': uploadBlob.type,
        'x-upsert': 'true'
      },
      body: uploadBlob
    });
    if (res.ok) {
      return supabaseUrl + '/storage/v1/object/public/signatures/' + filename;
    }
    const err = await res.text();
    const el = document.getElementById('toast');
    el.textContent = 'Upload error ' + res.status + ': ' + err.slice(0, 80);
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 8000);
  } catch(e) {
    console.warn('Upload error:', e);
  }
  // Fall back to base64 PNG
  try {
    const img = new Image();
    const svgBlob = new Blob([svgData], {type: 'image/svg+xml'});
    const svgUrl = URL.createObjectURL(svgBlob);
    await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = svgUrl; });
    const cvs = document.createElement('canvas');
    cvs.width = 320; cvs.height = 120;
    const ctx = cvs.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 320, 120);
    ctx.drawImage(img, 0, 0, 320, 120);
    URL.revokeObjectURL(svgUrl);
    return cvs.toDataURL('image/png');
  } catch(e) {}
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
}

function confirmSignAndSend() {
  if (!_sigData.player) { toast('Please sign as player first'); return; }
  const ghost = _signQueue[_signPos];
  const { isSolo, playerName } = getSignatureRoles(ghost);
  if (!isSolo && !_sigData.marker) { toast('Please sign as marker first'); return; }

  const isLast = _signPos >= _signQueue.length - 1;
  const confirmButton = document.getElementById('sig-confirm-btn');
  if (confirmButton) confirmButton.disabled = true;
  toast(_signQueue.length > 1 ? 'Uploading ' + playerName + "'s signatures..." : 'Uploading signatures...');

  const uploads = [uploadSigAsPng('player')];
  if (!isSolo) uploads.push(uploadSigAsPng('marker'));

  Promise.all(uploads).then(async urls => {
    const pUrl = urls[0] || null;
    const mUrl = urls[1] || null;
    // Send this markee's card. Only the final card submits to the leaderboard --
    // submitGroupToLeaderboard already posts every marked player at once.
    const sent = await sendScorecardEmail(pUrl, mUrl, { ghost, submit: isLast });
    if (!sent) {
      if (confirmButton) confirmButton.disabled = false;
      return;
    }
    if (isLast) {
      clearCompletedRoundSync();
      closeSignatureModal();
      closeEmailScorecardModal();
      toast('✅ Scorecards sent. Invite closed — playing partners stay on this phone until 23:59.');
    } else {
      _signPos++;
      showSignatureCard();
    }
  }).catch(error => {
    console.error('Signature upload failed:', error);
    if (confirmButton) confirmButton.disabled = false;
    toast('❌ Signatures could not be uploaded. Try again.');
  });
}

// --------------------------------------------------
//  SCAN SCORECARD
// --------------------------------------------------
let _scanImageData = null;
let _scannedScores = null;

function handleScanUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    _scanImageData = e.target.result; // base64 data URL
    const preview = document.getElementById('scan-preview');
    const img = document.getElementById('scan-preview-img');
    const uploadArea = document.getElementById('scan-upload-area');
    const scanBtn = document.getElementById('scan-btn');
    img.src = _scanImageData;
    preview.style.display = 'block';
    uploadArea.style.display = 'none';
    scanBtn.style.display = 'block';
    document.getElementById('scan-result').style.display = 'none';
    document.getElementById('scan-submit-btn').style.display = 'none';
    document.getElementById('scan-manual-grid-wrap').style.display = 'none';
    hideScanSignatures();
    _scannedScores = null;
  };
  reader.readAsDataURL(file);
}

// Populate the player picker from the club member list (plus "self"), so the
// organiser picks whoever the paper card belongs to straight from the directory
// instead of retyping a name. Defaults to "self" -- the common case is scanning
// YOUR OWN paper card because your marker (who may be a no-phone partner)
// couldn't sign it digitally.
function populateScanPlayerSelect() {
  const sel = document.getElementById('scan-player-select');
  if (!sel) return;
  const prevVal = sel.value;
  let opts = '<option value="">-- Select player --</option>';
  opts += `<option value="self">${player.name || 'You'} (You)</option>`;
  playerDirectory.forEach((m, i) => {
    if (!m.name) return;
    opts += `<option value="m${i}">${m.name}</option>`;
  });
  opts += '<option value="other">Other / not in app</option>';
  sel.innerHTML = opts;
  if (Array.from(sel.options).some(o => o.value === prevVal) && prevVal !== '') {
    sel.value = prevVal;
  } else {
    sel.value = 'self';
  }
  onScanPlayerSelect();
}

function onScanPlayerSelect() {
  const sel = document.getElementById('scan-player-select');
  const nameInput = document.getElementById('scan-player-name');
  const hcpInput = document.getElementById('scan-player-hcp');
  const hcpSourceEl = document.getElementById('scan-hcp-source');
  const val = sel.value;

  if (val === 'self') {
    nameInput.value = player.name || '';
    hcpInput.value = (player.handicap !== null && player.handicap !== undefined) ? player.handicap : '';
    hcpSourceEl.textContent = '(from your profile)';
    hcpSourceEl.style.color = 'var(--grey)';
  } else if (val.startsWith('m')) {
    const m = playerDirectory[parseInt(val.slice(1), 10)];
    if (m) {
      nameInput.value = m.name || '';
      // The directory doesn't store handicaps, so it must be read off the card.
      hcpInput.value = '';
      hcpSourceEl.textContent = '(enter handicap from card)';
      hcpSourceEl.style.color = 'var(--grey)';
    }
  } else if (val === 'other') {
    nameInput.value = '';
    hcpInput.value = '';
    hcpSourceEl.textContent = '';
    nameInput.focus();
  } else {
    hcpSourceEl.textContent = '';
  }
}

async function scanScorecard() {
  if (!_scanImageData) { toast('Take a photo first'); return; }
  if (!activeCourse) { toast('Select a course and tee first'); return; }

  const btn = document.getElementById('scan-btn');
  const resultDiv = document.getElementById('scan-result');
  btn.textContent = '⏳ Reading card...';
  btn.disabled = true;
  resultDiv.style.display = 'none';
  document.getElementById('scan-submit-btn').style.display = 'none';

  try {
    const holes = activeCourse.holes;
    const holeList = holes.map(h => `H${h.h}(par${h.par})`).join(' ');

    const base64 = _scanImageData.split(',')[1];
    const mediaType = _scanImageData.split(';')[0].split(':')[1];

    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'scorecard_scan',
        image: { mediaType, data: base64 },
        holeCount: holes.length
      })
    });

    const data = await response.json();

    if (!response.ok) {
      const apiErr = data?.error?.message || ('HTTP ' + response.status);
      throw new Error('API error: ' + apiErr);
    }

    const text = data.content?.[0]?.text || '';
    if (!text) {
      console.warn('scanScorecard: empty content from API. stop_reason=', data.stop_reason, 'full response=', JSON.stringify(data));
      throw new Error('Empty response from API (stop_reason: ' + (data.stop_reason || 'unknown') + ') -- try again');
    }
    const clean = text.replace(/```json|```/g, '').trim();
    let parsed;
    try {
      parsed = JSON.parse(clean);
    } catch(parseErr) {
      console.warn('scanScorecard: could not parse AI response as JSON:', text);
      throw new Error('AI response was not valid JSON -- try a clearer photo');
    }

    _scannedScores = parsed;

    // Calculate net and stableford using entered handicap
    const enteredHcp = parseFloat(document.getElementById('scan-player-hcp').value);
    const hcpIndex = !isNaN(enteredHcp) ? enteredHcp : (player.handicap || 0);
    const { rating, slope } = getTeeRatingSlope(activeCourse, player.gender || 'male');
    const hcp = Math.round(hcpIndex * (slope / 113) + (rating - activeCourse.par));
    let gross = 0, net = 0, pts = 0;
    const holePoints = {};
    holes.forEach((hole, i) => {
      const sc = parsed.scores[i];
      if (sc == null) return;
      const strokes = hcp != null ? strokesReceivedOnHole(hole.si, hcp) : 0;
      const holePts = hcp != null ? calcStablefordPoints(sc, hole.par, hole.si, hcp) : 0;
      gross += sc;
      net += (sc - strokes);
      pts += holePts;
      holePoints[i + 1] = holePts;
    });
    _scannedScores.gross = gross;
    _scannedScores.net = net;
    _scannedScores.pts = pts;
    _scannedScores.holePoints = holePoints;
    _scannedScores.hcp = hcp;

    const missing = parsed.scores.filter(s => s == null).length;
    resultDiv.innerHTML = `
      <div style="color:var(--yellow);font-weight:700;margin-bottom:8px;">📋 Scores Read</div>
      <div style="color:var(--white);margin-bottom:4px;">Player: <strong>${parsed.player_name || 'Unknown'}</strong></div>
      <div style="color:var(--white);margin-bottom:4px;">Gross: <strong>${gross}</strong> &nbsp;·&nbsp; Net: <strong>${net}</strong> &nbsp;·&nbsp; Points: <strong>${pts}</strong></div>
      <div style="color:var(--white);margin-bottom:4px;">Course HCP: <strong>${hcp ?? '--'}</strong></div>
      ${missing > 0 ? `<div style="color:#f87171;margin-top:4px;">⚠️ ${missing} hole(s) unreadable — tap "✏️ Enter / correct scores manually" below to fix</div>` : '<div style="color:#4ade80;">✓ All holes read successfully</div>'}
      <div style="font-size:14px;color:var(--grey);margin-top:8px;">${parsed.scores.map((s,i) => `H${i+1}:${s??'?'}`).join(' ')}</div>
      <div style="font-size:14px;color:var(--grey);margin-top:6px;">Scores look wrong? Tap "✏️ Enter / correct scores manually" below to fix any hole.</div>`;
    resultDiv.style.display = 'block';
    document.getElementById('scan-submit-btn').style.display = 'block';
    showScanSignatures();

    // Pre-fill player name
    if (parsed.player_name && !document.getElementById('scan-player-name').value) {
      document.getElementById('scan-player-name').value = parsed.player_name;
    }

  } catch(e) {
    resultDiv.innerHTML = `<div style="color:#ef4444;">❌ Could not read card: ${e.message}<br><small>Try a clearer photo with good lighting, or enter the scores manually below.</small></div>`;
    resultDiv.style.display = 'block';
    // Scan failed outright -- open the manual grid straight away so the organiser
    // isn't stuck, instead of making them find the toggle button themselves.
    buildManualEntryGrid(null);
    document.getElementById('scan-manual-grid-wrap').style.display = 'block';
    document.getElementById('scan-manual-grid-wrap').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  btn.textContent = '🔍 Read Scorecard';
  btn.disabled = false;
}

// --------------------------------------------------
//  MANUAL SCORE ENTRY (fallback if scan misreads card)
// --------------------------------------------------
function buildManualEntryGrid(prefillScores) {
  const grid = document.getElementById('scan-manual-grid');
  grid.innerHTML = activeCourse.holes.map((h, i) => {
    const val = (prefillScores && prefillScores[i] != null) ? prefillScores[i] : '';
    return `<div style="text-align:center;">
      <div style="font-size:14px;color:var(--grey);margin-bottom:2px;">H${h.h}<br>Par${h.par}</div>
      <input type="number" inputmode="numeric" min="1" max="15" class="scan-manual-input" data-hole="${i}"
        value="${val}" oninput="onScanManualInput(this)"
        style="width:100%;background:var(--card);border:1.5px solid var(--green-light);border-radius:6px;color:var(--white);padding:6px 2px;font-size:16px;text-align:center;">
    </div>`;
  }).join('');
}

// Auto-advance the cursor to the next hole as soon as the entry is unambiguous:
// a two-digit score (10-15) or a single digit >= 2 (2-9 can't grow into a valid
// double-digit score). A lone "1" waits, since it could still become 10-15.
function onScanManualInput(inp) {
  let v = (inp.value || '').replace(/[^0-9]/g, '');
  if (v.length > 2) v = v.slice(0, 2);
  if (v !== inp.value) inp.value = v;
  const n = parseInt(v, 10);
  const advance = v.length === 2 || (v.length === 1 && n >= 2);
  if (!advance) return;
  const inputs = Array.from(document.querySelectorAll('.scan-manual-input'));
  const idx = inputs.indexOf(inp);
  if (idx > -1 && idx < inputs.length - 1) inputs[idx + 1].focus();
}

// Clear every manually-entered hole score and return the cursor to the first hole.
function clearManualScores() {
  document.querySelectorAll('.scan-manual-input').forEach(inp => { inp.value = ''; });
  const first = document.querySelector('.scan-manual-input');
  if (first) first.focus();
  toast('Scores cleared');
}

function toggleManualEntry() {
  if (!activeCourse) { toast('Select a course and tee first'); return; }
  const wrap = document.getElementById('scan-manual-grid-wrap');
  const showing = wrap.style.display === 'block';
  if (showing) {
    wrap.style.display = 'none';
    return;
  }
  // Pre-fill from whatever the scan already read (if anything), so the organiser
  // only has to fix the holes the AI got wrong rather than retype the whole card.
  const prefill = (_scannedScores && _scannedScores.scores) ? _scannedScores.scores : null;
  buildManualEntryGrid(prefill);
  wrap.style.display = 'block';
  wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function applyManualScores() {
  if (!activeCourse) { toast('Select a course and tee first'); return; }
  const holes = activeCourse.holes;
  const scoresArr = new Array(holes.length).fill(null);
  document.querySelectorAll('.scan-manual-input').forEach(inp => {
    const idx = parseInt(inp.dataset.hole, 10);
    const v = parseInt(inp.value, 10);
    scoresArr[idx] = (!isNaN(v) && v > 0) ? v : null;
  });

  const filled = scoresArr.filter(s => s != null).length;
  if (filled === 0) { toast('Enter at least one hole score'); return; }

  const enteredHcp = parseFloat(document.getElementById('scan-player-hcp').value);
  const hcpIndex = !isNaN(enteredHcp) ? enteredHcp : (player.handicap || 0);
  const { rating, slope } = getTeeRatingSlope(activeCourse, player.gender || 'male');
  const hcp = Math.round(hcpIndex * (slope / 113) + (rating - activeCourse.par));

  let gross = 0, net = 0, pts = 0;
  const holePoints = {};
  holes.forEach((hole, i) => {
    const sc = scoresArr[i];
    if (sc == null) return;
    const strokes = hcp != null ? strokesReceivedOnHole(hole.si, hcp) : 0;
    const holePts = hcp != null ? calcStablefordPoints(sc, hole.par, hole.si, hcp) : 0;
    gross += sc;
    net += (sc - strokes);
    pts += holePts;
    holePoints[i + 1] = holePts;
  });

  _scannedScores = {
    player_name: (_scannedScores && _scannedScores.player_name) || '',
    scores: scoresArr,
    gross, net, pts, holePoints, hcp
  };

  const missing = holes.length - filled;
  const resultDiv = document.getElementById('scan-result');
  resultDiv.innerHTML = `
    <div style="color:var(--yellow);font-weight:700;margin-bottom:8px;">✏️ Manual Scores</div>
    <div style="color:var(--white);margin-bottom:4px;">Gross: <strong>${gross}</strong> &nbsp;·&nbsp; Net: <strong>${net}</strong> &nbsp;·&nbsp; Points: <strong>${pts}</strong></div>
    <div style="color:var(--white);margin-bottom:4px;">Course HCP: <strong>${hcp ?? '--'}</strong></div>
    ${missing > 0 ? `<div style="color:#f87171;margin-top:4px;">⚠️ ${missing} hole(s) left blank</div>` : '<div style="color:#4ade80;">✓ All ' + holes.length + ' holes entered</div>'}
    <div style="font-size:14px;color:var(--grey);margin-top:8px;">${scoresArr.map((s,i) => `H${i+1}:${s??'?'}`).join(' ')}</div>`;
  resultDiv.style.display = 'block';
  document.getElementById('scan-submit-btn').style.display = 'block';
  showScanSignatures();
  toast('Manual scores applied');
}

// --------------------------------------------------
//  SCAN / MANUAL CARD SIGNATURES
// --------------------------------------------------
// Reveal the player + marker signature pads once there are scores ready to send.
// Idempotent so re-applying scores doesn't wipe a signature already drawn.
function showScanSignatures() {
  const wrap = document.getElementById('scan-signatures');
  if (!wrap) return;
  if (wrap.style.display === 'block') return;
  wrap.style.display = 'block';
  _sigData['scanplayer'] = null;
  _sigData['scanmarker'] = null;
  setTimeout(() => { initSigCanvas('scanplayer'); initSigCanvas('scanmarker'); }, 60);
}

function hideScanSignatures() {
  const wrap = document.getElementById('scan-signatures');
  if (wrap) wrap.style.display = 'none';
  _sigData['scanplayer'] = null;
  _sigData['scanmarker'] = null;
}

// Require the player's certifying signature, then submit the card to the leaderboard.
function signAndSendScannedScorecard() {
  if (!_scannedScores) { toast('Enter or scan the scores first'); return; }
  if (!_sigData || !_sigData['scanplayer']) { toast('Please sign as player to certify the card'); return; }
  openScanEmailModal();
}

// Ask where to email the certified paper/manual card before it goes anywhere.
// Pre-fills the competition from the scan tab (or the last-used name) and
// defaults the address to the last-used one, or the standard scorecard inbox.
function openScanEmailModal() {
  const emailInput = document.getElementById('scan-scorecard-email-input');
  const compInput = document.getElementById('scan-scorecard-competition-input');
  const scanComp = document.getElementById('scan-competition')?.value.trim();
  if (emailInput) emailInput.value = localStorage.getItem('ec_scorecard_email') || DEFAULT_SCORECARD_EMAIL;
  if (compInput) compInput.value = scanComp || localStorage.getItem('ec_competition_name') || 'IGC';
  modalOpen('email-scan-scorecard-modal');
}

function closeScanEmailModal() {
  modalClose('email-scan-scorecard-modal');
}

// Email the certified scanned/manual card to the chosen address (with player +
// marker signatures) and then submit it to the leaderboard.
async function sendScanScorecardEmail() {
  if (!_scannedScores) { toast('Enter or scan the scores first'); return; }
  if (!activeCourse) { toast('Select a course first'); return; }

  const emailTo = document.getElementById('scan-scorecard-email-input')?.value.trim();
  const competitionName = document.getElementById('scan-scorecard-competition-input')?.value.trim() || 'IGC';
  if (!emailTo) { toast('Enter an email address'); return; }

  const serviceId = 'service_j4bj8e9';
  const templateId = 'template_t8baoxo';
  const publicKey = 'RdORchlPOVzUNTWxF';

  const playerName = document.getElementById('scan-player-name')?.value.trim()
    || _scannedScores.player_name || 'Player';

  // Keep the competition in sync so the leaderboard submit uses the same name.
  const scanCompInput = document.getElementById('scan-competition');
  if (scanCompInput) scanCompInput.value = competitionName;
  localStorage.setItem('ec_competition_name', competitionName);
  localStorage.setItem('ec_scorecard_email', emailTo);

  try {
    toast('Uploading signatures...');
    const [playerSigUrl, markerSigUrl] = await Promise.all([
      uploadSigAsPng('scanplayer'),
      uploadSigAsPng('scanmarker')
    ]);

    toast('Sending scorecard...');
    if (!window.emailjs) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
        s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      window.emailjs.init({ publicKey });
    }

    let scorecardHtml = buildScorecardHtml(
      playerName,
      'scan',
      _scannedScores.hcp,
      activeCourse.holes,
      activeCourse.par,
      activeCourse.tee,
      _scannedScores.scores
    );

    const sigDate = new Date().toLocaleString('en-GB');
    const emptySigBox = '<div style="width:260px;height:80px;border:1px solid #ccc;background:#fff;display:inline-block;"></div>';
    const sigImgTag = (url) => (!url || url.length < 10)
      ? emptySigBox
      : `<img src="${url}" width="260" height="80" style="border:1px solid #ccc;display:block;background:#fff;">`;

    scorecardHtml += `
      <table width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid #1a5c2a;margin-top:24px;font-family:Arial,sans-serif;">
        <tr>
          <td width="50%" style="padding:12px 8px 8px;vertical-align:top;">
            <div style="font-size:14px;color:#333;font-weight:bold;margin-bottom:2px;">PLAYER: ${playerName}</div>
            <div style="font-size:14px;color:#666;font-style:italic;margin-bottom:6px;">I certify this is my correct score</div>
            ${sigImgTag(playerSigUrl)}
            <div style="font-size:14px;color:#999;margin-top:4px;">${sigDate}</div>
          </td>
          <td width="50%" style="padding:12px 8px 8px;vertical-align:top;">
            <div style="font-size:14px;color:#333;font-weight:bold;margin-bottom:2px;">MARKER</div>
            <div style="font-size:14px;color:#666;font-style:italic;margin-bottom:6px;">I certify I have checked this score</div>
            ${sigImgTag(markerSigUrl)}
            <div style="font-size:14px;color:#999;margin-top:4px;">${sigDate}</div>
          </td>
        </tr>
        <tr>
          <td colspan="2" style="padding:6px 8px;">
            <div style="font-size:14px;color:#999;font-style:italic;">If signature images are not visible, please enable images in your email client (Outlook: click "Click here to download pictures").</div>
          </td>
        </tr>
      </table>`;

    await window.emailjs.send(serviceId, templateId, {
      to_email: emailTo,
      competition: competitionName,
      group_name: playerName,
      course: activeCourse.name,
      tees: teeFullLabel(activeCourse.tee),
      date: currentRoundDate,
      round_code: 'N/A',
      scorecard_html: scorecardHtml,
      player_sig_url: playerSigUrl || '',
      marker_sig_url: markerSigUrl || ''
    });

    closeScanEmailModal();
    toast('Scorecard emailed -- submitting to leaderboard...');
    await submitScannedScorecard();
  } catch(e) {
    console.error('sendScanScorecardEmail error:', e);
    toast('❌ Failed at: ' + (e.text || e.message || JSON.stringify(e)));
  }
}

async function submitScannedScorecard() {
  if (!_scannedScores) { toast('Scan the card first'); return; }
  if (!activeCourse) { toast('Select a course first'); return; }

  const playerName = document.getElementById('scan-player-name').value.trim() || _scannedScores.player_name || 'Unknown';
  const compName = document.getElementById('scan-competition').value.trim() || localStorage.getItem('ec_competition_name') || 'IGC';

  toast('Submitting to leaderboard...');

  const ok = await saveCompetitionResult({
    competition_name: compName,
    round_date: currentRoundDate,
    player_name: playerName,
    course: activeCourse.name,
    tee: activeCourse.tee,
    course_hcp: _scannedScores.hcp,
    course_par: activeCourse.par || 72,
    gross_score: _scannedScores.gross || null,
    net_score: (_scannedScores.hcp !== null && _scannedScores.hcp !== undefined) ? _scannedScores.net : null,
    stableford_points: (_scannedScores.hcp !== null && _scannedScores.hcp !== undefined) ? _scannedScores.pts : null,
    hole_points: _scannedScores.holePoints,
    round_code: null
  });

  if (ok) {
    toast('✅ ' + playerName + ' submitted to ' + compName + ' leaderboard!');
    document.getElementById('scan-submit-btn').style.display = 'none';
    hideScanSignatures();
    getCoursesWithResultsToday().then(r => renderCourseList(r));
    localStorage.setItem('ec_competition_name', compName);
  } else {
    toast('❌ Submission failed — check connection');
  }
}

// --------------------------------------------------
//  TAB SWITCHING
// --------------------------------------------------
function switchTab(tab) {
  ['hole','caddie','scan'].forEach(t => {
    document.getElementById('tab-' + t)?.classList.toggle('active', t === tab);
    document.getElementById('tabbar-' + t)?.classList.toggle('active', t === tab);
  });
  if (tab === 'caddie') {
    updateCaddieApiSection();
    updateCaddieAdviceLock();
    const msgs = document.getElementById('chat-messages');
    msgs.scrollTop = msgs.scrollHeight;
  }
  if (tab === 'scan') {
    // Update course info banner
    const nameEl = document.getElementById('scan-course-name');
    const teeEl = document.getElementById('scan-course-tee');
    const compEl = document.getElementById('scan-competition');
    if (activeCourse) {
      nameEl.textContent = activeCourse.name;
      teeEl.textContent = (activeCourse.teeTitle || activeCourse.tee) + ' tee · Par ' + activeCourse.par + ' · ' + activeCourse.totalMetres + 'm';
    } else {
      nameEl.textContent = 'No course selected';
      teeEl.textContent = 'Go back to home and select a course + tee first';
    }
    if (compEl && !compEl.value) compEl.value = localStorage.getItem('ec_competition_name') || 'IGC';
    populateScanPlayerSelect();
    // Make sure the member list is available, then refresh the picker with it.
    loadPlayerDirectory().then(() => populateScanPlayerSelect());
  }
}

// --------------------------------------------------
//  TOAST
// --------------------------------------------------
let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

// --------------------------------------------------
//  APP UPDATES
//
//  The app is installable and served by a service worker, which used to mean a
//  cached copy could outlive a deploy indefinitely -- players had to clear the
//  browser cache to see new features.
//
//  Now /api/version reports the live Netlify deploy id, the worker is
//  registered with that id in its script URL, and we check for a change on the
//  moments that matter: launch, tab focus, reconnect, and a background timer.
//  When a new version has finished downloading the player gets a banner and
//  taps to apply it -- never a reload sprung on them mid-round.
// --------------------------------------------------
const APP_VERSION_KEY = 'ec_app_version';
const UPDATE_POLL_INTERVAL_MS = 15 * 60 * 1000;
const UPDATE_POLL_MIN_GAP_MS = 60 * 1000;
const VERSION_FETCH_TIMEOUT_MS = 8000;

let swRegistration = null;
let knownDeployVersion = '';
let lastUpdateCheckAt = 0;
let updateBannerShown = false;
let updateDismissedVersion = '';
let updateReloadPending = false;
let updatePollingStarted = false;

function storedAppVersion() {
  try { return localStorage.getItem(APP_VERSION_KEY) || ''; } catch (e) { return ''; }
}

function rememberAppVersion(version) {
  try { localStorage.setItem(APP_VERSION_KEY, version); } catch (e) {}
}

// Returns the deploy id currently live on the server, or null when we simply
// couldn't ask (offline, or the endpoint is briefly unavailable).
async function fetchDeployedVersion() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), VERSION_FETCH_TIMEOUT_MS);
  try {
    const res = await fetch('/api/version', { cache: 'no-store', signal: controller.signal });
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data.version === 'string' ? data.version : null;
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function initServiceWorkerUpdates() {
  // Draw the stored build first so the label is filled in immediately, then
  // correct it once the server answers -- the fetch can take seconds, or never
  // answer at all when the phone is offline.
  knownDeployVersion = storedAppVersion();
  renderAppVersionLabel();
  const deployed = await fetchDeployedVersion();
  if (deployed) {
    knownDeployVersion = deployed;
    // Stored as soon as it's known, so the label survives a launch with no
    // signal even if the worker registration below never gets that far.
    rememberAppVersion(deployed);
    renderAppVersionLabel();
  }

  if (!('serviceWorker' in navigator)) {
    // Nothing of ours is caching the code, but the browser's own HTTP cache
    // still can -- keep polling so we can offer a cache-busting reload.
    startUpdatePolling();
    return;
  }

  try {
    swRegistration = await navigator.serviceWorker.register(serviceWorkerUrl(knownDeployVersion));
  } catch (e) {
    startUpdatePolling();
    return;
  }

  if (knownDeployVersion) rememberAppVersion(knownDeployVersion);
  attachRegistrationListeners(swRegistration);

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!updateReloadPending) return;
    updateReloadPending = false;
    window.location.reload();
  });

  // A worker that is mid-install, or that finished installing during an earlier
  // visit and is still waiting. Both are checked explicitly because `register()`
  // can resolve after `updatefound` has already fired.
  watchWorkerInstall(swRegistration.installing);
  if (swRegistration.waiting && navigator.serviceWorker.controller) showUpdateBanner();

  // The version fetch above already served as this launch's check.
  lastUpdateCheckAt = Date.now();
  startUpdatePolling();
}

function serviceWorkerUrl(version) {
  return version ? 'service-worker.js?v=' + encodeURIComponent(version) : 'service-worker.js';
}

// Announce a worker once it has finished downloading -- but only if something is
// already controlling the page, since a first-ever install is not an update.
function watchWorkerInstall(worker) {
  if (!worker) return;
  if (worker.state === 'installed' && navigator.serviceWorker.controller) {
    showUpdateBanner();
    return;
  }
  worker.addEventListener('statechange', () => {
    if (worker.state === 'installed' && navigator.serviceWorker.controller) {
      showUpdateBanner();
    }
  });
}

function attachRegistrationListeners(reg) {
  if (!reg || reg.__updateListenersAttached) return;
  reg.__updateListenersAttached = true;
  reg.addEventListener('updatefound', () => watchWorkerInstall(reg.installing));
}

function startUpdatePolling() {
  if (updatePollingStarted) return;
  updatePollingStarted = true;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForAppUpdate();
  });
  window.addEventListener('online', () => checkForAppUpdate());
  setInterval(() => {
    if (document.visibilityState === 'visible') checkForAppUpdate();
  }, UPDATE_POLL_INTERVAL_MS);
}

// The active check. Throttled for automatic triggers so focus-switching a phone
// in and out of a pocket doesn't hammer the endpoint; `manual: true` (the
// "Check for updates" button) always runs and always reports back.
async function checkForAppUpdate({ manual = false } = {}) {
  if (updateReloadPending) return false;

  const now = Date.now();
  if (!manual && now - lastUpdateCheckAt < UPDATE_POLL_MIN_GAP_MS) return false;
  lastUpdateCheckAt = now;

  if (navigator.onLine === false) {
    if (manual) toast('No connection — try again once you are back online.');
    return false;
  }

  const deployed = await fetchDeployedVersion();
  if (!deployed) {
    if (manual) toast('Could not reach the server — try again shortly.');
    return false;
  }

  const changed = deployed !== knownDeployVersion;
  if (changed) {
    knownDeployVersion = deployed;
    rememberAppVersion(deployed);
    renderAppVersionLabel();
  }

  if (!swRegistration) {
    if (changed) {
      if (manual) { applyAppUpdate(); return true; }
      showUpdateBanner();
      return true;
    }
    if (manual) toast('You are on the latest version.');
    return false;
  }

  if (changed) {
    // A new deploy id means a new worker script URL, which is what prompts the
    // browser to install the new version. Same scope, so this resolves to the
    // same registration object and its listeners stay attached.
    try {
      swRegistration = await navigator.serviceWorker.register(serviceWorkerUrl(deployed));
      attachRegistrationListeners(swRegistration);
      watchWorkerInstall(swRegistration.installing);
    } catch (e) {}
  } else {
    // Same deploy, but ask anyway -- this is the check the browser would
    // otherwise only make on its own schedule.
    try { await swRegistration.update(); } catch (e) {}
  }

  if (swRegistration.waiting && navigator.serviceWorker.controller) {
    showUpdateBanner();
    return true;
  }
  if (manual) {
    toast(changed ? 'Downloading the new version…' : 'You are on the latest version.');
  }
  return changed;
}

function showUpdateBanner() {
  if (updateBannerShown || updateReloadPending) return;
  // Respect a dismissal until there is a genuinely newer version to offer.
  if (updateDismissedVersion && updateDismissedVersion === knownDeployVersion) return;
  updateBannerShown = true;

  const banner = document.createElement('div');
  banner.id = 'app-update-banner';
  banner.style.cssText = `
    position:fixed; top:0; left:0; right:0; z-index:600;
    background:linear-gradient(135deg,#166534,#15803d);
    color:#fff; padding:calc(14px + var(--safe-top)) 16px 12px;
    box-shadow:0 4px 16px rgba(0,0,0,.5);
    animation: slideDown .3s ease;
  `;
  banner.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
      <div style="flex:1;">
        <div style="font-size:16px;font-weight:800;color:#FACC15;margin-bottom:2px;">
          ⬆️ Update Ready
        </div>
        <div style="font-size:15px;color:#bbf7d0;line-height:1.4;">
          A new version of Ready Golf is ready. Your scores are saved.
        </div>
      </div>
      <button onclick="applyAppUpdate()" style="background:#FACC15;border:none;color:#000;border-radius:10px;padding:10px 14px;font-size:15px;font-weight:800;cursor:pointer;flex-shrink:0;">Update</button>
      <button onclick="dismissAppUpdate()" aria-label="Dismiss update" style="background:rgba(255,255,255,.2);border:none;color:#fff;border-radius:50%;width:28px;height:28px;font-size:16px;cursor:pointer;flex-shrink:0;">✕</button>
    </div>
  `;
  document.body.appendChild(banner);
}

function dismissAppUpdate() {
  updateDismissedVersion = knownDeployVersion;
  hideUpdateBanner();
  toast('You can update later from the home screen.');
}

function hideUpdateBanner() {
  document.getElementById('app-update-banner')?.remove();
  updateBannerShown = false;
}

async function applyAppUpdate() {
  if (updateReloadPending) return;
  updateReloadPending = true;
  hideUpdateBanner();
  toast('Updating…');

  const waiting = swRegistration && swRegistration.waiting;
  if (waiting) {
    // `controllerchange` drives the reload; the timer is the safety net for
    // browsers that don't fire it.
    setTimeout(() => {
      if (!updateReloadPending) return;
      updateReloadPending = false;
      window.location.reload();
    }, 3000);
    waiting.postMessage({ type: 'SKIP_WAITING' });
    return;
  }

  await purgeCachesAndReload();
}

// The programmatic equivalent of "clear your browser cache" -- used when there
// is no waiting worker to hand over to, so the player never has to do it by
// hand. The worker refills the cache on the next load.
async function purgeCachesAndReload() {
  try {
    if (window.caches) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
  } catch (e) {}
  updateReloadPending = false;
  window.location.reload();
}

function renderAppVersionLabel() {
  const el = document.getElementById('app-version-label');
  if (!el) return;
  // Never blank. The version check needs the network, so on a course with no
  // signal -- or when the service worker failed to register -- it falls back to
  // the last build this phone saw, and only then to a placeholder. Without that
  // fallback the home page simply showed nothing, which read as a missing label.
  const version = knownDeployVersion || storedAppVersion();
  el.textContent = version ? 'Build ' + version.slice(-6) : 'Build …';
}

// --------------------------------------------------
//  BOOT
// --------------------------------------------------
init();
