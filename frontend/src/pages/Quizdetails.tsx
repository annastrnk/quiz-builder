import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getQuiz } from "../services/api";
import { Quiz } from "../types";
import QuestionItem from "../components/QuestionItem";

export default function QuizDetail() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<any>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!id) return;

    async function fetchQuiz() {
      const q = await getQuiz(Number(id));
      const parsedQuiz = {
        ...q,
        questions: q.questions.map((question: any) => ({
          ...question,
          meta:
            typeof question.meta === "string"
              ? JSON.parse(question.meta)
              : question.meta,
        })),
      };
      console.log(
        "Questions:",
        parsedQuiz.questions.map((q:any) => ({
          type: q.type,
          prompt: q.prompt,
          meta: q.meta,
        }))
      );

      setQuiz(parsedQuiz);
    }

    fetchQuiz();
  }, [id]);

  if (!quiz) return <p>Loading...</p>;

  const handleChange = (qIdx: number, value: any) =>
    setAnswers({ ...answers, [qIdx]: value });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main style={{ maxWidth: 800, margin: "20px auto", padding: 16 }}>
      <h1>{quiz.title}</h1>
      <form onSubmit={handleSubmit}>
        {quiz.questions.map((q, idx) => (
          <QuestionItem
            key={idx}
            question={q}
            index={idx}
            answer={answers[idx]}
            onChange={handleChange}
            submitted={submitted}
          />
        ))}

        {!submitted && (
          <button
            type="submit"
            style={{
              background: "#2ecc71",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            Submit Answers
          </button>
        )}
      </form>
    </main>
  );
}
