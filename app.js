// ===================== 데이터 =====================
const DATA = {
  // A. 부스터 추가 표현
  booster: {
    desc: "파트별로 본문에서 다루지 못한 고급 표현들입니다. 이미 익힌 템플릿에 하나씩 추가하면 IH → AL 수준으로 올라갑니다.",
    parts: [
      { p:"Part 1", t:"지문 읽기 부스터", blocks:[
        { h:"목록 나열 시 억양 패턴 심화", hint:"단순히 올리고 내리는 것을 넘어, 목록의 리듬감을 살리는 패턴입니다.", exprs:[
          {en:"We offer coffee ↗, tea ↗, juice ↗, and water. ↘"},
          {en:"The event includes lectures ↗, workshops ↗, and a networking session. ↘", note:"마지막 항목 직전 and 앞에서 살짝 멈추고, and 이후 마지막 항목에 강세를 주며 내리기"},
        ]},
        { h:"긴 수식어 구간 끊어 읽기 심화", exprs:[
          {en:"The conference / scheduled for next Friday / will be held at the Grand Hall."},
          {en:"Visitors / who have purchased tickets in advance / may enter through Gate 3.", note:"관계사절(who ~), 분사구(scheduled ~) 앞뒤에서 자연스럽게 끊기"},
        ]},
        { h:"숫자 조합 읽기 심화", table:{head:["표기","읽는 법"], rows:[
          ["$1,200","one thousand two hundred dollars"],
          ["3,500 people","thirty-five hundred people (구어체) / three thousand five hundred people"],
          ["10% increase","a ten-percent increase"],
          ["Floor 12","the twelfth floor"],
          ["Gate 4B","Gate four B"],
        ]}},
      ]},
      { p:"Part 2", t:"사진 묘사 부스터", blocks:[
        { h:"사람 없는 사진 묘사 템플릿", hint:"인물이 없거나 거의 보이지 않는 사진이 나왔을 때 활용하세요.", exprs:[
          {en:"This is an [indoor/outdoor] picture taken at [장소]."},
          {en:"The most prominent thing I notice is [중심 사물/풍경]."},
          {en:"On the [left/right] side, [사물/풍경] can be seen."},
          {en:"In the [background/foreground], [배경 묘사]."},
          {en:"The overall atmosphere looks very [형용사], and it seems like [추측]."},
        ]},
        { h:"배경 묘사 고급 표현", table:{head:["기본 표현","고급 표현"], rows:[
          ["There are many things.","A number of items are neatly arranged."],
          ["It looks clean.","The space appears well-organized and tidy."],
          ["There are lights.","Soft lighting fills the room."],
          ["The room is big.","The spacious interior gives off a professional feel."],
        ]}},
        { h:"추측 마무리 고급 패턴", exprs:[
          {en:"This picture gives the impression that ~"},
          {en:"Based on the setting, it appears that ~"},
          {en:"The scene strongly suggests that ~"},
          {en:"Everything about this picture conveys a sense of ~"},
        ]},
      ]},
      { p:"Part 3", t:"질문에 답하기 부스터", blocks:[
        { h:"15초 답변 밀도 높이기 — 연결 표현", hint:"짧은 근거 문장 뒤에 붙이면 자연스럽게 시간이 채워집니다.", exprs:[
          {en:'"~ which is really important to me."'},
          {en:'"~ and that makes a big difference."'},
          {en:'"~ so I really appreciate that."'},
          {en:'"~ and I find that very helpful in my daily life."'},
        ]},
        { h:"시제별 핵심 오답 패턴 정리", table:{head:["질문 유형","맞는 시제","틀리기 쉬운 패턴"], rows:[
          ["How often do you ~?","현재 시제","I went ❌ → I go ✅"],
          ["When was the last time ~?","과거 시제","I go ❌ → I went ✅"],
          ["Have you ever ~?","현재완료","I went ❌ → I've been ✅"],
          ["How long have you ~?","현재완료 진행","I have it ❌ → I've had it ✅"],
          ["What would you recommend?","조건/가정","I recommend ❌ → I would recommend ✅"],
        ]}},
        { h:"Q7 마무리 변형 표현", hint:'"That is why ~"만 반복하지 않기 위한 대안입니다.', exprs:[
          {en:'"For these reasons, I strongly believe that ~"'},
          {en:'"This is why I think ~ is the better choice."'},
          {en:'"All things considered, I would still say that ~"'},
        ]},
      ]},
      { p:"Part 4", t:"표 보고 질문에 답하기 부스터", blocks:[
        { h:"Q10 도입 변형 표현", hint:'"Of course, there are two ~"만 반복하지 않기 위한 대안입니다.', exprs:[
          {en:'"Sure, I\'d be happy to help. There are two ~ scheduled."'},
          {en:'"Absolutely. Let me walk you through both ~."'},
          {en:'"Of course. Here are the details for the two ~."'},
        ]},
        { h:"정정형(Q9) 상황별 추가 패턴", table:{head:["상황","표현"], rows:[
          ["날짜가 틀렸을 때","Actually, that is scheduled for [올바른 날짜], not [틀린 날짜]."],
          ["장소가 틀렸을 때","Actually, that will be held at [올바른 장소], not [틀린 장소]."],
          ["담당자가 틀렸을 때","Actually, that session will be led by [올바른 이름], not [틀린 이름]."],
          ["맞는 정보일 때","Yes, that is correct. [정보 한 번 더 확인]."],
        ]}},
        { h:"여행 일정표 — 추가 표현", exprs:[
          {en:"You will check in to [호텔명] on [날짜] and check out on [날짜]."},
          {en:"Your total stay will be [숫자] nights."},
          {en:"A car has been arranged to pick you up at [장소] at [시간]."},
          {en:"Please note that [특이사항]."},
        ]},
      ]},
      { p:"Part 5", t:"의견 제시하기 부스터", blocks:[
        { h:"서론 강도 올리기 — 동의형", table:{head:["기본","고급"], rows:[
          ["I agree that ~","I completely agree with the idea that ~"],
          ["I think so.","I strongly support the view that ~"],
          ["Yes, I do.","I firmly believe that ~ is absolutely necessary."],
        ]}},
        { h:"근거 연결 다양화", hint:"so / because만 반복하지 않기 위한 대안입니다.", exprs:[
          {en:'"~ which means that ~" (결과 강조)'},
          {en:'"~ and as a result, ~" (결과)'},
          {en:'"~ and this is especially true when ~" (조건 강조)'},
          {en:'"~ since this directly leads to ~" (인과)'},
          {en:'"~ and the impact of this cannot be overstated." (강조 마무리)'},
        ]},
        { h:"예시 연결 다양화", hint:'"I\'ve noticed ~"만 반복하지 않기 위한 대안입니다.', exprs:[
          {en:'"A good example of this is ~"'},
          {en:'"To illustrate, consider a situation where ~"'},
          {en:'"This is clearly seen in the case of ~"'},
          {en:'"Speaking from personal experience, ~"'},
        ]},
        { h:"마무리 강도 올리기", table:{head:["기본","고급"], rows:[
          ["That is why I think ~","Given all these reasons, I deeply support the idea that ~"],
          ["So I agree.","For these reasons, my position remains clear: ~"],
          ["I still think ~ is better.","All things considered, ~ is undoubtedly the better choice."],
        ]}},
      ]},
    ]
  },

  // B. 오답노트 체크리스트
  mistakes: {
    desc: "녹음한 답변을 들으면서 스스로 자주 하는 실수 유형에 체크하고 집중적으로 보완하세요. 같은 실수를 반복하지 않는 것이 레벨업의 핵심입니다.",
    items: [
      "파트 1: 평서문 끝을 올려 읽는다 ↗","파트 1: 숫자·고유명사 구간에서 멈춘다","파트 1: 너무 빠르게 읽어서 발음이 뭉개진다",
      "파트 2: 장소 언급을 빠뜨린다","파트 2: 현재 진행 시제 대신 단순 현재를 쓴다","파트 2: 30초를 채우지 못하고 멈춘다","파트 2: 추측 표현 없이 행동 묘사만 나열한다",
      "파트 3: 3초 침묵 후 말을 시작한다","파트 3: 5·6번 답변이 5~7초 만에 끝난다","파트 3: 7번에서 근거 없이 결론만 말한다","파트 3: 질문의 시제를 무시하고 현재형만 쓴다",
      "파트 4: Q9에서 정정 여부를 틀리게 판단한다","파트 4: 날짜·시간 전치사(in/on/at)를 혼동한다","파트 4: Q10에서 한 항목만 말하고 끝낸다",
      "파트 5: 입장을 애매하게 정하거나 중간에 바꾼다","파트 5: 근거 1개만 말하고 60초가 부족하다","파트 5: 마무리 문장 없이 끊긴다",
    ]
  },

  // D. 시험 당일 체크리스트
  dday: {
    desc: "시험 당일, 이 순서대로 따라가세요. 아는 내용도 긴장하면 잊어버립니다. 행동으로 몸에 익혀두세요.",
    groups: [
      { step:"1", t:"입실 전 (시험장 도착 후 ~ 시험 시작 전)", items:[
        "헤드셋 착용 상태 확인 (마이크가 입 옆에 오도록)","화면이 잘 보이는지 확인","심호흡 3회 — 들이쉬고 3초, 내쉬고 3초","머릿속으로 파트별 첫 문장 템플릿 한 번씩 떠올리기",
      ], note:[
        'Part 1: "Thank you for calling ~" / "Good morning, this is ~"',
        'Part 2: "This is an indoor/outdoor picture taken at ~"',
        'Part 3: "I usually ~ / I prefer A over B / I would think that ~"',
        'Part 4: "The ~ will take place at ~ / I\'m sorry, but ~ / Of course, there are two ~"',
        'Part 5: "I completely agree/disagree ~ / I strongly believe that ~"',
      ]},
      { step:"2", t:"Directions 시간 (각 파트 시작 전 약 12~25초)", items:[
        "내용은 매번 동일 → 굳이 읽지 않아도 됨","이 시간을 긴장 해소 + 호흡 정리에 활용","파트 1·2는 화면에 지문/사진이 바로 뜨므로 집중 준비",
      ]},
      { step:"3", t:"파트별 준비 시간 활용", table:{head:["파트","준비 시간","해야 할 것"], rows:[
        ["Part 1","45초","고유명사·숫자 확인 → 소리 내어 연습"],
        ["Part 2","45초","장소→주인공→행동→배경→추측 키워드 5개"],
        ["Part 3","3초","질문 키워드 캐치 → 템플릿 꺼내기"],
        ["Part 4","45초(표) + 3초","표 구조 파악 → 질문 키워드로 표 스캔"],
        ["Part 5","45초","입장 결정 → 근거 2개 → 예시 1개 키워드"],
      ]}},
      { step:"4", t:"답변 중 긴급 상황 대처", cards:[
        {h:"실수했을 때",b:'멈추지 말고 바로 정정: "I\'m sorry, I mean ~" / "Let me correct that — ~" → 정정 없이 그냥 넘어가는 것이 더 큰 감점'},
        {h:"질문을 못 들었을 때 (파트 3)",b:'들은 키워드(How often / Do you prefer / What do you think)로 템플릿 적용 → 침묵보다는 관련 있는 말을 일단 시작하는 것이 유리'},
        {h:"할 말이 떠오르지 않을 때 (파트 5)",b:'"Here are some key points to support my opinion." 다음에 → 만능 근거 표현 중 가장 익숙한 카테고리(시간 절약 / 건강 / 경제적 이유) 하나 꺼내기'},
        {h:"시간이 남았을 때",b:'Part 1: 다시 읽지 말고 자연스럽게 마무리 / Part 2: 추측 문장 추가로 시간 채우기 / Part 5: 마무리 문장("Given all these reasons ~")으로 완결'},
      ]},
      { step:"5", t:"파트 전환 시 리셋 루틴", before:"각 파트가 끝나면 다음 파트가 시작되기 전 딱 한 가지만 하세요.", quote:'"숨 한 번 크게 내쉬고, 다음 파트 첫 문장 떠올리기"', after:"파트 3에서 버벅였어도 파트 4에서 만회할 수 있습니다. 이전 파트는 잊으세요." },
    ]
  },

  // E. 파트별 요약 카드
  cards: [
    { p:"Part 1", rows:[["시간","준비 45초 + 답변 45초"],["채점","발음 / 억양과 강세 / 유창성"],["핵심 행동","준비 시간에 반드시 소리 내어 연습"],["첫 문장 패턴","유형에 맞는 톤으로 바로 시작"],["가장 흔한 실수","평서문 끝을 올려 읽는다 ↗"],["즉시 교정","마침표 = 무조건 내리기 ↘"]]},
    { p:"Part 2", rows:[["시간","준비 45초 + 답변 30초"],["채점","발음 / 문법 / 어휘 / 일관성 / 완성도"],["핵심 행동","장소→주인공→행동→배경→추측 순서 지키기"],["첫 문장",'"Looking at this picture, I can see that it was taken [indoors/outdoors] at [장소]."'],["가장 흔한 실수","장소 언급 없이 행동 묘사만 나열"],["즉시 교정","첫 문장에 반드시 장소 포함"]]},
    { p:"Part 3", rows:[["시간","준비 3초 + 5·6번 15초 / 7번 30초"],["채점","발음 / 문법 / 어휘 / 일관성 / 내용 관련성 / 완성도"],["핵심 행동","질문 키워드 캐치 → 템플릿 즉시 적용"],["5번 패턴","육하원칙 키워드 + 만능 템플릿"],["6번 패턴",'"I prefer A over B. Mainly because ~ and also because ~."'],["7번 패턴","서론 → 근거1 → 근거2 → 마무리"],["가장 흔한 실수","3초 침묵 후 시작"]]},
    { p:"Part 4", rows:[["시간","표 파악 45초 + 준비 3초 + 8·9번 15초 / 10번 30초"],["채점","발음 / 문법 / 어휘 / 일관성 / 내용 관련성 / 완성도"],["핵심 행동","표 구조 파악 → 질문 키워드로 빠르게 스캔"],["Q8 패턴",'"[행사] is going to be held at ~ / is set to start at ~ / The fee is going to be ~"'],["Q9 패턴",'정정: "I\'m afraid that\'s not quite right. / It\'s actually ~" / 일치: "Yes, that\'s exactly right."'],["Q10 패턴",'"Sure, there are two ~. The first one ~ / The second one ~"'],["가장 흔한 실수","Q9 정정 여부 오판 / Q10에서 한 항목만 말하기"]]},
    { p:"Part 5", rows:[["시간","준비 45초 + 답변 60초"],["채점","발음 / 문법 / 어휘 / 일관성 / 내용 관련성 / 완성도 (5점)"],["핵심 행동","45초 안에 입장 + 근거 2개 + 예시 1개 키워드 확정"],["서론 패턴",'유형별 서론 + "Let me walk you through my reasons."'],["본론 패턴",'"First of all, one of the key reasons is that ~ so/because ~ / On top of that, another thing worth mentioning is that ~ so/because ~"'],["마무리 패턴",'"For all these reasons, I stand by the idea that ~"'],["가장 흔한 실수","입장 애매 / 근거 1개 / 60초 미달"]]},
  ],

  // F. 만능 표현
  universal: {
    desc: "파트 3·5 답변에서 어떤 질문이 나와도 아래 12개 카테고리 중 2개를 골라 쓰면 됩니다. 시험 전날 눈에 넣으세요.",
    cats: [
      ["시간 절약","It cuts down on the time I spend on unnecessary things, so I can get more done in a shorter amount of time."],
      ["경제적 이유","It helps me keep my spending under control, so I end up spending a lot less than I normally would."],
      ["품질/신뢰성","I can count on it to meet my expectations, because it delivers exactly what I'm looking for every time."],
      ["다양성/선택","There are so many options to choose from, so I'm never stuck with just one option."],
      ["건강/안전","It does wonders for both my body and mind, because I feel a lot better physically when I keep it up."],
      ["사회적/관계","It gives me a chance to connect with people I care about, because I get to share great moments with the people around me."],
      ["즐거움/스트레스","It's my go-to way to relax after a long day, so it takes my mind off things and helps me reset."],
      ["학습/성장","I always come away having learned something useful, because every time I do it, I notice myself getting better."],
      ["접근성/편의","It's really easy to get started with, so I can get to it anytime without any trouble."],
      ["환경","It's a small change, but it really makes a difference, so it's much better for the environment in the long run."],
      ["명확성/단순함","Everything about it is easy to understand right away, so I never feel confused or lost when using it."],
      ["사회/공공","It makes it much easier for people to get the services and support they need, so it takes a lot of pressure off individuals and families."],
    ],
    formula:[
      "근거A + <b>so</b> + 근거B (결과 강조)",
      "근거A + <b>because</b> + 근거B (이유 강조)",
      "같은 카테고리 2개: 더 구체적이고 풍부한 한 근거",
      "다른 카테고리 2개: 입체적이고 설득력 있는 두 근거",
    ]
  },

  // H. 셀프 채점표
  scoring: {
    desc: "모의고사를 풀고 녹음한 답변을 들으며 아래 기준으로 스스로 채점하세요. 각 항목에서 자신에 해당하는 칸을 탭하면 레벨이 자동 진단됩니다.",
    parts: [
      { p:"Part 1", rows:[
        ["평서문 끝을 내려 읽는다","가끔 올림","대체로 내림","항상 내림"],
        ["숫자·고유명사에서 멈추지 않는다","자주 멈춤","가끔 멈춤","멈추지 않음"],
        ["의미어에 강세가 있다","단조로움","부분적으로 있음","명확하게 있음"],
        ["끊어 읽기가 자연스럽다","너무 잦거나 없음","대체로 자연스러움","의미 단위로 정확함"],
        ["지문 유형에 맞는 톤이다","단조로운 톤","어느 정도 맞음","유형별 톤 명확함"],
      ]},
      { p:"Part 2", rows:[
        ["첫 문장에 장소가 있다","없음","간략함","구체적으로 명확"],
        ["현재 진행 시제를 쓴다","혼용 있음","대체로 정확","일관되게 정확"],
        ["while / d로 연결한다","사용 안 함","하나만 사용","둘 다 자연스럽게"],
        ["배경 묘사가 있다","없음","1문장","구체적 1~2문장"],
        ["and at the same time / along with로 연결한다","없음","단순 추측","분위기 + 추측 묘사까지"],
        ["30초를 채운다","15~20초","25초 내외","30초 완성"],
      ]},
      { p:"Part 3", rows:[
        ["3초 안에 답변을 시작한다","자주 침묵","가끔 침묵","즉시 시작"],
        ["질문 시제에 맞게 답한다","자주 틀림","가끔 틀림","항상 정확"],
        ["5·6번에서 15초를 채운다","5~8초","10~12초","13~15초"],
        ["7번에 근거가 2개 있다","없음/1개","1개","2개 (다른 카테고리)"],
        ["7번 마무리 문장이 있다","없음","있으나 짧음",'"So that is why I think ~" 완성'],
      ]},
      { p:"Part 4", rows:[
        ["날짜·시간을 즉시 읽는다","자주 멈춤","가끔 멈춤","즉시 읽음"],
        ["전치사(in/on/at)가 정확하다","자주 틀림","가끔 틀림","항상 정확"],
        ["Q9 정정 여부를 정확히 판단한다","틀리게 판단","대체로 정확","항상 정확"],
        ["Q10에서 두 항목을 모두 말한다","1개만","2개이나 정보 누락","2개 모두 완성"],
        ["답변이 끊기지 않는다","자주 끊김","가끔 끊김","끊기지 않음"],
      ]},
      { p:"Part 5", rows:[
        ["입장이 서론에서 명확하다","없거나 애매",'"I agree" 정도','"Personally, I fully agree with the idea that ~"'],
        ["근거가 2개이다","없음/1개","1개, 단순함","2개 (다른 카테고리, so/because 연결)"],
        ["예시가 포함되어 있다","없음","없음","1개 자연스럽게"],
        ["마무리 문장이 있다","없음","짧게 있음",'"For all these reasons, I stand by the idea that ~" 완성'],
        ["60초를 채운다","20~30초","40~50초","55~60초 완성"],
      ]},
    ]
  },

  // I. 토픽 TOP 20
  topics: {
    desc: "파트 3·5에서 반복 출제되는 주제들입니다. 각 토픽 옆에 쓸 수 있는 핵심 근거 키워드를 미리 연결해두면, 실전에서 3초 안에 답변을 시작할 수 있습니다.",
    list: [
      ["쇼핑","온라인 vs 오프라인 / 쇼핑 리스트 / 자주 사는 것",["시간 절약","경제적 이유","다양성"]],
      ["음식·요리","외식 vs 집밥 / 건강한 식습관 / 좋아하는 음식",["건강","경제적 이유","사회적"]],
      ["운동·건강","운동 빈도 / 실내 vs 실외 / 건강 유지 방법",["건강","즐거움","시간 절약"]],
      ["여행","국내 vs 해외 / 혼자 vs 단체 / 교통수단",["다양성","학습","즐거움"]],
      ["기술·스마트폰","사용 빈도 / 유용한 앱 / 기술의 장단점",["시간 절약","접근성","다양성"]],
      ["직장·업무","재택 vs 사무실 / 업무 스트레스 / 회의 방식",["시간 절약","건강","사회적"]],
      ["교육·학습","온라인 vs 오프라인 수업 / 독학 vs 강사",["학습","시간 절약","접근성"]],
      ["환경","환경 보호 / 재활용 / 대중교통 이용",["환경","사회/공공","경제적 이유"]],
      ["취미·여가","취미 종류 / 혼자 vs 함께 / 주말 활동",["즐거움","사회적","학습"]],
      ["독서·뉴스","책 vs 인터넷 / 신문 vs 온라인 뉴스",["시간 절약","다양성","학습"]],
      ["애완동물","키우는 이유 / 책임감 / 선호하는 동물",["사회적","건강","즐거움"]],
      ["주거·생활","도시 vs 시골 / 대도시 장단점 / 이웃 관계",["접근성","다양성","사회/공공"]],
      ["교통·이동","대중교통 vs 자가용 / 통근 방법 / 이동 시간",["시간 절약","환경","경제적 이유"]],
      ["자원봉사·사회","봉사 경험 / 지역 사회 참여 / 사회 기여",["사회적","학습","즐거움"]],
      ["소통·SNS","SNS 사용 / 온라인 소통 vs 대면 소통",["사회적","접근성","다양성"]],
      ["소비·경제","저축 vs 소비 / 충동구매 / 가격 vs 품질",["경제적 이유","품질","명확성"]],
      ["음악·영화","선호 장르 / 혼자 vs 함께 / 스트리밍 vs TV",["즐거움","사회적","접근성"]],
      ["정부·정책","복지 정책 / 교육 지원 / 환경 규제",["사회/공공","환경","학습"]],
      ["기업·직업","대기업 vs 스타트업 / 복리후생 / 재교육",["경제적 이유","학습","사회적"]],
      ["미래·기술","AI 발전 / 자동화 / 원격 근무 미래",["시간 절약","학습","사회/공공"]],
    ],
    howto:["토픽을 보고 5초 안에 근거 카테고리 2개를 말해보기","그 카테고리의 만능 표현(F섹션)을 so/because로 연결해 한 문장 만들기","이 연습을 매일 토픽 3개씩 하면 2주 안에 어떤 질문도 즉시 대응 가능"]
  },
};

