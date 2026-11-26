export default function json(buffer) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const text = String.fromCharCode(...new Uint16Array(buffer));
      resolve(text);
    }, 500);
  });
}
