// client/src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Landing from './components/Landing';
import CreatePoll from './components/Teacher/CreatePoll';
import TeacherView from './components/Teacher/TeacherView';
import StudentName from './components/Student/StudentName';
import StudentView from './components/Student/StudentView';
import './index.css'; // Ensure this points to your main CSS file with Tailwind directives

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/teacher/create" element={<CreatePoll />} />
            <Route path="/teacher/view" element={<TeacherView />} />
            <Route path="/student/join" element={<StudentName />} />
            <Route path="/student/poll" element={<StudentView />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