// ===================== 유틸 =====================
const $ = s => document.querySelector(s);
function fmtEn(t){ // 억양 화살표·슬래시 색상화
  return t.replace(/↗/g,'<span class="arrow-up">↗</span>')
          .replace(/↘/g,'<span class="arrow-dn">↘</span>')
          .replace(/ \/ /g,' <span class="slash">/</span> ')
          .replace(/\[([^\]]+)\]/g,'<span class="ko">[$1]</span>');
}
function tableHtml(t, cls=""){
  let h=`<div class="tbl-wrap"><table class="${cls}"><thead><tr>`;
  t.head.forEach(c=>h+=`<th>${c}</th>`); h+="</tr></thead><tbody>";
  t.rows.forEach(r=>{h+="<tr>";r.forEach((c,i)=>h+=`<td${i>0?' class="en"':''}>${i>0?fmtEn(c):c}</td>`);h+="</tr>";});
  return h+"</tbody></table></div>";
}
// localStorage helper
const store = {
  get:(k,d)=>{try{return JSON.parse(localStorage.getItem('nbts_'+k))??d}catch{return d}},
  set:(k,v)=>{try{localStorage.setItem('nbts_'+k,JSON.stringify(v))}catch{}},
};

// ===================== 탭 정의 =====================
const TABS = [
  {id:"booster", ic:"🚀", lab:"부스터", tag:"A", title:"부스터 추가 표현", render:renderBooster},
  {id:"universal", ic:"💬", lab:"만능표현", tag:"F", title:"만능 표현 한눈에 보기", render:renderUniversal},
  {id:"cards", ic:"🎴", lab:"요약카드", tag:"E", title:"파트별 1분 핵심 요약 카드", render:renderCards},
  {id:"topics", ic:"🎯", lab:"토픽20", tag:"I", title:"자주 나오는 토픽 TOP 20", render:renderTopics},
  {id:"scoring", ic:"📊", lab:"셀프채점", tag:"H", title:"레벨별 셀프 채점표", render:renderScoring},
  {id:"mistakes", ic:"⚠️", lab:"오답노트", tag:"B", title:"오답노트", render:renderMistakes},
  {id:"dday", ic:"✅", lab:"시험당일", tag:"D", title:"시험 당일 체크리스트", render:renderDday},
  {id:"memo", ic:"📝", lab:"메모", tag:"C", title:"메모", render:renderMemo},
];

