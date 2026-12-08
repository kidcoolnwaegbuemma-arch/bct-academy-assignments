export function timeMedian(label, fn, runs = 5) {
  const times = [];

  for (let r = 0; r < runs; r++) {
    const start = performance.now();
    fn();
    times.push(performance.now() - start);
  }

  times.sort((a, b) => a - b);
  const median = times[Math.floor(runs / 2)];

  console.log(
    `${label.padEnd(36)} median (${runs} runs): ${median.toFixed(2)} ms`,
  );

  return median;
}
