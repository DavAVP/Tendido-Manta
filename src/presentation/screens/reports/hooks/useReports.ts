import { useCallback, useEffect, useRef, useState } from 'react';
import type { ConnectionStatus, ReportRepository } from '../../../../application/types/reportRepository';
import type { SessionService } from '../../../../application/types/sessionService';
import type { Report } from '../../../../domain/types/report';

export function useReports(repository: ReportRepository, session: SessionService) {
  const [reports, setReports] = useState<Report[]>([]);
  const [userId, setUserId] = useState<string>();
  const [connection, setConnection] = useState<ConnectionStatus>('connecting');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const refresh = useRef(() => {});

  useEffect(() => {
    let active = true;
    let inFlight = false;
    let pending = false;
    let unsubscribe: (() => void) | undefined;

    async function refreshReports() {
      if (!active) return;
      if (inFlight) {
        pending = true;
        return;
      }

      inFlight = true;
      do {
        pending = false;
        try {
          const result = await repository.list();
          if (active) {
            setReports(result);
            setError(undefined);
          }
        } catch {
          if (active) {
            setError('No se pudo cargar el tablero. Causa probable: sin sesión o sin conexión.');
          }
        } finally {
          if (active) setLoading(false);
        }
      } while (active && pending);
      inFlight = false;
    }

    session.startSession()
      .then((id) => {
        if (!active) return;
        setUserId(id);
        refresh.current = refreshReports;
        unsubscribe = repository.subscribe(refreshReports, (status) => {
          if (active) setConnection(status);
        });
        void refreshReports();
      })
      .catch(() => {
        if (!active) return;
        setConnection('disconnected');
        setLoading(false);
        setError('No se pudo iniciar sesión. Causa probable: acceso anónimo desactivado o sin conexión.');
      });

    return () => {
      active = false;
      refresh.current = () => {};
      unsubscribe?.();
    };
  }, [repository, session, attempt]);

  const reload = useCallback(() => {
    setLoading(true);
    if (userId) {
      refresh.current();
    } else {
      setError(undefined);
      setConnection('connecting');
      setAttempt((current) => current + 1);
    }
  }, [userId]);

  return { reports, userId, connection, loading, error, reload };
}
