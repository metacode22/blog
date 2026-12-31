import './print.css';

import type { Metadata } from 'next';

import { Questionnaire } from './_components/questionnaire';

export const metadata: Metadata = {
  title: '2026년 회고 질문지',
  description: '2026년을 돌아보고, 앞으로의 인생과 2027년을 그려 보는 질문 20개입니다.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function Retrospect2026Page() {
  return <Questionnaire />;
}
