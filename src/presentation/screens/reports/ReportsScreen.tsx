import { useMemo, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from 'react-native';
import type { ReportRepository } from '../../../application/types/reportRepository';
import type { SessionService } from '../../../application/types/sessionService';
import { meetingPoints } from '../../../domain/constants/reportCatalog';
import type { Report } from '../../../domain/types/report';
import type { TendidoClient } from '../../../infrastructure/types/supabase';
import { C } from '../../lib/constants';
import { useNetworkSync } from '../../hooks/useNetworkSync';
import { BigActionButton } from './components/BigActionButton';
import { ReportCard } from './components/ReportCard';
import { ReportSheet } from './components/ReportSheet';
import { TopBar } from './components/TopBar';
import { useReportActions } from './hooks/useReportActions';
import { useReports } from './hooks/useReports';
import { styles } from './reports.styles';
import type { FilterType } from './types/components';

function getCoords(report: Report) {
  if (typeof report.latitude === 'number' && typeof report.longitude === 'number') {
    return { latitude: report.latitude, longitude: report.longitude };
  }
  return meetingPoints[report.meetingPoint];
}

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const R   = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLng = ((bLng - aLng) * Math.PI) / 180;
  const a   = Math.sin(dLat / 2) ** 2
    + Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180)
    * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function ReportsScreen({ repository, session, client }: {
  repository: ReportRepository;
  session:    SessionService;
  client:     TendidoClient;
}) {
  const [selectedType, setSelectedType] = useState<'need' | 'offer'>('need');
  const [filter, setFilter]             = useState<FilterType>('all');
  const [actionBusyId, setActionBusyId] = useState<string>();

  const { reports, userId, connection, loading, error, reload } = useReports(repository, session);
  const {
    draft, busy, gpsLoading, gpsMessage, feedback,
    startDraft, cancelDraft, setDraft, publish, reportSafe, requestGps,
    resolve, claim,
  } = useReportActions(repository, reload);

  const { isOnline, pendingCount, refreshPendingCount } = useNetworkSync(client);

  // Reference point for distance: use own open report coords if available
  const me = useMemo(() => {
    const own = reports.find((r) => r.authorId === userId && r.status === 'open');
    return own ? getCoords(own) : undefined;
  }, [reports, userId]);

  const filtered = useMemo(() => {
    const src = reports.filter((r) => {
      if (r.status === 'resolved') return false;
      if (filter === 'all')        return true;
      return r.type === filter;
    });
    if (!me) return src;
    return [...src].sort((a, b) => {
      const ca = getCoords(a);
      const cb = getCoords(b);
      return haversineKm(me.latitude, me.longitude, ca.latitude, ca.longitude)
           - haversineKm(me.latitude, me.longitude, cb.latitude, cb.longitude);
    });
  }, [reports, filter, me]);

  async function handleClaim(report: Report) {
    setActionBusyId(report.id);
    await claim(report);
    setActionBusyId(undefined);
  }

  async function handleResolve(report: Report) {
    setActionBusyId(report.id);
    await resolve(report);
    setActionBusyId(undefined);
  }

  const live = isOnline && connection === 'live';

  return (
    <View style={styles.background}>
      <TopBar live={live} pending={pendingCount} />

      <ScrollView
        contentContainerStyle={styles.page}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={reload} tintColor={C.inkMid} />
        }
      >
        {/* ── Pestañas de tipo ── */}
        <View style={styles.typeTabs}>
          <Pressable
            onPress={() => setSelectedType('need')}
            accessibilityRole="tab"
            accessibilityState={{ selected: selectedType === 'need' }}
            style={[styles.tabChip, selectedType === 'need' && styles.tabChipActiveNeed]}
          >
            <Text style={styles.tabChipText}>Necesito</Text>
          </Pressable>
          <Pressable
            onPress={() => setSelectedType('offer')}
            accessibilityRole="tab"
            accessibilityState={{ selected: selectedType === 'offer' }}
            style={[styles.tabChip, selectedType === 'offer' && styles.tabChipActiveOffer]}
          >
            <Text style={styles.tabChipText}>Puedo ofrecer</Text>
          </Pressable>
        </View>

        {/* ── Botones de acción ── */}
        <View style={styles.actionsRow}>
          <BigActionButton
            type={selectedType}
            label={selectedType === 'need' ? 'Nuevo pedido' : 'Nueva oferta'}
            disabled={!userId || busy}
            onPress={() => startDraft(selectedType)}
          />
          <BigActionButton
            type="safe"
            label="Estoy bien"
            disabled={!userId || busy || gpsLoading}
            loading={gpsLoading}
            onPress={reportSafe}
          />
        </View>

        {/* ── Banner de feedback ── */}
        {feedback && (
          <View
            accessibilityLiveRegion="polite"
            style={[
              styles.banner,
              feedback.kind === 'success' && styles.bannerSuccess,
              feedback.kind === 'offline' && styles.bannerOffline,
              feedback.kind === 'error'   && styles.bannerError,
            ]}
          >
            <Text style={styles.bannerText}>{feedback.message}</Text>
          </View>
        )}

        {/* ── Tablero comunitario ── */}
        <Text style={styles.sectionTitle}>Tablero comunitario</Text>

        {/* Chips de filtro */}
        <View style={styles.filterRow}>
          {([
            ['all',   'Todos']       ,
            ['need',  'Necesidades'] ,
            ['offer', 'Ofertas']     ,
          ] as const).map(([value, label]) => (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === value }}
              onPress={() => setFilter(value)}
              style={[styles.filterChip, filter === value && styles.filterChipActive]}
            >
              <Text style={[styles.filterText, filter === value && styles.filterTextActive]}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Error con causa + Reintentar */}
        {!!error && (
          <View style={[styles.banner, styles.bannerError]}>
            <Text style={styles.bannerText}>{error}</Text>
            <Pressable style={[styles.retryButton, { marginTop: 8 }]} onPress={reload}>
              <Text style={styles.retryText}>Reintentar</Text>
            </Pressable>
          </View>
        )}

        {/* Estado vacío */}
        {!loading && !error && filtered.length === 0 && (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>Aún no hay reportes</Text>
            <Text style={styles.emptyText}>
              Publica el primero para activar la red comunitaria.
            </Text>
            <Pressable
              style={styles.retryButton}
              onPress={() => startDraft(selectedType)}
              accessibilityRole="button"
            >
              <Text style={styles.retryText}>Publicar el primero</Text>
            </Pressable>
          </View>
        )}

        {/* Tarjetas */}
        {filtered.map((report) => {
          const coords = getCoords(report);
          const dist   = me
            ? haversineKm(me.latitude, me.longitude, coords.latitude, coords.longitude)
            : undefined;
          return (
            <ReportCard
              key={report.id}
              report={report}
              distanceKm={dist}
              isMine={report.authorId === userId}
              busy={Boolean(actionBusyId)}
              onHelp={() => handleClaim(report)}
              onResolve={() => handleResolve(report)}
            />
          );
        })}
      </ScrollView>

      {/* ── Sheet de creación (3 pasos) ── */}
      <ReportSheet
        visible={Boolean(draft)}
        draft={draft ?? { type: selectedType, category: 'water', meetingPoint: 'tarqui' }}
        busy={busy}
        gpsLoading={gpsLoading}
        gpsMessage={gpsMessage}
        onChange={setDraft}
        onCancel={cancelDraft}
        onPublish={async () => {
          publish();
          await refreshPendingCount();
        }}
        onRequestGps={requestGps}
      />
    </View>
  );
}
