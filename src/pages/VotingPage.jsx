import { useParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout/AppLayout';

const VotingPage = () => {
  const { categoryId = 'opera' } = useParams();

  return (
    <AppLayout>
      <div className="main main_cabinet">
        <div className="main__wrapper">
          <div className="title-block">
            <h1 className="title">Отборочный этап голосования</h1>
            <div className="title-block__discription">
              * Можно выбрать не более 7 лучших релизов
            </div>
          </div>
          <p>Категория: <strong>{categoryId}</strong></p>
          <p>Здесь будет таблица релизов.</p>
        </div>
      </div>
    </AppLayout>
  );
};

export default VotingPage;
