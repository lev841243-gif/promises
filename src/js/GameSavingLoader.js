import read from './reader';
import json from './parser';
import GameSaving from './GameSaving';

export default class GameSavingLoader {
  static load() {
    return read()
      .then(json)
      .then((text) => new GameSaving(JSON.parse(text)));
  }
}
