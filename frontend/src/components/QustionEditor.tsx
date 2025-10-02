import { useFieldArray, useFormContext } from "react-hook-form";
import { QuizForm, Question } from "../types";



export function QuestionEditor() {
  const { control, register } = useFormContext<QuizForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const addQuestion = (type: Question["type"]) => {
    const defaultMeta =
      type === "checkbox" ? { options: [""], correctIndexes: [false] } : "";
    append({ type, prompt: "", metaRaw: defaultMeta });
  };

  return (
    <div>
      {fields.map((f, idx) => (
        <div
          key={f.id}
          style={{
            border: "1px solid #ddd",
            padding: 16,
            borderRadius: 8,
            marginBottom: 12,
          }}
        >
          <label style={{ display: "block", marginBottom: 4 }}>
            Question:
            <input
              {...register(`questions.${idx}.prompt` as const)}
              placeholder="Enter question"
              style={{
                width: "100%",
                padding: 6,
                marginTop: 4,
                borderRadius: 4,
                border: "1px solid #ccc",
              }}
            />
          </label>

          {/* <label style={{ display: "block", marginBottom: 8 }}>
            Type:
            <select
              {...register(`questions.${idx}.type` as const)}
              style={{ padding: 6, borderRadius: 4, marginLeft: 8 }}
            >
              <option value="input">Input</option>
              <option value="boolean">Boolean</option>
              <option value="checkbox">Checkbox</option>
            </select>
          </label> */}

          {f.type === "boolean" && (
            <div style={{ marginBottom: 8 }}>
              <label style={{ marginRight: 12 }}>
                <input
                  type="radio"
                  value="true"
                  {...register(`questions.${idx}.metaRaw` as const)}
                />{" "}
                True
              </label>
              <label>
                <input
                  type="radio"
                  value="false"
                  {...register(`questions.${idx}.metaRaw` as const)}
                />{" "}
                False
              </label>
            </div>
          )}

          {f.type === "input" && (
            <label style={{ display: "block", marginBottom: 8 }}>
              Answer:
              <input
                {...register(`questions.${idx}.metaRaw` as const)}
                placeholder="Correct answer"
                style={{
                  width: "100%",
                  padding: 6,
                  marginTop: 4,
                  borderRadius: 4,
                  border: "1px solid #ccc",
                }}
              />
            </label>
          )}

          {f.type === "checkbox" && <CheckboxOptions questionIndex={idx} />}

          <button
            type="button"
            onClick={() => remove(idx)}
            style={{
              marginTop: 6,
              background: "#e74c3c",
              color: "#fff",
              border: "none",
              padding: "6px 12px",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <div style={{ marginTop: 12 }}>
        <button
          type="button"
          onClick={() => addQuestion("input")}
          style={buttonStyle}
        >
          + Add Input
        </button>
        <button
          type="button"
          onClick={() => addQuestion("boolean")}
          style={buttonStyle}
        >
          + Add Boolean
        </button>
        <button
          type="button"
          onClick={() => addQuestion("checkbox")}
          style={buttonStyle}
        >
          + Add Checkbox
        </button>
      </div>
    </div>
  );

  function CheckboxOptions({ questionIndex }: { questionIndex: number }) {
    const {
      fields: optionFields,
      append: appendOption,
      remove: removeOption,
    } = useFieldArray({
      control,
      name: `questions.${questionIndex}.metaRaw.options`,
    });
    const {
      fields: correctFields,
      append: appendCorrect,
      remove: removeCorrect,
    } = useFieldArray({
      control,
      name: `questions.${questionIndex}.metaRaw.correctIndexes`,
    });

    const addOption = () => {
      appendOption("");
      appendCorrect(false);
    };
    const removeOptionAt = (idx: number) => {
      removeOption(idx);
      removeCorrect(idx);
    };

    return (
      <div style={{ marginBottom: 8 }}>
        {optionFields.map((f, idx) => (
          <div
            key={f.id}
            style={{ display: "flex", alignItems: "center", marginBottom: 4 }}
          >
            <input
              {...register(
                `questions.${questionIndex}.metaRaw.options.${idx}` as const
              )}
              placeholder={`Option ${idx + 1}`}
              style={{
                flex: 1,
                padding: 6,
                borderRadius: 4,
                border: "1px solid #ccc",
              }}
            />
            <label style={{ marginLeft: 8 }}>
              <input
                type="checkbox"
                {...register(
                  `questions.${questionIndex}.metaRaw.correctIndexes.${idx}` as const
                )}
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
        ))}
        <button
          type="button"
          onClick={addOption}
          style={{ ...buttonStyle, marginTop: 4 }}
        >
          + Add Option
        </button>
      </div>
    );
  }
}

const buttonStyle = {
  background: "#3498db",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: 4,
  cursor: "pointer",
  marginRight: 8,
};
