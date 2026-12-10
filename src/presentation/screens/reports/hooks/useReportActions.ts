import { useRef, useState } from 'react';
import type { ReportRepository } from '../../../../application/types/reportRepository';
import type { Report, ReportDraft, ReportType } from '../../../../domain/types/report';

export function useReportActions(repository: ReportRepository, reload: () => void) {
  const [draft, setDraft] = useState<ReportDraft>();
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; failed?: boolean }>();
  const writing = useRef(false);

  async function save(action: () => Promise<void>, success: string, failure: string) {
    if (writing.current) return;
    writing.current = true;
    setBusy(true);
    setFeedback(undefined);
    try {
      await action();
      setFeedback({ message: success });
      reload();
    } catch {
      setFeedback({ message: failure, failed: true });
      reload();
    } finally {
      writing.current = false;
      setBusy(false);
    }
  }

  function publish() {
    if (!draft) return;
    void save(async () => {
      await repository.publish(draft);
      setDraft(undefined);
    }, 'Reporte publicado.', 'No pudimos confirmar la publicación. Revisa el tablero antes de reintentar.');
  }

  function startDraft(type: ReportType) {
    setFeedback(undefined);
    setDraft({ type, category: 'water', meetingPoint: 'tarqui' });
  }

  function cancelDraft() {
    setDraft(undefined);
  }

  function resolve(report: Report) {
    void save(
      () => repository.resolve(report.id),
      report.type === 'need' ? 'Pedido resuelto.' : 'Oferta cerrada.',
      'No se pudo confirmar el cambio. Revisa el tablero y reintenta si sigue abierto.',
    );
  }

  return { draft, busy, feedback, startDraft, cancelDraft, setDraft, publish, resolve };
}
