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
 {"id": "gate", "kind": "gate", "style": "hanok", "at": [-315.1, 579.4], "name": ["전북대학교 정문", "JBNU Main Gate"], "plate": ["全北大學校", "JEONBUK NATIONAL UNIVERSITY"], "about": ["기와지붕을 얹은 한옥 정문. 전북대는 캠퍼스 곳곳을 한옥으로 꾸며 가고 있어요.", "A hanok gate with a tiled roof. JBNU has been adding traditional hanok buildings around campus."], "h": 6},
 {"id": "clock", "kind": "clocktower", "at": [-611.4, 132.8], "name": ["전북대학교 시계탑", "JBNU Clock Tower"], "about": ["옛 정문 쪽 길가의 시계탑.", "The clock tower along the road by the old main gate."], "h": 9, "r": 1},
 {"id": "memorial", "kind": "stele", "at": [-552.7, 127.9], "name": ["이세종 열사 추모비", "Lee Se-jong Memorial"], "about": ["5·18 때 숨진 전북대 학생 이세종을 기리는 추모비예요.", "A memorial to Lee Se-jong, a JBNU student who died during the May 18 Uprising."], "plate": ["이세종 열사 추모비", "LEE SE-JONG MEMORIAL"]}
];
