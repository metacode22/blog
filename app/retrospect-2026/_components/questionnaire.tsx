'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';

import { QUESTION_PARTS } from '../_constants/questions';
import { type SaveStatus, useSavedAnswers } from '../_hooks/useSavedAnswers';
import { formatAnswersAsMarkdown } from '../_utils/format-answers';
import { AnswerInput } from './answer-input';

type PrintMode = 'blank' | 'answers';

const SAVE_STATUS_MESSAGE: Record<SaveStatus, string> = {
  loading: '답변을 불러오는 중',
  ready: '쓰는 대로 자동 저장됩니다',
  saved: '저장됨',
  failed: '저장하지 못했습니다. 창을 닫기 전에 맨 아래에서 답변을 복사해 두세요.',
};

const BUTTON_CLASS_NAME =
  'min-h-[44px] rounded-md border border-neutral-300 px-4 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800';

export function Questionnaire() {
  const { answers, saveStatus, changeAnswer } = useSavedAnswers();
  const [printMode, setPrintMode] = useState<PrintMode>('answers');
  const [copyMessage, setCopyMessage] = useState('');

  function handlePrint(mode: PrintMode) {
    // 인쇄 창은 열리는 순간의 화면을 찍으므로 먼저 화면에 반영한다.
    flushSync(() => setPrintMode(mode));
    window.print();
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formatAnswersAsMarkdown(answers));
      setCopyMessage('복사했습니다. 메모장이나 노션에 붙여 넣어 보관하세요.');
    } catch {
      setCopyMessage('복사하지 못했습니다. 파일로 저장해 주세요.');
    }
  }

  return (
    <article className='retrospect break-keep pb-24' data-print-mode={printMode}>
      <h1 className='text-2xl font-bold'>2026년 회고</h1>
      <p className='mt-4 leading-7'>
        올해를 돌아보고, 앞으로의 인생과 2027년을 그려 보는 질문 20개입니다. 전부 하면 2~3시간쯤 걸립니다. 부마다 쉬어
        가도 되고, 답하기 싫은 질문은 비워 두어도 됩니다. 시간이 없다면 ★ 표시가 있는 10개만 답해 보세요.
      </p>

      <section className='screen-only mt-6 rounded-md bg-neutral-100 p-4 text-sm leading-6 dark:bg-neutral-800'>
        <ul className='list-disc space-y-1 pl-4'>
          <li>답변은 지금 쓰는 기기의 이 브라우저에만 저장됩니다. 다른 사람은 볼 수 없습니다.</li>
          <li>스마트폰에서는 카카오톡 안에서 열지 말고 Safari나 Chrome으로 열어 주세요.</li>
          <li>시크릿 모드에서는 창을 닫으면 답변이 사라집니다.</li>
          <li>다 쓰면 맨 아래에서 답변을 복사하거나 파일로 저장해 두세요.</li>
        </ul>
        <div className='mt-4 flex flex-wrap items-center gap-3'>
          <span>종이에 쓰고 싶다면</span>
          <button type='button' className={BUTTON_CLASS_NAME} onClick={() => handlePrint('blank')}>
            빈 질문지 인쇄
          </button>
        </div>
      </section>

      <p
        role='status'
        className={`screen-only sticky top-0 z-10 mt-6 bg-white py-3 text-sm dark:bg-[#111010] ${
          saveStatus === 'failed' ? 'text-red-600 dark:text-red-400' : 'text-neutral-500 dark:text-neutral-400'
        }`}>
        {SAVE_STATUS_MESSAGE[saveStatus]}
      </p>

      {QUESTION_PARTS.map((part) => (
        <section key={part.title} className='mt-10'>
          <header className='part-header'>
            <h2 className='text-xl font-bold'>{part.title}</h2>
            <p className='mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400'>
              약 {part.minutes}분{part.guide && ` · ${part.guide}`}
            </p>
          </header>
          {part.questions.map((question) => {
            const titleId = `question-${question.number}`;

            return (
              <section key={question.number} className='question mt-10'>
                <h3 id={titleId} className='font-medium leading-7'>
                  {question.number}. {question.isCore && '★ '}
                  {question.title}
                </h3>
                <div className='mt-3 space-y-3'>
                  {question.fields.map((field) => (
                    <AnswerInput
                      key={field.id}
                      field={field}
                      questionTitleId={titleId}
                      value={answers[field.id] ?? ''}
                      readOnly={saveStatus === 'loading'}
                      onChange={(event) => changeAnswer(field.id, event.target.value)}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </section>
      ))}

      <section className='screen-only mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800'>
        <h2 className='text-xl font-bold'>다 쓰셨다면</h2>
        <p className='mt-2 leading-7'>브라우저 기록을 지우면 답변도 사라집니다. 따로 보관해 두세요.</p>
        <div className='mt-4 flex flex-wrap gap-3'>
          <button type='button' className={BUTTON_CLASS_NAME} onClick={handleCopy}>
            답변 복사
          </button>
          <button
            type='button'
            className={BUTTON_CLASS_NAME}
            onClick={() => downloadMarkdown(formatAnswersAsMarkdown(answers))}>
            파일로 저장
          </button>
          <button type='button' className={BUTTON_CLASS_NAME} onClick={() => handlePrint('answers')}>
            내 답변 인쇄
          </button>
        </div>
        <p role='status' className='mt-3 min-h-[24px] text-sm'>
          {copyMessage}
        </p>
      </section>
    </article>
  );
}

function downloadMarkdown(content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = '2026년-회고.md';
  link.click();
  // 바로 해제하면 일부 모바일 브라우저에서 저장이 끊긴다.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
