import { useForm, FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { createQuiz } from '../services/api';
import { QuestionEditor } from '../components/QustionEditor';
import { QuizForm } from '../types';

export default function Create() {
  const methods = useForm<QuizForm>({ defaultValues: { title: '', questions: [] } });
  const navigate = useNavigate();

  const onSubmit = async (data: QuizForm) => {
    const questions = data.questions.map((q) => {
      let meta: any = {};
      if (q.type === 'input') meta = { correct: q.metaRaw };
      else if (q.type === 'boolean') meta = { correct: q.metaRaw === 'true' };
      else if (q.type === 'checkbox') {
        const options: string[] = q.metaRaw.options || [];
        const correctIndexes: number[] = [];
        (q.metaRaw.correctIndexes || []).forEach((v: boolean, i: number) => { if (v) correctIndexes.push(i); });
        meta = { options, correctIndexes };
      }
      return { type: q.type, prompt: q.prompt, meta };
    });

    await createQuiz({ title: data.title, questions });
    navigate('/quizzes');
  };

  return (
    <main style={{ maxWidth: 800, margin: '20px auto', padding: 16 }}>
      <h1>Create Quiz</h1>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <label style={{ display: 'block', marginBottom: 8 }}>
            Quiz Title:
            <input {...methods.register('title')} style={{ width: '100%', padding: 6, borderRadius: 4, border: '1px solid #ccc', marginTop: 4 }} />
          </label>

          <QuestionEditor />

          <button type="submit" style={{ ...buttonStyle, marginTop: 12 }}>Save Quiz</button>
        </form>
      </FormProvider>
    </main>
  );
}

const buttonStyle = {
  background: '#2ecc71',
  color: '#fff',
  border: 'none',
  padding: '12px 20px',
  borderRadius: 6,
  cursor: 'pointer',
  fontWeight: 500,
};
