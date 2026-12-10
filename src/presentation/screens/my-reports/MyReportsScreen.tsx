import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { categories, meetingPoints } from '../../../domain/constants/reportCatalog';
import type { Report } from '../../../domain/types/report';
import { useAppContext } from '../../context/AppContext';
import { C } from '../../lib/constants';
import { useReportActions } from '../reports/hooks/useReportActions';
import { useReports } from '../reports/hooks/useReports';

const TYPE_COLOR: Record<string, string> = {
  need:  C.need,
  offer: C.offer,
  safe:  C.safe,
};

const TYPE_LABEL: Record<string, string> = {
  need:  'Pedido',
  offer: 'Oferta',
  safe:  'Estoy bien',
};

const STATUS_LABEL: Record<string, string> = {
  open:     'Activo',
  claimed:  'En camino',
  resolved: 'Atendido',
};

const STATUS_COLOR: Record<string, string> = {
  open:     C.safe,
  claimed:  C.warning,
  resolved: C.secondary,
};

function relativeTime(isoDate: string): string {
  const diffMin = Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000);
  if (diffMin < 1)   return 'ahora mismo';
  if (diffMin < 60)  return `hace ${diffMin} min`;
  const h = Math.floor(diffMin / 60);
  if (h < 24) return `hace ${h} h`;
  return `hace ${Math.floor(h / 24)} d`;
}

