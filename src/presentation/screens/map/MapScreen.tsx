import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  Pressable,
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

type MapFilter = 'all' | 'need' | 'offer';

const TYPE_COLOR: Record<string, string> = {
  need:  C.need,
  offer: C.offer,
  safe:  C.safe,
};

const TYPE_LABEL: Record<string, string> = {
  need:  'Necesita',
  offer: 'Ofrece',
  safe:  'Estoy bien',
};

function relativeTime(isoDate: string): string {
  const diffMin = Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000);
  if (diffMin < 1)   return 'ahora mismo';
  if (diffMin < 60)  return `hace ${diffMin} min`;
  const h = Math.floor(diffMin / 60);
  if (h < 24) return `hace ${h} h`;
  return `hace ${Math.floor(h / 24)} d`;
}

export function MapScreen() {
  const { repository, session } = useAppContext();
  const { reports, userId }     = useReports(repository, session);
  const { claim, resolve, busy } = useReportActions(repository, () => {});

  const [filter, setFilter]         = useState<MapFilter>('all');
  const [selected, setSelected]     = useState<Report>();
  const [actionBusy, setActionBusy] = useState(false);

  const visible = useMemo(
    () =>
      reports.filter((r) => {
        if (r.status === 'resolved') return false;
        if (filter === 'all')        return true;
        return r.type === filter;
      }),
    [reports, filter],
  );

  async function handleClaim(report: Report) {
    setActionBusy(true);
    await claim(report);
    setActionBusy(false);
    setSelected(undefined);
  }

  async function handleResolve(report: Report) {
    setActionBusy(true);
    await resolve(report);
    setActionBusy(false);
    setSelected(undefined);
  }

  return (
    <View style={s.container}>
      {/* ── Encabezado ── */}
      <View style={s.header}>
        <Text accessibilityRole="header" style={s.headerTitle}>Mapa</Text>
        <Text style={s.headerSub}>Reportes activos en Manta</Text>
      </View>

      {/* ── Chips de filtro ── */}
      <View style={s.filterRow}>
        {([
          ['all',   'Todos']       ,
          ['need',  'Necesidades'] ,
          ['offer', 'Ofertas']     ,
        ] as const).map(([value, label]) => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: filter === value }}
            onPress={() => { setFilter(value); setSelected(undefined); }}
            style={[s.chip, filter === value && s.chipActive]}
          >
            <Text style={[s.chipText, filter === value && s.chipTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      {/* ── Vista de mapa (placeholder hasta agregar react-native-maps) ── */}
      <View style={s.mapPlaceholder}>
        <Ionicons name="map-outline" size={48} color={C.border} />
        <Text style={s.mapPlaceholderTitle}>Mapa de Manta</Text>
        <Text style={s.mapPlaceholderText}>
          Instala react-native-maps para ver los{' '}
          {visible.length} reporte{visible.length !== 1 ? 's' : ''} activo
          {visible.length !== 1 ? 's' : ''} en el mapa.
        </Text>

        {/* Lista compacta de reportes como sustituto visual */}
        <ScrollView style={s.listWrap} showsVerticalScrollIndicator={false}>
          {visible.map((report) => {
            const color  = TYPE_COLOR[report.type] ?? C.secondary;
            const point  = meetingPoints[report.meetingPoint];
            const cat    = categories[report.category];
            const isOpen = selected?.id === report.id;

            return (
              <Pressable
                key={report.id}
                onPress={() => setSelected(isOpen ? undefined : report)}
                style={[s.listItem, isOpen && { borderColor: color, borderWidth: 2 }]}
                accessibilityRole="button"
                accessibilityLabel={`${TYPE_LABEL[report.type]}: ${cat.label} en ${point.name}`}
              >
                {/* Franja lateral */}
                <View style={[s.listStrip, { backgroundColor: color }]} />
                <View style={s.listBody}>
                  <Text style={[s.listType, { color }]}>{TYPE_LABEL[report.type]}</Text>
                  <Text style={s.listTitle}>{cat.label}</Text>
                  <Text style={s.listMeta}>{point.name} · {relativeTime(report.createdAt)}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.border} />
              </Pressable>
            );
          })}
          {visible.length === 0 && (
            <View style={s.empty}>
              <Text style={s.emptyText}>No hay reportes con este filtro.</Text>
            </View>
          )}
        </ScrollView>
      </View>

      {/* ── Tarjeta inferior de detalle ── */}
      {selected && (() => {
        const color   = TYPE_COLOR[selected.type] ?? C.secondary;
        const point   = meetingPoints[selected.meetingPoint];
        const cat     = categories[selected.category];
        const isMine  = selected.authorId === userId;
        const claimed = selected.status === 'claimed';

        return (
          <View style={s.detailCard}>
            <View style={s.detailHeader}>
              <View style={[s.detailTag, { backgroundColor: color + '22', borderColor: color }]}>
                <Text style={[s.detailTagText, { color }]}>{TYPE_LABEL[selected.type]}</Text>
              </View>
              <Pressable
                onPress={() => setSelected(undefined)}
                accessibilityRole="button"
                accessibilityLabel="Cerrar detalle"
                style={s.closeBtn}
              >
                <Ionicons name="close" size={18} color={C.secondary} />
              </Pressable>
            </View>

            <Text style={s.detailTitle}>{cat.label}</Text>
            <Text style={s.detailMeta}>
              {point.name} · {relativeTime(selected.createdAt)}
            </Text>
            {!!selected.note && (
              <Text style={s.detailNote} numberOfLines={2}>{selected.note}</Text>
            )}

            {claimed && (
              <Text style={s.claimedLabel}>Alguien ya va en camino</Text>
            )}

            {!claimed && !isMine && selected.type === 'need' && (
              <Pressable
                style={[s.actionBtn, { backgroundColor: C.offer }, (actionBusy || busy) && s.dimmed]}
                onPress={() => handleClaim(selected)}
                disabled={actionBusy || busy}
                accessibilityRole="button"
              >
                <Text style={s.actionBtnText}>Voy a ayudar</Text>
              </Pressable>
            )}

            {!claimed && isMine && (
              <Pressable
                style={[s.actionBtn, { backgroundColor: C.inkMid }, (actionBusy || busy) && s.dimmed]}
                onPress={() => handleResolve(selected)}
                disabled={actionBusy || busy}
                accessibilityRole="button"
              >
                <Text style={s.actionBtnText}>Marcar como atendido</Text>
              </Pressable>
            )}
          </View>
        );
      })()}
    </View>
  );
}

const s = StyleSheet.create({
  container:  { flex: 1, backgroundColor: C.background },

  header:     { backgroundColor: C.ink, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 14 },
  headerTitle:{ color: C.onDark, fontSize: 28, fontWeight: '900' },
  headerSub:  { color: C.onDarkSub, fontSize: 14, fontWeight: '600', marginTop: 2 },

  filterRow:  { flexDirection: 'row', gap: 8, padding: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.borderSoft },
  chip:       { paddingHorizontal: 14, paddingVertical: 8, borderRadius: C.radiusPill, borderWidth: 1, borderColor: C.border, backgroundColor: C.surface },
  chipActive: { backgroundColor: C.inkMid, borderColor: C.inkMid },
  chipText:   { color: C.ink, fontSize: 14, fontWeight: '800' },
  chipTextActive: { color: C.onDark },

  mapPlaceholder: { flex: 1, alignItems: 'center', paddingTop: 32, paddingHorizontal: 16, gap: 8 },
  mapPlaceholderTitle: { color: C.ink, fontSize: 20, fontWeight: '900' },
  mapPlaceholderText: { color: C.secondary, fontSize: 14, fontWeight: '600', textAlign: 'center', lineHeight: 20, marginBottom: 12 },

  listWrap:   { width: '100%' },
  listItem:   { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderRadius: 14, marginBottom: 8, borderWidth: 1, borderColor: C.borderSoft, overflow: 'hidden', minHeight: 60 },
  listStrip:  { width: 5, alignSelf: 'stretch' },
  listBody:   { flex: 1, padding: 12, gap: 2 },
  listType:   { fontSize: 12, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.4 },
  listTitle:  { color: C.ink, fontSize: 16, fontWeight: '900' },
  listMeta:   { color: C.secondary, fontSize: 13, fontWeight: '600' },

  empty:      { padding: 24, alignItems: 'center' },
  emptyText:  { color: C.secondary, fontSize: 15, fontWeight: '600' },

  detailCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.surface, borderTopLeftRadius: 22, borderTopRightRadius: 22, borderTopWidth: 1, borderColor: C.borderSoft, padding: 16, gap: 8 },
  detailHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailTag:  { paddingHorizontal: 10, paddingVertical: 4, borderRadius: C.radiusPill, borderWidth: 1 },
  detailTagText: { fontSize: 12, fontWeight: '900' },
  closeBtn:   { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: C.surfaceAlt },
  detailTitle: { color: C.ink, fontSize: 22, fontWeight: '900' },
  detailMeta: { color: C.secondary, fontSize: 14, fontWeight: '600' },
  detailNote: { color: C.inkSoft, fontSize: 15, fontWeight: '600', lineHeight: 20 },
  claimedLabel: { color: C.warning, fontSize: 13, fontWeight: '800' },
  actionBtn:  { minHeight: 48, borderRadius: C.radiusPill, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  actionBtnText: { color: C.onDark, fontSize: 15, fontWeight: '900' },
  dimmed:     { opacity: 0.45 },
});
