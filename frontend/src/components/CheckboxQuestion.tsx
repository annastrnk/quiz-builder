interface CheckboxQuestionProps {
    options: string[];
    selected: number[];
    onChange: (idx: number) => void;
    submitted?: boolean;
  }
  
  export default function CheckboxQuestion({ options, selected, onChange, submitted }: CheckboxQuestionProps) {
    return (
      <div>
        {options.map((opt, idx) => (
          <label key={idx} style={{ display: "block", marginBottom: 4 }}>
            <input
              type="checkbox"
              checked={selected.includes(idx)}
              disabled={submitted}
              onChange={() => onChange(idx)}
            /> {opt}
          </label>
        ))}
      </div>
    );
  }
  