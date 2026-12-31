import { useEffect, useState } from 'react';

const STORAGE_KEY = 'retrospect-2026';

export type Answers = Record<string, string>;
export type SaveStatus = 'loading' | 'ready' | 'saved' | 'failed';

export function useSavedAnswers() {
  const [answers, setAnswers] = useState<Answers>({});
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('loading');

  useEffect(() => {
    function loadAnswers() {
      try {
        setAnswers(readAnswers());
        setSaveStatus('ready');
      } catch {
        setSaveStatus('failed');
      }
    }

    // 다른 탭에서 쓴 답변을 이 탭의 옛 답변으로 덮어쓰지 않도록 맞춘다.
    function handleStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY) loadAnswers();
    }

    loadAnswers();
    window.addEventListener('storage', handleStorage);

    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  function changeAnswer(fieldId: string, value: string) {
    const nextAnswers = { ...answers, [fieldId]: value };
    setAnswers(nextAnswers);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextAnswers));
      setSaveStatus('saved');
    } catch {
      setSaveStatus('failed');
    }
  }

  return { answers, saveStatus, changeAnswer };
}

function readAnswers(): Answers {
  const savedAnswers = window.localStorage.getItem(STORAGE_KEY);

  return savedAnswers ? JSON.parse(savedAnswers) : {};
}
