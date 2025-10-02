import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import QuizList from "./pages/QuizList";
import QuizDetail from "./pages/Quizdetails";
import Create from "./pages/Create";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/quizzes">Quizzes</Link> | <Link to="/create">Create</Link>
      </nav>
      <Routes>
        <Route path="/" element={<QuizList />} />
        <Route path="/quizzes" element={<QuizList />} />
        <Route path="/quizzes/:id" element={<QuizDetail />} />
        <Route path="/create" element={<Create />} />
      </Routes>
    </div>
  );
}

export default App;
