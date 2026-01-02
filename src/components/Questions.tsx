import React, { useEffect, useState } from 'react';
import { Edit3, Trash2, Plus } from 'lucide-react';

interface Question {
  id: number;
  title: string;
  description: string;
  fields: number;
  lastModified: string;
}

interface QuestionsProps {
  onEditQuestion: (id: string) => void;
}

const Questions: React.FC<QuestionsProps> = ({ onEditQuestion }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch questions from backend
  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/questions');
      if (!res.ok) throw new Error('Failed to fetch questions');
      const data = await res.json();
      setQuestions(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  // Add a new question
  const handleAddQuestion = async () => {
    const title = prompt('Enter question title:');
    if (!title) return;
    const description = prompt('Enter description:') || '';
    const fields = +(prompt('Enter number of fields:', '3') || 3);

    try {
      const res = await fetch('http://localhost:5000/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, fields }),
      });
      if (res.ok) fetchQuestions();
      else alert('Failed to add question');
    } catch (error) {
      console.error(error);
    }
  };

  // Edit existing question
  const handleEditQuestion = async (question: Question) => {
    const title = prompt('Edit question title:', question.title);
    if (title === null) return;
    const description = prompt('Edit description:', question.description) || '';
    const fields = +(prompt('Edit number of fields:', String(question.fields)) || question.fields);

    try {
      const res = await fetch(`http://localhost:5000/questions/${question.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          fields,
          lastModified: new Date().toISOString(),
        }),
      });
      if (res.ok) fetchQuestions();
      else alert('Failed to update question');
    } catch (error) {
      console.error(error);
    }
  };

  // Delete a question
  const handleDeleteQuestion = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      const res = await fetch(`http://localhost:5000/questions/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) fetchQuestions();
      else alert('Failed to delete question');
    } catch (error) {
      console.error(error);
    }
  };

  // Navigate to flow editor using prop
  const handleEditFlow = (id: number) => {
    onEditQuestion(String(id));
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Questions</h1>
          <p className="text-gray-600">Manage your form questions and structures.</p>
        </div>
        <button
          onClick={handleAddQuestion}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2 font-medium shadow-sm"
        >
          <Plus size={20} />
          New Question
        </button>
      </div>

      {loading ? (
        <div className="text-center text-gray-500">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {questions.map((question) => (
            <div
              key={question.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 hover:scale-105"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{question.title}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditQuestion(question)}
                    className="p-2 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                    title="Edit Question"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteQuestion(question.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    title="Delete Question"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4">{question.description}</p>
              <div className="flex justify-between items-center text-sm mb-4">
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                  {question.fields} fields
                </span>
                <span className="text-gray-500">
                  {new Date(question.lastModified).toLocaleDateString()}
                </span>
              </div>

              <button
                onClick={() => handleEditFlow(question.id)}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
                title="Edit Flow"
              >
                Edit Flow
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Questions;
