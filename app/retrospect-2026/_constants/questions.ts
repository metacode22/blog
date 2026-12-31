export interface AnswerField {
  /** 저장된 답변을 찾는 키이므로 배포 후에는 바꾸지 않는다. */
  id: string;
  label?: string;
  /** 빈 질문지를 인쇄할 때 넣을 줄 수 */
  blankLineCount: number;
}

export interface Question {
  number: number;
  title: string;
  isCore: boolean;
  fields: AnswerField[];
}

export interface QuestionPart {
  title: string;
  minutes: number;
  guide?: string;
  questions: Question[];
}

const MONTH_FIELDS: AnswerField[] = Array.from({ length: 12 }, (_, index) => ({
  id: `month-${index + 1}`,
  label: `${index + 1}월`,
  blankLineCount: 1,
}));

const SATISFACTION_FIELDS: AnswerField[] = [
  { id: 'satisfaction-health', label: '건강', blankLineCount: 1 },
  { id: 'satisfaction-work', label: '일', blankLineCount: 1 },
  { id: 'satisfaction-money', label: '돈', blankLineCount: 1 },
  { id: 'satisfaction-relationships', label: '관계', blankLineCount: 1 },
  { id: 'satisfaction-leisure', label: '여가', blankLineCount: 1 },
  { id: 'satisfaction-growth', label: '성장', blankLineCount: 1 },
];

const GOAL_FIELDS: AnswerField[] = ['첫째', '둘째', '셋째'].map((label, index) => ({
  id: `goal-${index + 1}`,
  label,
  blankLineCount: 3,
}));

