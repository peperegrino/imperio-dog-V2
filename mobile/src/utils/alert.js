
let listener = null;
let queue = [];

export function subscribeDialogs(callback) {
  listener = callback;
  callback(queue[0] || null);

  return () => {
    listener = null;
    queue.forEach(item => item.resolve(false));
    queue = [];
  };
}

function enqueue(title, message, confirm, confirmLabel) {
  return new Promise(resolve => {
    queue.push({ title, message, confirm, confirmLabel, resolve });
    listener?.(queue[0]);
  });
}

export function closeDialog(result) {
  const current = queue.shift();
  current?.resolve(result);
  listener?.(queue[0] || null);
}

export function showAlert(title, message) {
  void enqueue(title, message, false, 'OK');
}

export function showConfirm(title, message, confirmLabel = 'Confirmar') {
  return enqueue(title, message, true, confirmLabel);
}
