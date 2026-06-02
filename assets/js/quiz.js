export function scoreToPersonas(answers) {
  const counts = {};
  for (const ch of answers) counts[ch] = (counts[ch] || 0) + 1;
  const max = Math.max(...Object.values(counts));
  return Object.keys(counts)
    .filter((k) => counts[k] === max)
    .sort();
}
