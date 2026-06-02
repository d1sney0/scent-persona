const VALID = /^[A-F]$/;

export function encodeAnswers(answers) {
  return `#r=${answers.join('')}`;
}

export function decodeAnswers(hash) {
  if (!hash.startsWith('#r=')) return null;
  const raw = hash.slice(3).toUpperCase().split('');
  if (raw.length !== 10) return null;
  if (!raw.every((c) => VALID.test(c))) return null;
  return raw;
}
