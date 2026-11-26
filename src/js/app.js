import GameSavingLoader from './GameSavingLoader';

GameSavingLoader.load().then(
  (saving) => console.log(saving),
  (error) => console.error('Не удалось загрузить сохранение:', error),
);
