/* ============================================================
   골든네스트요양원 홈페이지 — 사진 설정 파일 (여기 한 곳만 고치면 됩니다)

   · 사진 파일은 모두 assets/photos/ 안에 있습니다.
   · 사진을 바꾸려면 '같은 파일 이름'으로 새 사진을 덮어쓰면 됩니다.
     (예: assets/photos/first.jpg 를 새 사진으로 덮어쓰면 첫 화면이 바뀝니다)
   · 순서를 바꾸려면 아래 gallery 목록의 줄 순서를 바꾸면 됩니다.
   · 사진을 늘리려면 파일을 assets/photos/ 에 넣고 목록에 한 줄 추가하면 됩니다.
   ============================================================ */
window.GN_PHOTOS = {
  /* 로고 */
  logo: 'logo.png',              // 가로 로고 (꼬리말)
  mark: 'logo-mark-t.png',       // 새 둥지 그림만, 배경 투명 (머리말)

  /* 첫 화면(히어로) — 가로 사진 */
  first: 'first.jpg',
  firstAlt: '현관을 들어서면 바로 보이는 응접실',
  firstCap: '현관을 들어서면 바로 보이는 응접실입니다',

  /* 하루 일과 옆 사진 — 세로 사진도 됩니다 */
  hero: 'hero.jpg',
  heroAlt: '1층 데크에서 바람을 쐬시는 어르신들',

  /* 첫 화면·소개에 쓰는 하루 세 장 */
  day: [
    { file: 'meal-bossam.jpg', label: '밥',   head: '밥이 맛있다는 말을 가장 많이 듣습니다',
      text: '하루 세 끼를 원내에서 직접 짓습니다. 잘 드시는 것이 먼저입니다.' },
    { file: 'deck-walk.jpg',   label: '바람', head: '계단을 오르지 않아도 되는 산책',
      text: '1층 발코니에서 정원까지. 문을 열면 바로 바깥입니다.' },
    { file: 'program-art.jpg', label: '손',   head: '손이 움직이면 웃음이 남습니다',
      text: '휴지 한 장이 동백꽃이 됩니다. 오늘 무언가를 해내셨다는 감각.' }
  ],

  /* 소개 — 식사 */
  meal: {
    main: 'meal-rice.jpg',
    mainAlt: '갓 지은 밥과 한 상 차림',
    sub: ['meal-color.jpg', 'meal-snack.jpg']
  },

  /* 소개 — 프로그램 */
  program: {
    main: 'program-song.jpg',
    mainAlt: '전문 강사와 함께하는 노래·율동 시간',
    sub: ['program-table.jpg', 'program-art.jpg']
  },

  /* 소개 — 위생·방역 */
  care: {
    main: 'care-disinfect.jpg',
    mainAlt: '복도와 생활 공간 정기 소독',
    sub: ['garden-flower.jpg']
  },

  /* 시설 사진 (위에서부터 이 순서대로 보입니다) */
  gallery: [
    { file: 'lobby.jpg',         title: '응접실',      text: '현관을 들어서면 바로 보이는 응접실입니다.' },
    { file: 'desk.jpg',          title: '안내데스크',  text: '방문·상담 안내를 도와드립니다.' },
    { file: 'cafe.jpg',          title: '카페테리아',  text: '햇살이 잘 드는 카페 공간입니다.' },
    { file: 'terrace.jpg',       title: '테라스',      text: '담소를 나누며 바람을 쐬는 넓은 데크입니다.' },
    { file: 'lawn.jpg',          title: '잔디 정원',   text: '푸른 잔디와 벤치가 있는 정원입니다.' },
    { file: 'room1.jpg',         title: '1인실',       text: '창밖으로 테라스가 보이는 1인실입니다.' },
    { file: 'room2.jpg',         title: '2인실',       text: '채광이 좋은 2인실입니다.' },
    { file: 'room4.jpg',         title: '4인실',       text: '여러 어르신이 함께 지내는 4인실입니다.' },
    { file: 'program-room.jpg',  title: '프로그램실',  text: '다양한 활동이 이루어지는 프로그램실입니다.' },
    { file: 'rehab.jpg',         title: '재활치료실',  text: '물리·작업 치료를 하는 재활치료실입니다.' },
    { file: 'salon.jpg',         title: '이미용실',    text: '원내에서 이발과 파마를 하실 수 있습니다.' }
  ],

  /* 활동 사진 (처음 열었을 때 들어 있는 예시 사진) */
  boardPhotos: [
    { file: 'program-art.jpg',   caption: '동백꽃 만들기 — 휴지를 찢어 꽃잎을 붙였습니다', date: '2026-12-05' },
    { file: 'program-song.jpg',  caption: '노래와 율동 — 잘 아는 노래가 나오면 손이 먼저 올라갑니다', date: '2026-12-03' },
    { file: 'meal-snack.jpg',    caption: '간식 — 겨울 간식으로 찐빵과 과일을 드렸습니다', date: '2026-12-01' },
    { file: 'deck-walk.jpg',     caption: '산책 — 맑은 날 1층 테라스로 나가 바람을 쐬셨습니다', date: '2026-11-28' },
    { file: 'garden-flower.jpg', caption: '정원 — 계절 꽃을 함께 보았습니다', date: '2026-11-20' },
    { file: 'care-disinfect.jpg',caption: '정기 방역 — 공용 공간을 소독하고 환기했습니다', date: '2026-11-15' }
  ]
};
