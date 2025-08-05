function process(callback: (x: number) => void) {
  callback(42);
}

process((num) => console.log(num)); // 42
