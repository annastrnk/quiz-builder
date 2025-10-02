import { Question } from "../types";
import CheckboxOptions from "./CheckboxOptions";
import CheckboxQuestion from "./CheckboxQuestion";
import CorrectAnswer from "./CorrectAnswer";

type Props = {
  question: Question;
  index: number;
  answer: any;
  onChange: (qIdx: number, value: any) => void;
  submitted: boolean;
};

export default function QuestionItem({ question: q, index: idx, answer, onChange, submitted }: Props) {
  const handleCheckboxChange = (optIdx: number) => {
    const current: number[] = answer || [];
    const updated = current.includes(optIdx) ? current.filter(i => i !== optIdx) : [...current, optIdx];
    onChange(idx, updated);
  };

  const isCorrect = () => {
    if (!answer) return false;
    if (q.type === "input") return answer === q.meta.correct;
    if (q.type === "boolean") return (answer === "true") === q.meta.correct;
    if (q.type === "checkbox") return q.meta.correctIndexes.sort().join(",") === (answer || []).sort().join(",");
    return false;
  };

  return (
    <div style={{
      border: "1px solid #ddd",
      padding: 12,
      borderRadius: 8,
      marginBottom: 12,
      backgroundColor: submitted && !isCorrect() ? "#ffe6e6" : "#fafafa",
    }}>
      <p style={{ fontWeight: 500 }}>Question: {q.prompt}</p>

      {q.type === "input" && (
        <input
          type="text"
          value={answer || ""}
          onChange={e => onChange(idx, e.target.value)}
          disabled={submitted}
          style={{ width: "100%", padding: 6, borderRadius: 4, border: "1px solid #ccc" }}
        />
      )}

      {q.type === "boolean" && ["true", "false"].map(val => (
        <label key={val} style={{ marginRight: 12 }}>
          <input
            type="radio"
            name={`question-${idx}`}
            value={val}
            checked={answer === val}
            onChange={e => onChange(idx, e.target.value)}
            disabled={submitted}
          /> {val === "true" ? "True" : "False"}
        </label>
      ))}

    {q.type === "checkbox" && (
        <CheckboxQuestion
          options={q.meta.options}
          selected={answer || []}
          onChange={handleCheckboxChange}
          submitted={submitted}
        />
      )} 

      {submitted && <CorrectAnswer question={q} />}
      {submitted && <p style={{ fontWeight: 500 }}>{isCorrect() ? "✅ Correct" : "❌ Incorrect"}</p>}
    </div>
  );
}
