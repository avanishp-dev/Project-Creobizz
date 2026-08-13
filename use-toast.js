export function toast({ title, description }) {
  if (typeof window !== 'undefined') {
    window.alert(`${title}\n${description}`);
  }
}
