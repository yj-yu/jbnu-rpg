/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "jbnu",
 "short": [
  "전북대",
  "JBNU"
 ],
 "full": [
  "전북대학교",
  "Jeonbuk National University"
 ],
 "campus": [
  "전주캠퍼스",
  "Jeonju campus"
 ],
 "start": [
  -321,
  554
 ],
 "yaw": 2.768,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "덕진동 산책러",
   "Deokjin-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "건지광장 단골",
   "Geonji Plaza Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "표범의 친구",
   "Friend of the Leopard"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "건지산 숲길 탐험가",
   "Geonjisan Trail Explorer"
  ],
  [
   30,
   "전북대 전설",
   "JBNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "rx": "^중앙도서관$",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "eng",
   "t": [
    "공과대학 호관 다섯 곳",
    "Five engineering halls"
   ],
   "rx": "^공과대학 [0-9]호관$",
   "goal": 5,
   "xp": 120
  },
  {
   "id": "hum",
   "t": [
    "인문대학, 사회과학대학, 상과대학 들러 보기",
    "Humanities, Social Science and Business colleges"
   ],
   "rx": "^인문대학 1호관$|^사회과학대학$|^상과대학 1호관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "art",
   "t": [
    "예술대학과 박물관 둘러보기",
    "Tour the Arts college and museums"
   ],
   "rx": "^예술대학 본관$|전북대학교박물관|자연사 박물관",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 3곳",
    "3 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "libs",
   "t": [
    "도서관 3곳 모두 들르기",
    "Stop by all 3 libraries"
   ],
   "kind": "library",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 3곳",
    "3 admin buildings"
   ],
   "kind": "admin",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 3곳",
    "3 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "qsci",
   "t": [
    "자연과학 건물 5곳",
    "5 natural science buildings"
   ],
   "rx": "자연과학|과학관|생명|화학|물리",
   "goal": 5,
   "xp": 125
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#004ea2");
document.documentElement.style.setProperty("--c2", "#2f80d0");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#004ea2",
  "accent": "#f2b134"
 },
 "mascot": {
  "kind": "leopard",
  "name": [
   "표범",
   "Leopard"
  ],
  "about": [
   "전북대 상징동물은 영리하고 용감한 표범이에요. 본부 앞에는 1982년부터 표범상이 서 있어요.",
   "JBNU's symbol animal is the clever, brave leopard, and a leopard statue has stood by the main building since 1982."
  ],
  "source": "https://www.jbnu.ac.kr/web/intro/university/sub04.do",
  "emoji": "🐆"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-315.1, 579.4], "name": ["전북대학교 정문", "JBNU Main Gate"], "plate": ["全北大學校", "JEONBUK NATIONAL UNIVERSITY"], "about": ["한옥으로 지은 정문이에요. 회색 돌로 쌓은 기둥 위에 나무 기둥과 보를 올리고 기와지붕을 얹었으며, 양쪽에는 살창문이 달린 문간채가 붙어 있어요.", "A gate built as a hanok. Wooden posts and beams rise from grey stone piers under a tiled roof, with side wings fitted with latticed doors."], "h": 6, "w": 24, "rot": 16.7, "parts": [{"t": "box", "s": [1.3, 4.2, 1.3], "p": [-12.5, 2.1, -3], "c": "#9aa0a6"}, {"t": "box", "s": [1.5, 0.3, 1.5], "p": [-12.5, 4.35, -3], "c": "#dcdcd6"}, {"t": "cyl", "s": [0.32, 0.34, 2.6, 10], "p": [-12.5, 5.8, -3], "c": "#a9784a"}, {"t": "box", "s": [1.3, 4.2, 1.3], "p": [-12.5, 2.1, 3], "c": "#9aa0a6"}, {"t": "box", "s": [1.5, 0.3, 1.5], "p": [-12.5, 4.35, 3], "c": "#dcdcd6"}, {"t": "cyl", "s": [0.32, 0.34, 2.6, 10], "p": [-12.5, 5.8, 3], "c": "#a9784a"}, {"t": "box", "s": [1.3, 4.2, 1.3], "p": [12.5, 2.1, -3], "c": "#9aa0a6"}, {"t": "box", "s": [1.5, 0.3, 1.5], "p": [12.5, 4.35, -3], "c": "#dcdcd6"}, {"t": "cyl", "s": [0.32, 0.34, 2.6, 10], "p": [12.5, 5.8, -3], "c": "#a9784a"}, {"t": "box", "s": [1.3, 4.2, 1.3], "p": [12.5, 2.1, 3], "c": "#9aa0a6"}, {"t": "box", "s": [1.5, 0.3, 1.5], "p": [12.5, 4.35, 3], "c": "#dcdcd6"}, {"t": "cyl", "s": [0.32, 0.34, 2.6, 10], "p": [12.5, 5.8, 3], "c": "#a9784a"}, {"t": "box", "s": [26, 0.5, 0.45], "p": [0, 7.0, 3], "c": "#2f6b57"}, {"t": "box", "s": [26, 0.5, 0.45], "p": [0, 7.0, -3], "c": "#2f6b57"}, {"t": "box", "s": [26.5, 0.4, 7], "p": [0, 7.45, 0], "c": "#a9784a"}, {"t": "roof", "p": [0, 9.6, 0], "k": [29, 4.4, 11], "c": "#474b50"}, {"t": "box", "s": [20, 0.5, 0.5], "p": [0, 11.75, 0], "c": "#2e3135"}, {"t": "box", "s": [0.6, 0.6, 0.7], "p": [10.2, 11.85, 0], "c": "#2e3135", "r": [0, 0, 28], "m": 1}, {"t": "box", "s": [18, 0.9, 24], "p": [21.5, 0.45, 0], "c": "#bdb6a6", "m": 1}, {"t": "box", "s": [17, 3.6, 22.5], "p": [21.5, 2.7, 0], "c": "#e8e1cf", "m": 1}, {"t": "cyl", "s": [0.22, 0.24, 3.6, 8], "p": [13.5, 2.7, 11.3], "c": "#a9784a", "m": 1, "rep": [6, 3.2, 0, 0]}, {"t": "box", "s": [2.2, 2.4, 0.12], "p": [15.1, 2.5, 11.32], "c": "#6e4a2c", "m": 1, "rep": [5, 3.2, 0, 0]}, {"t": "box", "s": [17.4, 0.45, 23], "p": [21.5, 4.7, 0], "c": "#a9784a", "m": 1}, {"t": "roof", "p": [21.5, 7.0, 0], "k": [21, 4.2, 27], "c": "#474b50", "m": 1}, {"t": "plate", "s": [4.5, 1.0], "p": [0, 6.1, 3.25], "bg": "#1d2a2a", "fg": "#e9c46a"}]},
 {"id": "clock", "kind": "clocktower", "at": [-611.4, 132.8], "name": ["전북대학교 시계탑", "JBNU Clock Tower"], "about": ["옛 정문 쪽 길가의 시계탑.", "The clock tower along the road by the old main gate."], "h": 9, "r": 1},
 {"id": "memorial", "kind": "stele", "at": [-552.7, 127.9], "name": ["이세종 열사 추모비", "Lee Se-jong Memorial"], "about": ["5·18 때 숨진 전북대 학생 이세종을 기리는 추모비예요.", "A memorial to Lee Se-jong, a JBNU student who died during the May 18 Uprising."], "plate": ["이세종 열사 추모비", "LEE SE-JONG MEMORIAL"]},
 {"id": "geonji-fountain", "kind": "fountain", "at": [-535, 10], "r": 6, "name": ["건지광장 분수대", "Geonji Plaza Fountain"], "about": ["전북대학교 캠퍼스 중심인 건지광장의 분수대예요. 문회루와 학생타운 사이에서 학생들이 쉬어 가는 만남의 광장이에요.", "The central fountain at Geonji Plaza, a gathering spot between Munhoeru Pavilion and Student Town."]},
 {"id": "leopard-statue", "kind": "animal", "at": [-372.1, 313.3], "size": 2.6, "ph": 1.8, "bronze": "#6d5a3c", "name": ["표범상", "Leopard Statue"], "about": ["1982년부터 대학본부 앞을 지켜 온 전북대 상징동물 표범 동상이에요.", "The bronze leopard statue of JBNU's mascot standing before the University Headquarters since 1982."], "plate": ["표범상", "JBNU LEOPARD"]}
];

