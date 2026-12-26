// Pure list shuffle; independent of IQ bank, reward, storage and browser state.
export function aralashtir<T>(royxat: readonly T[], tasodif = Math.random): T[] {
  const nusxa = [...royxat];
  for (let i = nusxa.length - 1; i > 0; i--) {
    const j = Math.floor(tasodif() * (i + 1));
    [nusxa[i], nusxa[j]] = [nusxa[j], nusxa[i]];
  }
  return nusxa;
}
