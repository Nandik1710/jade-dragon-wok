export function createReceiptNumber() {
  const date = new Date();
  const day = date.toISOString().slice(2, 10).replaceAll('-', '');
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `JDW-${day}-${suffix}`;
}

export function getReadableDateTime() {
  const date = new Date();
  return {
    date: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    time: date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  };
}
