import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import InputScreen from './components/InputScreen';
import SummaryScreen from './components/SummaryScreen';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<InputScreen />} />
          <Route path="/summary" element={<SummaryScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;