/* shuttle-route: 교내 셔틀 노선(실제 교내 순환버스가 없어 게임에서 고른 정류장). shuttle 고리는 campus.json 차길 마디를 이은 것(school-routes.js가 CampusTraffic[loop]로 읽는다) */
window.CampusTraffic = Object.assign(window.CampusTraffic || {}, { shuttle: [[-302.7,599.2],[-341.8,468.2],[-246.7,475.9],[-240.8,433.6],[-230,347.7],[-218.7,349],[-135.3,358.9],[-139.2,411.6],[-110.7,414.4],[-79.4,417.6],[-110.7,414.4],[-140.6,430.3],[-139.2,411.6],[-135.3,358.9],[-83.9,364.4],[-62.4,314.1],[-44.2,268],[-29.5,231],[-6.9,167.5],[5.1,120.7],[29.6,-17.2],[26.1,-26.9],[10.4,-61.9],[-16.5,-136.4],[-34.4,-170.7],[-40.1,-175.2],[-110.9,-206],[-180.9,-217.7],[-177.1,-263.8],[-180.9,-217.7],[-297,-229.3],[-348,-238.6],[-394.6,-234.8],[-443.7,-113.8],[-395,-117.5],[-341.4,-118.7],[-306.1,-120.1],[-232.8,-123.9],[-227,-125],[-125,-130.8],[-103.8,-132.1],[-111.6,-45.1],[-110.7,-16.7],[-109.2,22.9],[-157.3,25.1],[-211.4,34.4],[-236.6,44.6],[-239.7,49.1],[-281.5,114.1],[-290.2,115.8],[-392.2,100.6],[-412.5,97.6],[-430.9,97.9],[-422.9,152.2],[-457.6,150.9],[-472.1,150.2],[-493.6,148.6],[-516.7,147.2],[-559.3,143.7],[-601.1,140.5],[-560.4,72.6],[-614.4,29.8],[-614.7,26],[-616.5,9.4],[-652.1,14.7],[-713.2,27.3],[-752.8,-100.5],[-757.2,-117.1],[-685.6,-198.3],[-711.7,-306],[-618.1,-325.5],[-630,-361.7],[-766.5,-377.6],[-766.2,-417],[-766.1,-441.5],[-747.1,-442.7],[-720.7,-444.7],[-721.9,-454.8],[-720.7,-444.7],[-747.1,-442.7],[-766.1,-441.5],[-766.2,-417],[-766.5,-377.6],[-630,-361.7],[-618.1,-325.5],[-590.6,-261.2],[-576.7,-229.1],[-552.1,-171.7],[-685.6,-198.3],[-757.2,-117.1],[-752.8,-100.5],[-865.6,-67.5],[-841.1,5.4],[-823.8,55.6],[-815,85.9],[-754.9,70.5],[-743.6,129.3],[-736.8,163.7],[-785.1,176.5],[-736.8,163.7],[-743.6,129.3],[-704.9,125.5],[-692.1,124.9],[-653.1,123],[-640.2,128.8],[-601.1,140.5],[-559.3,143.7],[-516.7,147.2],[-493.6,148.6],[-472.1,150.2],[-457.6,150.9],[-422.9,152.2],[-409.7,220.4],[-368,224.5],[-361,242],[-335.1,245.7],[-361,242],[-368,224.5],[-409.7,220.4],[-388,327.3],[-380.2,362.4],[-365.6,424.4],[-350.8,470.5],[-303.6,621.5],[-282.5,682.3],[-284.9,651.4],[-302.7,599.2]] });
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "shuttle", stops: [
  ["gate", "신정문", "New Main Gate", null, [-321, 554], 3.5],
  ["humsoc", "인문사회관", "Humanities and Social Sciences Building", "인문사회관", null, 3.5],
  ["agri", "농업생명과학대학", "College of Agriculture and Life Sciences", "농업생명과학대학 본관", null, 3.5],
  ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
  ["dorm", "생활관", "Residence Halls", "생활관 관리동", null, 3.5],
  ["museum", "박물관", "University Museum", "전북대학교박물관", null, 3.5],
  ["hq", "대학본부", "University Headquarters", "대학본부", null, 3.5]
] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["전주식 비빔밥", "Jeonju-style bibimbap", "🥗", 1.15, 170], ["콩나물국밥", "Bean sprout rice soup", "🍲", 1.13, 180]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 지역 신문과 대학 기사에 한옥형 인문사회관, 심천학당, 신정문과 IT 신축 중앙도서관. 한옥은 밝은 벽 stone으로 대신하고 나머지는 섞기(자료 적음) 로드뷰(2026-12-04): 공과대학 1호관은 연분홍 칠 콘크리트 3층, 기둥 사이 아치창, 화강석 밑단.
window.SCHOOL.facades = { mix: {ribbon:.55, brick:.25, stone:.15, glass:.05}, names: [["^공과대학 [1-3]호관$", "ribbon", "", {eave: 1.5}], ["인문사회관","stone"], ["심천학당","stone"], ["신정문","stone"], ["문회루","stone"], ["헌혈의집 전북대한옥센터","stone"], ["전북대학교박물관","stone"], ["삼성문화회관","stone"], ["^중앙도서관$","glass"], ["대학본부","stone"], ["산학융합 PLAZA","glass"], ["뉴실크로드센터","glass"]], tint: {ribbon:"#eee0da"} };
