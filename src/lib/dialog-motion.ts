// Keep the native modal, focus trap and backdrop until its CSS exit finishes.
export async function dismiss(dialog: HTMLDialogElement | null) {
  if (!dialog?.open || dialog.dataset.closing) return;
  dialog.dataset.closing = "true";
  await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
  delete dialog.dataset.closing;
  dialog.close();
}
