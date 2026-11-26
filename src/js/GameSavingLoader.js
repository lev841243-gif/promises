import read from './reader';
import json from './parser';
import GameSaving from './GameSaving';

export default class GameSavingLoader {
  static load() {
    // Возвращаем всю цепочку, чтобы вызывающий код получил сохранение или ошибку.
    return read()
      .then(json)
      .then((text) => new GameSaving(JSON.parse(text)));
  }
}
