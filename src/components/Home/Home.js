import { NavLink } from 'react-router-dom';

const Menu = () => {
  return (
    <nav>
      <NavLink to="/">Главная</NavLink>
      <NavLink to="/login">Вход</NavLink>
      <NavLink to="/register">Регистрация</NavLink>
    </nav>
  );
};

export default Menu;
