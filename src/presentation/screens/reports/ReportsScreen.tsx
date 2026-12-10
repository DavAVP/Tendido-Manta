import { RefreshControl, ScrollView, Text, View } from 'react-native';
import type { ReportRepository } from '../../../application/types/reportRepository';
import type { SessionService } from '../../../application/types/sessionService';
import { findNearestOffer } from '../../../domain/services/findNearestOffer';
import { Action } from './components/Action';
import { ReportCard } from './components/ReportCard';
import { ReportForm } from './components/ReportForm';
import { useReportActions } from './hooks/useReportActions';
import { useReports } from './hooks/useReports';
import { styles } from './reports.styles';

const connectionLabels = {
  connecting: 'Conectando',
  live: 'En vivo',
  disconnected: 'Sin conexión en vivo',
};

export function ReportsScreen({ repository, session }: {
  repository: ReportRepository;
  session: SessionService;
}) {
  const { reports, userId, connection, loading, error, reload } = useReports(repository, session);
  const { draft, busy, feedback, startDraft, cancelDraft, setDraft, publish, resolve } =
    useReportActions(repository, reload);

  return (
    <ScrollView
      style={styles.background}
      contentContainerStyle={styles.page}
      keyboardShouldPersistTaps="handled"
      refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}
    >
      <View style={styles.hero}>
        <View style={styles.rowBetween}>
          <Text style={styles.location}>MANTA, ECUADOR</Text>
          <Text style={styles.connection}>{connectionLabels[connection]}</Text>
        </View>
        <Text accessibilityRole="header" style={styles.title}>Tendido</Text>
        <Text style={styles.subtitle}>Encuentra y comparte suministros cerca de ti.</Text>
      </View>

      <View style={styles.actions}>
        <Action label="Necesito" primary disabled={!userId || busy} onPress={() => startDraft('need')} />
        <Action label="Puedo ofrecer" disabled={!userId || busy} onPress={() => startDraft('offer')} />
      </View>

      {draft && (
        <ReportForm draft={draft} busy={busy}
          onChange={setDraft} onCancel={cancelDraft} onPublish={publish} />
      )}

      {feedback && (
        <Text accessibilityLiveRegion="polite" style={feedback.failed ? styles.error : styles.body}>
          {feedback.message}
        </Text>
      )}

      <View style={styles.rowBetween}>
        <Text accessibilityRole="header" style={styles.heading}>Tablero comunitario</Text>
        <Action label="Actualizar" disabled={loading} onPress={reload} />
      </View>
      {error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
      {!loading && !error && reports.length === 0 && (
        <View style={styles.card}>
          <Text style={styles.body}>Todavía no hay reportes. Publica un pedido o una oferta para empezar.</Text>
        </View>
      )}

      {reports.map((report) => (
        <ReportCard
          key={report.id}
          report={report}
          match={findNearestOffer(report, reports)}
          canResolve={report.authorId === userId && report.status === 'open'}
          busy={busy}
          onResolve={() => resolve(report)}
        />
      ))}
    </ScrollView>
  );
}
