import GameSaving from '../GameSaving';
import GameSavingLoader from '../GameSavingLoader';
import * as reader from '../reader';
import * as parser from '../parser';

afterEach(() => {
  jest.restoreAllMocks();
});

test('загружает сохранение из буфера и создаёт экземпляр GameSaving', async () => {
  const saving = await GameSavingLoader.load();
  expect(saving).toBeInstanceOf(GameSaving);
  expect(saving).toEqual({
    id: 9,
    created: 1546300800,
    userInfo: { id: 1, name: 'Hitman', level: 10, points: 2000 },
  });
});

test('использует данные, которые вернул read', async () => {
  const data = {
    id: 15,
    created: 1700000000,
    userInfo: { id: 4, name: 'Алёна', level: 3, points: 75 },
  };
  const buffer = Uint16Array.from(JSON.stringify(data), (char) => char.charCodeAt(0)).buffer;
  jest.spyOn(reader, 'default').mockResolvedValue(buffer);

  await expect(GameSavingLoader.load()).resolves.toEqual(data);
});

test('передаёт ошибку чтения вызывающему коду', async () => {
  const error = new Error('Не удалось прочитать сохранение');
  jest.spyOn(reader, 'default').mockRejectedValue(error);
  const decode = jest.spyOn(parser, 'default');

  await expect(GameSavingLoader.load()).rejects.toBe(error);
  expect(decode).not.toHaveBeenCalled();
});

test('отклоняет промис, если файл содержит некорректный JSON', async () => {
  jest.spyOn(reader, 'default').mockResolvedValue(new ArrayBuffer(0));
  await expect(GameSavingLoader.load()).rejects.toThrow(SyntaxError);
});