// ===================== 렌더러 =====================
function secHead(tab){return `<div class="sec-tag">${tab.tag}. ${tab.title}</div>`;}

function renderBooster(){
  let h = secHead(TABS[0]) + `<div class="sec-desc">${DATA.booster.desc}</div>`;
  DATA.booster.parts.forEach(pt=>{
    h+=`<h3 class="part"><span class="pnum">${pt.p}</span>${pt.t}</h3>`;
    pt.blocks.forEach(b=>{
      h+=`<h4 class="item">${b.h}${b.hint?`<span class="hint">${b.hint}</span>`:''}</h4>`;
      if(b.exprs){h+='<ul class="expr">';b.exprs.forEach(e=>{h+=`<li><span class="en">${fmtEn(e.en)}</span>${e.note?`<span class="note">${fmtEn(e.note)}</span>`:''}</li>`;});h+='</ul>';}
      if(b.table)h+=tableHtml(b.table);
    });
  });
  return h;
}

function renderUniversal(){
  let h = secHead(TABS[1]) + `<div class="sec-desc">${DATA.universal.desc}</div>`;
  DATA.universal.cats.forEach((c,i)=>{
    h+=`<div class="cat-card"><div class="ch"><span class="cn">${i+1}</span><span class="cname">${c[0]}</span></div><div class="expr-en en">${c[1]}</div></div>`;
  });
  h+=`<h4 class="item">so / because 연결 공식</h4><div class="formula">`;
  DATA.universal.formula.forEach(f=>h+=`<div class="f">• ${f}</div>`);
  h+=`</div>`;
  return h;
}