export const QUESTION_PARTS: QuestionPart[] = [
  {
    title: '1부. 2026년에 있었던 일',
    minutes: 50,
    guide:
      '사진첩과 캘린더를 1월부터 훑어보고 시작하세요. 기억이 잘 안 나면 여행, 이사, 생일처럼 굵직한 일부터 떠올려 보세요.',
    questions: [
      {
        number: 1,
        title: '1월부터 12월까지, 달마다 기억나는 일을 한 줄씩 적어 보세요.',
        isCore: true,
        fields: MONTH_FIELDS,
      },
      {
        number: 2,
        title: '올해 가장 행복했던 순간은 언제였나요? 어디서, 누구와, 무엇을 하고 있었나요?',
        isCore: true,
        fields: [{ id: 'happiest-moment', blankLineCount: 6 }],
      },
      {
        number: 3,
        title: '올해 가장 뿌듯한 일은 무엇인가요? 그것을 해내려고 내가 한 일은 무엇이었나요?',
        isCore: true,
        fields: [{ id: 'proudest-work', blankLineCount: 5 }],
      },
      {
        number: 4,
        title:
          '올해 가장 힘들었던 일은 무엇이었나요? 친한 친구의 일을 지켜보듯 한 걸음 떨어져서, 무슨 일이 있었고 무엇이 버티게 해 주었는지 적어 보세요.',
        isCore: true,
        fields: [{ id: 'hardest-event', blankLineCount: 6 }],
      },
      {
        number: 5,
        title: '아쉬움이 남는 일은 무엇인가요? 그때로 돌아간다면 무엇을 다르게 해 보고 싶나요?',
        isCore: false,
        fields: [{ id: 'disappointment', blankLineCount: 5 }],
      },
      {
        number: 6,
        title: '올해 나에게 힘이 되어 준 사람은 누구인가요? 나는 누구에게 힘이 되어 주었나요?',
        isCore: false,
        fields: [{ id: 'supportive-people', blankLineCount: 5 }],
      },
      {
        number: 7,
        title: '2026년을 한 문장으로 표현한다면 무엇인가요?',
        isCore: false,
        fields: [{ id: 'year-in-a-sentence', blankLineCount: 2 }],
      },
    ],
  },
  {
    title: '2부. 나는 어떤 사람인가',
    minutes: 40,
    questions: [
      {
        number: 8,
        title:
          '지금 내 삶에 얼마나 만족하나요? 0점(전혀 만족하지 않음)부터 10점(완전히 만족)까지 점수를 매기고, 이유를 짧게 적어 보세요.',
        isCore: true,
        fields: SATISFACTION_FIELDS,
      },
      {
        number: 9,
        title: '가장 신경 쓰이는 영역은 어디인가요? 그 점수를 1점만 올린다면 무엇이 달라져 있을까요?',
        isCore: false,
        fields: [{ id: 'focus-area', blankLineCount: 4 }],
      },
      {
        number: 10,
        title: '올해 나에게 힘을 준 것과 힘을 빼앗은 것은 무엇이었나요? 사람, 일, 습관 모두 좋습니다.',
        isCore: false,
        fields: [
          { id: 'energy-gained', label: '충전', blankLineCount: 3 },
          { id: 'energy-drained', label: '소모', blankLineCount: 3 },
        ],
      },
      {
        number: 11,
        title: '올해 시간과 돈을 가장 많이 쓴 곳은 어디인가요? 내가 중요하다고 말하는 것과 일치하나요?',
        isCore: false,
        fields: [{ id: 'time-and-money', blankLineCount: 5 }],
      },
      {
        number: 12,
        title: '올해 나에 대해 새로 알게 된 점은 무엇인가요?',
        isCore: false,
        fields: [{ id: 'self-discovery', blankLineCount: 5 }],
      },
    ],
  },
  {
    title: '3부. 앞으로의 인생',
    minutes: 35,
    questions: [
      {
        number: 13,
        title:
          '10년 뒤, 바라던 일들이 잘 이루어졌다고 상상해 보세요. 그때의 평범한 하루는 아침부터 밤까지 어떤 모습인가요?',
        isCore: true,
        fields: [{ id: 'ideal-day', blankLineCount: 9 }],
      },
      {
        number: 14,
        title: '살면서 가장 중요하게 여기는 것 세 가지는 무엇인가요? 올해 그것을 지키며 산 순간이 있었나요?',
        isCore: true,
        fields: [{ id: 'core-values', blankLineCount: 7 }],
      },
      {
        number: 15,
        title: '되고 싶은 내 모습 중에 "언젠가"라며 미뤄 둔 것은 무엇인가요? 이대로 두면 후회할 것 같나요?',
        isCore: false,
        fields: [{ id: 'postponed-self', blankLineCount: 5 }],
      },
    ],
  },
  {
    title: '4부. 2027년',
    minutes: 35,
    guide: '2부의 점수와 3부의 답을 다시 읽고 시작하세요.',
    questions: [
      {
        number: 16,
        title: '2027년을 한 단어로 정한다면 무엇인가요? 왜 그 단어인가요?',
        isCore: false,
        fields: [{ id: 'word-of-2027', blankLineCount: 3 }],
      },
      {
        number: 17,
        title:
          '2027년에 꼭 이루고 싶은 것을 최대 세 가지 적어 보세요. 남이 아닌 나에게 왜 중요한지도 함께 적어 주세요.',
        isCore: true,
        fields: GOAL_FIELDS,
      },
      {
        number: 18,
        title:
          '그중 가장 이루고 싶은 것 하나를 고르세요. 나를 가로막을 가장 큰 걸림돌은 무엇인가요? 그 상황이 오면 어떻게 할 건가요?',
        isCore: true,
        fields: [{ id: 'obstacle-plan', blankLineCount: 6 }],
      },
      {
        number: 19,
        title: '2027년에 줄이고 싶은 것은 무엇인가요? 그 자리를 무엇으로 채우고 싶나요?',
        isCore: false,
        fields: [{ id: 'replace-habit', blankLineCount: 4 }],
      },
      {
        number: 20,
        title: '1월 첫 주에 할 가장 작은 행동은 무엇인가요? 언제, 어디서 할 건가요?',
        isCore: true,
        fields: [{ id: 'first-action', blankLineCount: 3 }],
      },
    ],
  },
];
