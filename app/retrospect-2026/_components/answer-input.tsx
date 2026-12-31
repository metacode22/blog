import type { AnswerField } from '../_constants/questions';

const TEXT_CLASS_NAME = 'col-start-1 row-start-1 w-full whitespace-pre-wrap break-words p-3 text-base leading-7';

export function AnswerInput({
  field,
  questionTitleId,
  value,
  readOnly,
  onChange,
}: {
  field: AnswerField;
  questionTitleId: string;
  value: string;
  readOnly: boolean;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
}) {
  const labelId = `${field.id}-label`;

  return (
    <div className='flex items-start gap-3'>
      {field.label && (
        <span
          id={labelId}
          className='answer-label w-9 shrink-0 pt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400'>
          {field.label}
        </span>
      )}
      <div className='grid min-w-0 flex-1'>
        {/* 같은 글을 뒤에 깔아 입력칸 높이를 늘리고, 인쇄할 때는 입력칸 대신 보여 준다. */}
        <div aria-hidden className={`answer-text invisible border border-transparent ${TEXT_CLASS_NAME}`}>
          {`${value}\n`}
        </div>
        <textarea
          id={field.id}
          aria-labelledby={field.label ? `${questionTitleId} ${labelId}` : questionTitleId}
          className={`answer-input resize-none overflow-hidden rounded-md border border-neutral-300 bg-transparent dark:border-neutral-700 ${TEXT_CLASS_NAME}`}
          rows={1}
          value={value}
          readOnly={readOnly}
          onChange={onChange}
        />
        <div aria-hidden className='blank-lines hidden'>
          {Array.from({ length: field.blankLineCount }, (_, index) => (
            <div key={index} className='blank-line' />
          ))}
        </div>
      </div>
    </div>
  );
}
