import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { QuizForm } from "../types";

interface CheckboxOptionsProps {
  questionIndex: number;
}

export default function CheckboxOptions({ questionIndex }: CheckboxOptionsProps) {
  const { control, register, setValue } = useFormContext<QuizForm>();


  const { fields: optionFields, append: appendOption, remove: removeOption } = useFieldArray({
    control,
    name: `questions.${questionIndex}.metaRaw.options`,
  });


  const correctIndexes = useWatch({
    control,
    name: `questions.${questionIndex}.metaRaw.correctIndexes`,
  }) as number[] | undefined;

  const addOption = () => {
    appendOption("");
  
    setValue(
      `questions.${questionIndex}.metaRaw.correctIndexes`,
      correctIndexes || []
    );
  };

  const removeOptionAt = (idx: number) => {

    removeOption(idx);

    if (correctIndexes) {
      setValue(
        `questions.${questionIndex}.metaRaw.correctIndexes`,
        correctIndexes.filter((i) => i !== idx).map((i) => (i > idx ? i - 1 : i))
      );
    }
  };

  const handleCorrectChange = (optIdx: number, checked: boolean) => {
    const current = correctIndexes || [];
    let updated: number[];
    if (checked) {
      updated = [...current, optIdx];
    } else {
      updated = current.filter((i) => i !== optIdx);
    }
    setValue(`questions.${questionIndex}.metaRaw.correctIndexes`, updated);
  };

  return (
    <div style={{ marginBottom: 8 }}>
      {optionFields.map((f, idx) => {
        const isChecked = correctIndexes?.includes(idx) || false;
        return (
          <div key={f.id} style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
            <input
              {...register(`questions.${questionIndex}.metaRaw.options.${idx}` as const)}
              placeholder={`Option ${idx + 1}`}
              style={{ flex: 1, padding: 6, borderRadius: 4, border: "1px solid #ccc" }}
            />
            <label style={{ marginLeft: 8 }}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={(e) => handleCorrectChange(idx, e.target.checked)}
              />{" "}
              Correct
            </label>
            <button
              type="button"
              onClick={() => removeOptionAt(idx)}
              style={{
                marginLeft: 8,
                background: "#e74c3c",
                color: "#fff",
                border: "none",
                padding: "4px 8px",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              X
            </button>
          </div>
        );
      })}
      <button
        type="button"
        onClick={addOption}
        style={{
          background: "#3498db",
          color: "#fff",
          border: "none",
          padding: "6px 12px",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        + Add Option
      </button>
    </div>
  );
}
