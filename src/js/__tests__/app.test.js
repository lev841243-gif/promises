afterEach(() => {
  jest.restoreAllMocks();
});

test('выводит загруженное сохранение в консоль', async () => {
  const saving = { id: 9 };
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});

  await jest.isolateModulesAsync(async () => {
    const { default: GameSavingLoader } = await import('../GameSavingLoader');
    jest.spyOn(GameSavingLoader, 'load').mockResolvedValue(saving);
    await import('../../index');
  });

  expect(log).toHaveBeenCalledWith(saving);
});

test('сообщает об ошибке загрузки', async () => {
  const error = new Error('Сохранение недоступно');
  const report = jest.spyOn(console, 'error').mockImplementation(() => {});

  await jest.isolateModulesAsync(async () => {
    const { default: GameSavingLoader } = await import('../GameSavingLoader');
    jest.spyOn(GameSavingLoader, 'load').mockRejectedValue(error);
    await import('../../index');
  });

  expect(report).toHaveBeenCalledWith('Не удалось загрузить сохранение:', error);
});
