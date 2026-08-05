/** Modal açıldığında body scroll kilidi */
import { useEffect } from 'react';

export function useModalBodyLock(open) {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('modal-open');
    };
  }, [open]);
}
