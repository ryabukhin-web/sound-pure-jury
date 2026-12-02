import { Navigate, useLocation } from 'react-router-dom'
import { useAuth  } from "../hooks/useAuth";
import AppLogo from "../components/layout/AppLogo";
import AppTitle from "../components/layout/AppTitle";
import AppForm from "../components/layout/AppForm";
import AppYearPanel from "../components/layout/AppYearPanel";
import AppBack from "../components/layout/AppBack";

const LoginPage = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? '/voting';

  if(isLoading) return <div className="login__loading">Проверка сессии...</div>;
  if(isAuthenticated) return <Navigate to={from} replace />;

  return (
    <div className="login">
      <div className="main">
        <div className="main__wrapper">
          <div className="login__logo">
            <AppLogo className="logo_center" />
          </div>
          <div className="login__title">
            <AppTitle className="title_center">Вход для жюри</AppTitle>
          </div>
          <div className="login__form">
            <AppForm />
          </div>
        </div>
      </div>
      <AppYearPanel />
      <AppBack className="back_center" />
    </div>
  );
};

export default LoginPage;
