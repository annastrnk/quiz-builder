import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listQuizzes, deleteQuiz } from '../services/api';

type QuizSummary = {
  id: number;
  title: string;
  questionCount: number;
};

export default function QuizList() {
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);

  async function load() {
    const data = await listQuizzes();
    setQuizzes(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: number) {
    if (!window.confirm('Delete this quiz?')) return;
    await deleteQuiz(id);
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>Quizzes</h1>
      <Link to="/create">Create new quiz</Link>
      <ul>
        {quizzes.map((q) => (
          <li key={q.id} style={{ margin: '12px 0' }}>
            <Link to={`/quizzes/${q.id}`}>{q.title}</Link> — {q.questionCount}{' '}
            questions
            <button
              onClick={() => handleDelete(q.id)}
              style={{ marginLeft: 12 }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
