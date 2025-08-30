import './RegisterForm.css';
import { useState, useEffect } from 'react';
import { loginUser, clearError } from '../../redux/slices/authSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';

const RegisterForm = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVerify, setpasswordVerify] = useState('');

  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  useEffect(() => {
    // Очищаем ошибки при размонтировании
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ login, password, passwordVerify }));
  };

  if (isAuthenticated) {
    return <div>Вы успешно вошли!</div>;
  }

  return (
    <div className="signin-container">
      <h2 className="signin-title">Регистрация</h2>
      <form className="main">
        <div>
          {error && <div className="error">{error}</div>}
          <input
            type="text"
            id="login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            placeholder="login"
            required
          ></input>
        </div>
        <div>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            required
          ></input>
        </div>
        <div>
          <input
            type="password"
            id="repassword"
            value={passwordVerify}
            onChange={(e) => setpasswordVerify(e.target.value)}
            placeholder="password again"
            required
          ></input>
        </div>
        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  );
};

export default RegisterForm;
