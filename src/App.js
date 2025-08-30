import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home/Home';
import LoginForm from './components/LoginForm/LoginForm';
import RegisterForm from './components/RegisterForm/RegisterForm';
import Menu from './components/Menu/Menu';

function App() {
  return (
    <>
      
      <BrowserRouter>
        <div className="App">
          <Routes>
            <Route index element={<Home />} />
            <Route path="Login" element={<LoginForm />} />
            <Route path="Register" element={<RegisterForm />} />
          </Routes>
        </div>
        
      </BrowserRouter>
    </>
  );
}

export default App;