function renderCards(){
  let h = secHead(TABS[2]) + `<div class="sec-desc">시험장에 들어가서 시작 직전 이 카드만 훑어봐도 됩니다.</div>`;
  h+='<div class="card-nav">';
  DATA.cards.forEach((c,i)=>h+=`<button data-card="${i}" class="${i==0?'active':''}">${c.p}</button>`);
  h+='</div>';
  DATA.cards.forEach((c,i)=>{
    h+=`<div class="summary-card ${i==0?'active':''}" data-card="${i}">`;
    h+=tableHtml({head:["항목",c.p],rows:c.rows});
    h+=`</div>`;
  });
  return h;
}

function renderTopics(){
  let h = secHead(TABS[3]) + `<div class="sec-desc">${DATA.topics.desc}</div>`;
  DATA.topics.list.forEach((t,i)=>{
    h+=`<div class="topic"><div class="th"><span class="tn">${i+1}</span><span class="tname">${t[0]}</span></div><div class="qd">${t[1]}</div><div class="cats">`;
    t[2].forEach(c=>h+=`<span class="cat">${c}</span>`);
    h+=`</div></div>`;
  });
  h+=`<h4 class="item">활용법</h4><div class="formula">`;
  DATA.topics.howto.forEach((s,i)=>h+=`<div class="f"><b>${i+1}.</b> ${s}</div>`);
  h+=`</div>`;
  return h;
}

