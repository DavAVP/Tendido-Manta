import { Text, View } from 'react-native';
import { categories, meetingPoints } from '../../../../domain/constants/reportCatalog';
import { styles } from '../reports.styles';
import type { ReportCardProps } from '../types/components';
import { Action } from './Action';

export function ReportCard({ report, match, canResolve, busy, onResolve }: ReportCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <Text style={styles.label}>{report.type === 'need' ? 'Pedido' : 'Oferta'}</Text>
        {report.status === 'resolved' && (
          <Text style={styles.body}>{report.type === 'need' ? 'Resuelto' : 'Cerrada'}</Text>
        )}
      </View>
      <Text style={styles.reportTitle}>{categories[report.category]}</Text>
      <Text style={styles.body}>{meetingPoints[report.meetingPoint].name}</Text>
      <Text style={styles.body}>
        {new Date(report.createdAt).toLocaleString('es-EC', {
          timeZone: 'America/Guayaquil',
          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
        })}
      </Text>
      {match && (
        <View style={styles.match}>
          <Text style={styles.label}>Oferta más cercana</Text>
          <Text style={styles.body}>
            {meetingPoints[match.offer.meetingPoint].name}
            {match.distance === 0
              ? ' · Mismo punto'
              : ' · ' + match.distance.toLocaleString('es-EC', { maximumFractionDigits: 1 }) + ' km aprox.'}
          </Text>
        </View>
      )}
      {canResolve && (
        <Action label={report.type === 'need' ? 'Marcar como resuelto' : 'Cerrar oferta'}
          disabled={busy} onPress={onResolve} />
      )}
    </View>
  );
}
