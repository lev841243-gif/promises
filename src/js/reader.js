export default function read() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const content = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';

      // Имитируем содержимое файла: каждая кодовая единица UTF-16 занимает два байта.
      const buffer = new ArrayBuffer(content.length * 2);
      const codes = new Uint16Array(buffer);
      for (let index = 0; index < content.length; index += 1) {
        codes[index] = content.charCodeAt(index);
      }
      resolve(buffer);
    }, 1000);
  });
}