function renderScoring(){
  let h = secHead(TABS[4]) + `<div class="sec-desc">${DATA.scoring.desc}</div>`;
  DATA.scoring.parts.forEach((pt,pi)=>{
    h+=`<h3 class="part"><span class="pnum">${pt.p}</span>셀프 채점</h3>`;
    h+=`<div class="score-tbl-wrap"><table class="score"><thead><tr><th>체크 항목</th><th>IM2</th><th>IH</th><th>AL</th></tr></thead><tbody>`;
    pt.rows.forEach((r,ri)=>{
      h+=`<tr><td>${r[0]}</td>`;
      ['IM2','IH','AL'].forEach((lv,li)=>{
        h+=`<td class="lvl" data-part="${pi}" data-row="${ri}" data-lvl="${lv}">${r[li+1]}</td>`;
      });
      h+=`</tr>`;
    });
    h+=`</tbody></table></div>`;
  });
  h+=`<div class="diagnose" id="diagnose"></div>`;
  h+=`<div class="diag-hint">각 항목에서 자신에 해당하는 칸을 탭하세요. 5개 파트를 모두 채점하면 종합 진단이 나옵니다.</div>`;
  return h;
}

function renderMistakes(){
  const saved = store.get('mistakes',{});
  const done = DATA.mistakes.items.filter((_,i)=>saved[i]).length;
  let h = secHead(TABS[5]) + `<div class="sec-desc">${DATA.mistakes.desc}</div>`;
  h+=`<div class="progress-wrap"><div class="pt"><span>체크한 실수 유형</span><span><span class="cnt" id="m-cnt">${done}</span> / ${DATA.mistakes.items.length}  <button class="reset-btn" onclick="resetCheck('mistakes')">초기화</button></span></div><div class="bar"><i id="m-bar" style="width:${done/DATA.mistakes.items.length*100}%"></i></div></div>`;
  DATA.mistakes.items.forEach((it,i)=>{
    h+=`<div class="check-item ${saved[i]?'done':''}" data-ck="mistakes" data-i="${i}"><span class="box"><svg viewBox="0 0 24 24"><polyline points="4,12 10,18 20,6"/></svg></span><span class="txt">${fmtEn(it)}</span></div>`;
  });
  return h;
}

