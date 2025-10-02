import { Question } from "../types";

type Props = { question: Question };

export default function CorrectAnswer({ question: q }: Props) {
  if (q.type === "input") return <p style={{ color: "green", marginTop: 4 }}>Correct Answer: {q.meta.correct}</p>;
  if (q.type === "boolean") return <p style={{ color: "green", marginTop: 4 }}>Correct Answer: {q.meta.correct ? "True" : "False"}</p>;
  if (q.type === "checkbox") return (
    <p style={{ color: "green", marginTop: 4 }}>
      Correct Options: {q.meta.correctIndexes.map((i: number) => q.meta.options[i]).join(", ")}
    </p>
  );
  return null;
}
