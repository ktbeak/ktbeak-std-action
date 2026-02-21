'use client';

import { useState } from 'react';
import { StudentAction } from '@/lib/gasService';

export default function Home() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<StudentAction[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      const result = await response.json();

      if (result.success) {
        setResults(result.data);
        setText(''); // 입력창 초기화
      } else {
        setError(result.message || '분석 중 오류가 발생했습니다.');
      }
    } catch (err) {
      setError('서버와 통신하는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-indigo-500/30">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(67,56,202,0.1),transparent_50%)] pointer-events-none" />

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-20 lg:py-32">
        {/* Header */}
        <div className="mb-16 text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-white to-neutral-400">
            AI 학생 행동 기록 시스템
          </h1>
          <p className="text-neutral-400 text-lg lg:text-xl max-w-2xl leading-relaxed">
            선생님의 자유로운 관찰 기록을 Gemini AI가 분석하여 핵심 행동 위주로 정리하고 구글 시트에 자동 기록합니다.
          </p>
        </div>

        {/* Input Section */}
        <section className="mb-12">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="예: 오늘 1번 김철수 학생은 수업 시간에 발표를 아주 잘했습니다. 반면 3번 이영희 학생은 창밖을 보며 멍하니 있었습니다."
                className="relative w-full h-40 p-6 bg-neutral-900 border border-neutral-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-neutral-200 placeholder-neutral-600 resize-none text-lg"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !text.trim()}
              className={`w-full lg:w-auto px-10 py-4 rounded-xl font-bold text-lg transition-all transform active:scale-95 ${loading
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-current" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  분석 및 기록 중...
                </span>
              ) : '기록하기'}
            </button>
          </form>
        </section>

        {/* Status / Results Section */}
        {(results || error) && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-indigo-500 rounded-full"></span>
              분석 결과 상세
            </h2>

            {error && (
              <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400">
                {error}
              </div>
            )}

            {results && (
              <div className="grid gap-4">
                {results.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:border-indigo-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-lg text-sm font-bold">
                        {item.번호}번
                      </span>
                      <span className="text-xl font-medium text-white">{item.이름}</span>
                    </div>
                    <p className="text-neutral-300 leading-relaxed text-lg">
                      {item.행동}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-center flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              모든 데이터가 구글 스프레드시트에 성공적으로 기록되었습니다.
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
