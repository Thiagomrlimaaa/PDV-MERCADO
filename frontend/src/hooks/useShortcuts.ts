import { useEffect } from 'react';

export interface ShortcutHandlers {
  onF2_Pix?: () => void;
  onF3_Debit?: () => void;
  onF4_Credit?: () => void;
  onF5_Cash?: () => void;
  onF8_CancelItem?: () => void;
  onF10_Finish?: () => void;
  onEscape?: () => void;
}

export function useShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case 'F2':
          e.preventDefault();
          handlers.onF2_Pix?.();
          break;
        case 'F3':
          e.preventDefault();
          handlers.onF3_Debit?.();
          break;
        case 'F4':
          e.preventDefault();
          handlers.onF4_Credit?.();
          break;
        case 'F5':
          e.preventDefault();
          handlers.onF5_Cash?.();
          break;
        case 'F8':
          e.preventDefault();
          handlers.onF8_CancelItem?.();
          break;
        case 'F10':
          e.preventDefault();
          handlers.onF10_Finish?.();
          break;
        case 'Escape':
          handlers.onEscape?.();
          break;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
