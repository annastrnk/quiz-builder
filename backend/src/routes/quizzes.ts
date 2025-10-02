import express from "express";
import { prisma } from "../prizmaClient";

const router = express.Router();

interface QuestionOut {
  id: number;
  quizId: number;
  order: number;
  type: string;
  prompt: string;
  meta: any;
}

router.post("/", async (req, res) => {
  try {
    const { title, questions } = req.body;
    if (!title || !Array.isArray(questions)) {
      return res.status(400).json({ error: "Invalid payload" });
    }

    const created = await prisma.quiz.create({
      data: {
        title,
        questions: {
          create: questions.map((q: any, idx: number) => ({
            order: idx,
            type: q.type,
            prompt: q.prompt,
            meta: JSON.stringify(q.meta || {}),
          })),
        },
      },
      include: { questions: true },
    });

    const parsed = {
      ...created,
      questions: created.questions.map(
        (q: {
          id: number;
          quizId: number;
          order: number;
          type: string;
          prompt: string;
          meta: string;
        }) => ({
          ...q,
          meta: JSON.parse(q.meta),
        })
      ) as QuestionOut[],
    };

    res.status(201).json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/", async (_req, res) => {
  const quizzes = await prisma.quiz.findMany({
    select: {
      id: true,
      title: true,
      _count: { select: { questions: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  res.json(
    quizzes.map(
      (q: { id: number; title: string; _count: { questions: number } }) => ({
        id: q.id,
        title: q.title,
        questionCount: q._count.questions,
      })
    )
  );
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const quiz = await prisma.quiz.findUnique({
    where: { id },
    include: { questions: { orderBy: { order: "asc" } } },
  });

  if (!quiz) return res.status(404).json({ error: "Not found" });

  const parsedQuiz = {
    ...quiz,
    questions: quiz.questions.map(
      (q: {
        id: number;
        quizId: number;
        order: number;
        type: string;
        prompt: string;
        meta: string;
      }) => ({
        ...q,
        meta: JSON.parse(q.meta),
      })
    ) as QuestionOut[],
  };

  res.json(parsedQuiz);
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    await prisma.quiz.delete({ where: { id } });
    res.json({ ok: true });
  } catch {
    res.status(404).json({ error: "Not found or already deleted" });
  }
});

export default router;