function renderDday(){
  const saved = store.get('dday',{});
  let h = secHead(TABS[6]) + `<div class="sec-desc">${DATA.dday.desc}</div>`;
  let idx=0;
  DATA.dday.groups.forEach(g=>{
    h+=`<div class="check-group-title"><span class="step">${g.step}</span>${g.t}</div>`;
    if(g.items){
      g.items.forEach(it=>{
        h+=`<div class="check-item ${saved[idx]?'done':''}" data-ck="dday" data-i="${idx}"><span class="box"><svg viewBox="0 0 24 24"><polyline points="4,12 10,18 20,6"/></svg></span><span class="txt">${it}</span></div>`;
        idx++;
      });
      if(g.note){h+=`<div class="callout">`;g.note.forEach(n=>h+=`<div class="en" style="margin-bottom:4px">${fmtEn(n)}</div>`);h+=`</div>`;}
    }
    if(g.table)h+=tableHtml(g.table);
    if(g.cards)g.cards.forEach(c=>h+=`<div class="callout"><b>${c.h}</b> → ${fmtEn(c.b)}</div>`);
    if(g.quote){if(g.before)h+=`<div class="sec-desc" style="margin-bottom:10px">${g.before}</div>`;h+=`<div class="formula" style="text-align:center;font-weight:700;color:var(--green);font-size:14px">${g.quote}</div>`;if(g.after)h+=`<div class="sec-desc" style="margin-bottom:0">${g.after}</div>`;}
  });
  return h;
}

