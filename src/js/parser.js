export default function json(buffer) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // На этом этапе восстанавливаем текст. Разбор JSON выполняет загрузчик.
      const text = String.fromCharCode(...new Uint16Array(buffer));
      resolve(text);
    }, 500);
  });
}
