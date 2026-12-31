import { QUESTION_PARTS } from '../_constants/questions';
import type { Answers } from '../_hooks/useSavedAnswers';

export function formatAnswersAsMarkdown(answers: Answers) {
  const parts = QUESTION_PARTS.map(({ title, questions }) => {
    const questionTexts = questions.map(({ number, title, fields }) => {
      const fieldTexts = fields.map(({ id, label }) => {
        const answer = answers[id]?.trim() || '(비워 둠)';

        return label ? `**${label}**\n${answer}` : answer;
      });

      return [`### ${number}. ${title}`, ...fieldTexts].join('\n\n');
    });

    return [`## ${title}`, ...questionTexts].join('\n\n');
  });

  return ['# 2026년 회고', ...parts].join('\n\n') + '\n';
}