function renderMemo(){
  let h = secHead(TABS[7]) + `<div class="sec-desc">자유롭게 활용하세요. 새로 외운 표현, 시험 후 느낀 점, 다음에 집중할 포인트 등을 기록해 두면 복습할 때 큰 도움이 됩니다. (자동 저장)</div>`;
  const memos = store.get('memo',[{d:'',c:''},{d:'',c:''},{d:'',c:''},{d:'',c:''},{d:'',c:''}]);
  memos.forEach((m,i)=>{
    h+=`<div class="memo-card"><div class="row"><label>날짜</label><input type="date" data-memo-d="${i}" value="${m.d||''}"></div><textarea data-memo-c="${i}" placeholder="내용을 입력하세요">${m.c||''}</textarea></div>`;
  });
  return h;
}

// ===================== 앱 초기화 =====================
function switchTab(id){
  document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id==='p-'+id));
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));
  window.scrollTo({top:0,behavior:'instant'});
  store.set('lastTab',id);
}

function init(){
  const app=$('#app'), nav=$('#nav');
  TABS.forEach(t=>{
    const panel=document.createElement('section');
    panel.className='panel'; panel.id='p-'+t.id;
    panel.innerHTML=t.render();
    app.appendChild(panel);
    const btn=document.createElement('button');
    btn.dataset.tab=t.id;
    btn.innerHTML=`<span class="ic">${t.ic}</span><span class="lab">${t.lab}</span>`;
    btn.onclick=()=>switchTab(t.id);
    nav.appendChild(btn);
  });
  const last=store.get('lastTab','booster');
  switchTab(TABS.find(t=>t.id===last)?last:'booster');

  // 이벤트 위임
  document.body.addEventListener('click',e=>{
    // 체크리스트
    const ck=e.target.closest('.check-item');
    if(ck){
      const key=ck.dataset.ck, i=+ck.dataset.i;
      const saved=store.get(key,{}); saved[i]=!saved[i]; store.set(key,saved);
      ck.classList.toggle('done',saved[i]);
      if(key==='mistakes')updateMistakeProgress();
      return;
    }
    // 요약 카드 전환
    const cb=e.target.closest('.card-nav button');
    if(cb){
      const idx=cb.dataset.card;
      document.querySelectorAll('.card-nav button').forEach(b=>b.classList.toggle('active',b.dataset.card===idx));
      document.querySelectorAll('.summary-card').forEach(c=>c.classList.toggle('active',c.dataset.card===idx));
      return;
    }
    // 채점 셀
    const lv=e.target.closest('td.lvl');
    if(lv){
      const part=lv.dataset.part,row=lv.dataset.row;
      document.querySelectorAll(`td.lvl[data-part="${part}"][data-row="${row}"]`).forEach(c=>c.classList.remove('sel'));
      lv.classList.add('sel');
      const sc=store.get('scoring',{}); sc[part+'_'+row]=lv.dataset.lvl; store.set('scoring',sc);
      updateDiagnose();
      return;
    }
  });

  // 메모 자동 저장
  document.body.addEventListener('input',e=>{
    if(e.target.dataset.memoD!==undefined||e.target.dataset.memoC!==undefined){
      const memos=store.get('memo',[{d:'',c:''},{d:'',c:''},{d:'',c:''},{d:'',c:''},{d:'',c:''}]);
      if(e.target.dataset.memoD!==undefined)memos[+e.target.dataset.memoD].d=e.target.value;
      if(e.target.dataset.memoC!==undefined)memos[+e.target.dataset.memoC].c=e.target.value;
      store.set('memo',memos);
    }
  });

  // 저장된 채점 복원
  restoreScoring();
}