export function MyReportsScreen() {
  const { repository, session } = useAppContext();
  const { reports, userId, loading, reload } = useReports(repository, session);
  const { resolve, busy } = useReportActions(repository, reload);
  const [actionBusyId, setActionBusyId] = useState<string>();

  const mine = reports.filter((r) => r.authorId === userId);

  async function handleResolve(report: Report) {
    setActionBusyId(report.id);
    await resolve(report);
    setActionBusyId(undefined);
  }

  return (
    <View style={s.container}>
      {/* Encabezado */}
      <View style={s.header}>
        <Text accessibilityRole="header" style={s.headerTitle}>Mis reportes</Text>
        <Text style={s.headerSub}>
          {mine.length > 0
            ? `${mine.length} reporte${mine.length !== 1 ? 's' : ''} publicado${mine.length !== 1 ? 's' : ''}`
            : 'Ningún reporte publicado aún'}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={s.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={reload} tintColor={C.inkMid} />
        }
      >
        {mine.length === 0 && !loading && (
          <View style={s.empty}>
            <Ionicons name="document-outline" size={40} color={C.border} />
            <Text style={s.emptyTitle}>Sin reportes</Text>
            <Text style={s.emptyText}>
              Tus pedidos y ofertas publicados aparecerán aquí.
            </Text>
          </View>
        )}

        {mine.map((report) => {
          const color   = TYPE_COLOR[report.type] ?? C.secondary;
          const cat     = categories[report.category];
          const point   = meetingPoints[report.meetingPoint];
          const isOpen  = report.status !== 'resolved';
          const isBusy  = actionBusyId === report.id || busy;

          return (
            <View
              key={report.id}
              style={[s.card, !isOpen && s.cardResolved]}
              accessibilityLabel={`${TYPE_LABEL[report.type]}: ${cat.label}`}
            >
              {/* Franja lateral */}
              <View style={[s.strip, { backgroundColor: color }]} />

              <View style={s.cardBody}>
                {/* Encabezado */}
                <View style={s.cardHeader}>
                  <View style={[s.typeTag, { backgroundColor: color + '22', borderColor: color }]}>
                    <Text style={[s.typeTagText, { color }]}>{TYPE_LABEL[report.type]}</Text>
                  </View>
                  <View style={[s.statusTag, { backgroundColor: STATUS_COLOR[report.status] + '22' }]}>
                    <View style={[s.statusDot, { backgroundColor: STATUS_COLOR[report.status] }]} />
                    <Text style={[s.statusText, { color: STATUS_COLOR[report.status] }]}>
                      {STATUS_LABEL[report.status]}
                    </Text>
                  </View>
                </View>

                {/* Categoría */}
                <Text style={s.cardTitle}>{cat.label}</Text>

                {/* Meta */}
                <View style={s.meta}>
                  <Ionicons name="location-outline" size={13} color={C.secondary} />
                  <Text style={s.metaText}>{point.name}</Text>
                  <Text style={s.metaText}>· {relativeTime(report.createdAt)}</Text>
                </View>

                {/* Nota */}
                {!!report.note && (
                  <Text style={s.note} numberOfLines={2}>{report.note}</Text>
                )}

                {/* Acción: marcar como atendido */}
                {isOpen && report.status !== 'claimed' && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Marcar como atendido"
                    disabled={isBusy}
                    onPress={() => handleResolve(report)}
                    style={({ pressed }) => [
                      s.actionBtn,
                      (isBusy || pressed) && s.dimmed,
                    ]}
                  >
                    <Ionicons name="checkmark-circle-outline" size={16} color={C.inkMid} />
                    <Text style={s.actionBtnText}>Marcar como atendido</Text>
                  </Pressable>
                )}

                {report.status === 'claimed' && (
                  <View style={s.claimedRow}>
                    <Ionicons name="walk-outline" size={16} color={C.warning} />
                    <Text style={s.claimedText}>Alguien va en camino</Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Confirmar atendido"
                      disabled={isBusy}
                      onPress={() => handleResolve(report)}
                      style={({ pressed }) => [s.confirmBtn, (isBusy || pressed) && s.dimmed]}
                    >
                      <Text style={s.confirmBtnText}>Confirmar atendido</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container:    { flex: 1, backgroundColor: C.background },

  header:       { backgroundColor: C.ink, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 14 },
  headerTitle:  { color: C.onDark, fontSize: 28, fontWeight: '900' },
  headerSub:    { color: C.onDarkSub, fontSize: 14, fontWeight: '600', marginTop: 2 },

  list:         { padding: 16, gap: 12 },

  empty:        { alignItems: 'center', paddingTop: 48, gap: 10 },
  emptyTitle:   { color: C.ink, fontSize: 20, fontWeight: '900' },
  emptyText:    { color: C.secondary, fontSize: 15, fontWeight: '600', textAlign: 'center', lineHeight: 22 },

  card:         { backgroundColor: C.surface, borderRadius: 20, borderWidth: 1, borderColor: C.borderSoft, flexDirection: 'row', overflow: 'hidden' },
  cardResolved: { opacity: 0.6 },
  strip:        { width: 6 },
  cardBody:     { flex: 1, padding: 14, gap: 8 },

  cardHeader:   { flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' },
  typeTag:      { paddingHorizontal: 10, paddingVertical: 4, borderRadius: C.radiusPill, borderWidth: 1 },
  typeTagText:  { fontSize: 12, fontWeight: '900' },
  statusTag:    { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 4, borderRadius: C.radiusPill },
  statusDot:    { width: 7, height: 7, borderRadius: 4 },
  statusText:   { fontSize: 12, fontWeight: '800' },

  cardTitle:    { color: C.ink, fontSize: 20, fontWeight: '900' },

  meta:         { flexDirection: 'row', gap: 6, alignItems: 'center', flexWrap: 'wrap' },
  metaText:     { color: C.secondary, fontSize: 13, fontWeight: '600' },

  note:         { color: C.inkSoft, fontSize: 14, fontWeight: '600', lineHeight: 20 },

  actionBtn:    { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, borderRadius: C.radiusPill, borderWidth: 1, borderColor: C.inkMid, paddingHorizontal: 14, alignSelf: 'flex-start' },
  actionBtnText:{ color: C.inkMid, fontSize: 14, fontWeight: '900' },

  claimedRow:   { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  claimedText:  { color: C.warning, fontSize: 13, fontWeight: '800', flex: 1 },
  confirmBtn:   { paddingHorizontal: 12, paddingVertical: 6, borderRadius: C.radiusPill, backgroundColor: C.inkMid },
  confirmBtnText: { color: C.onDark, fontSize: 13, fontWeight: '900' },

  dimmed:       { opacity: 0.45 },
});
