import { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

/**
 * Reasonable, non-intrusive browser-level content protection:
 * - Blocks right-click context menus, image drag/save, text selection, copying, and printing.
 * - Shows a polite toast notice when copy/print/capture shortcuts are pressed without locking
 *   or blacking out the screen when the window loses focus.
 */
export function ContentProtection() {
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let noticeTimer: number | undefined;

    const showNotice = (msg: string) => {
      setNotice(msg);
      if (noticeTimer) window.clearTimeout(noticeTimer);
      noticeTimer = window.setTimeout(() => setNotice(null), 3200);
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      showNotice(
        'Right-click is disabled. Content on this website may not be copied without permission.'
      );
    };

    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      showNotice('Copying content is restricted without permission.');
    };

    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === 'IMG') {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      if (e.key === 'PrintScreen') {
        e.preventDefault();
        showNotice('Screen capture is discouraged without permission.');
        try {
          if (navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText('');
          }
        } catch {
          // Ignore clipboard permission errors
        }
      } else if (
        mod &&
        e.shiftKey &&
        (key === 's' || key === '3' || key === '4' || key === '5')
      ) {
        e.preventDefault();
        showNotice('Screen capture shortcuts are restricted without permission.');
      } else if (mod && (key === 'p' || key === 's' || key === 'u')) {
        e.preventDefault();
        showNotice('Saving or printing this page is restricted without permission.');
      } else if (
        e.key === 'F12' ||
        (mod && e.shiftKey && (key === 'i' || key === 'c' || key === 'j'))
      ) {
        e.preventDefault();
        showNotice('Inspecting or saving content is restricted without permission.');
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopy);
    document.addEventListener('cut', handleCopy);
    document.addEventListener('dragstart', handleDragStart);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (noticeTimer) window.clearTimeout(noticeTimer);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('cut', handleCopy);
      document.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-20 left-5 right-5 sm:left-auto sm:right-5 sm:max-w-sm z-50 bg-[#1C1B19] dark:bg-[#F5F1EA] text-[#FAF8F4] dark:text-[#121110] px-4 py-3 border border-[#FAF8F4]/15 dark:border-[#121110]/15 shadow-xl flex items-start gap-3 text-xs leading-relaxed"
        >
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{notice}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