function updateMistakeProgress(){
  const saved=store.get('mistakes',{});
  const done=DATA.mistakes.items.filter((_,i)=>saved[i]).length;
  const cnt=$('#m-cnt'),bar=$('#m-bar');
  if(cnt)cnt.textContent=done;
  if(bar)bar.style.width=done/DATA.mistakes.items.length*100+'%';
}
function resetCheck(key){
  if(!confirm('체크한 항목을 모두 초기화할까요?'))return;
  store.set(key,{});
  document.querySelectorAll(`.check-item[data-ck="${key}"]`).forEach(c=>c.classList.remove('done'));
  if(key==='mistakes')updateMistakeProgress();
}
function restoreScoring(){
  const sc=store.get('scoring',{});
  Object.keys(sc).forEach(k=>{
    const [part,row]=k.split('_');
    const cell=document.querySelector(`td.lvl[data-part="${part}"][data-row="${row}"][data-lvl="${sc[k]}"]`);
    if(cell)cell.classList.add('sel');
  });
  updateDiagnose();
}
function updateDiagnose(){
  const sc=store.get('scoring',{});
  const vals=Object.values(sc);
  const total=DATA.scoring.parts.reduce((s,p)=>s+p.rows.length,0);
  const box=$('#diagnose'); if(!box)return;
  if(vals.length<total){box.classList.remove('show');return;}
  const cnt={IM2:0,IH:0,AL:0}; vals.forEach(v=>cnt[v]++);
  let lv,adv;
  if(cnt.AL>=total*0.6){lv='AL 수준';adv='훌륭합니다! 모의고사 반복으로 안정화하세요. 이미 목표 레벨에 도달했습니다.';}
  else if(cnt.IM2>=total*0.4){lv='IM2 수준';adv='체크된 IM2 항목이 많습니다. 해당 파트 섹션으로 돌아가 템플릿을 재암기하세요.';}
  else{lv='IH 수준';adv='좋습니다. 체크 안 된 AL 항목을 집중 보완하면 곧 AL에 도달합니다.';}
  box.innerHTML=`<div style="font-size:12px;color:var(--pink-lt);font-weight:700">나의 종합 레벨 진단</div><div class="lv">${lv}</div><div class="adv">${adv}</div><div style="margin-top:10px;font-size:12px;color:var(--green-lt2)">AL ${cnt.AL} · IH ${cnt.IH} · IM2 ${cnt.IM2} (총 ${total}항목)</div>`;
  box.classList.add('show');
}

document.addEventListener('DOMContentLoaded',init);
