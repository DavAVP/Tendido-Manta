import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { categories, meetingPoints } from '../../../../domain/constants/reportCatalog';
import { C } from '../../../lib/constants';
import { styles } from '../reports.styles';
import type { ReportCardProps } from '../types/components';

function relativeTime(isoDate: string): string {
  const diffMin = Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000);
  if (diffMin < 1)   return 'ahora mismo';
  if (diffMin < 60)  return `hace ${diffMin} min`;
  const h = Math.floor(diffMin / 60);
  if (h < 24) return `hace ${h} h`;
  return `hace ${Math.floor(h / 24)} d`;
}

function formatDistance(km?: number): string | undefined {
  if (km === undefined) return undefined;
  if (km < 1) return `a ${Math.round(km * 1000)} m`;
  return `a ${km.toLocaleString('es-EC', { maximumFractionDigits: 1 })} km`;
}

type StripColor = { strip: string; tagBg: string; tagBorder: string; tagText: string; icon: keyof typeof Ionicons.glyphMap };

const TYPE_STYLE: Record<string, StripColor> = {
  need:  { strip: C.need,  tagBg: C.needSoft,  tagBorder: C.needBorder,  tagText: C.need,  icon: 'alert-circle-outline'      },
  offer: { strip: C.offer, tagBg: C.offerSoft, tagBorder: C.offerBorder, tagText: C.offer, icon: 'hand-left-outline'          },
  safe:  { strip: C.safe,  tagBg: C.safeSoft,  tagBorder: C.safeBorder,  tagText: C.safe,  icon: 'checkmark-circle-outline'   },
};

const TYPE_LABEL: Record<string, string> = {
  need:  'Necesita',
  offer: 'Ofrece',
  safe:  'Estoy bien',
};

export function ReportCard({ report, distanceKm, isMine, busy, onHelp, onResolve }: ReportCardProps) {
  const ts         = TYPE_STYLE[report.type] ?? TYPE_STYLE.need;
  const cat        = categories[report.category];
  const point      = meetingPoints[report.meetingPoint];
  const isClaimed  = report.status === 'claimed';
  const isResolved = report.status === 'resolved';
  const dist       = formatDistance(distanceKm);

  return (
    <View
      accessibilityLabel={`${TYPE_LABEL[report.type]}: ${cat.label}`}
      style={[styles.card, (isClaimed || isResolved) && styles.cardClaimed]}
    >
      {/* Franja de color lateral */}
      <View style={[styles.cardStrip, { backgroundColor: ts.strip }]} />

      {/* Encabezado: etiqueta de tipo + badge reclamado */}
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.cardTypeTag,
            { backgroundColor: ts.tagBg, borderColor: ts.tagBorder },
          ]}
        >
          <Ionicons name={ts.icon} size={14} color={ts.tagText} style={{ marginRight: 4 }} />
          <Text style={[styles.cardTypeText, { color: ts.tagText }]}>
            {TYPE_LABEL[report.type]}
          </Text>
        </View>

        {isClaimed && (
          <Text style={styles.cardClaimedText}>Alguien va en camino</Text>
        )}
        {isResolved && (
          <Text style={styles.cardClaimedText}>Atendido</Text>
        )}
      </View>

      {/* Categoría */}
      <Text style={styles.cardTitle}>{cat.label}</Text>

      {/* Meta */}
      <View style={styles.cardMeta}>
        <Ionicons name="location-outline" size={14} color={C.secondary} />
        <Text style={styles.cardMetaText}>{point.name}</Text>
        {dist && <Text style={styles.cardMetaText}>· {dist}</Text>}
        <Text style={styles.cardMetaText}>· {relativeTime(report.createdAt)}</Text>
      </View>

      {/* Nota */}
      {!!report.note && (
        <Text style={styles.cardNote} numberOfLines={2}>{report.note}</Text>
      )}

      {/* Acción */}
      {!isResolved && !isClaimed && !isMine && report.type === 'need' && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voy a ayudar"
          disabled={busy}
          onPress={onHelp}
          style={({ pressed }) => [
            styles.cardAction,
            { backgroundColor: C.offer, borderColor: C.offer },
            (busy || pressed) && { opacity: 0.5 },
          ]}
        >
          <Text style={[styles.cardActionText, { color: C.onDark }]}>Voy a ayudar</Text>
        </Pressable>
      )}

      {!isResolved && isMine && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Marcar como atendido"
          disabled={busy}
          onPress={onResolve}
          style={({ pressed }) => [
            styles.cardAction,
            { borderColor: C.border, backgroundColor: C.surfaceAlt },
            (busy || pressed) && { opacity: 0.5 },
          ]}
        >
          <Text style={[styles.cardActionText, { color: C.inkMid }]}>Marcar como atendido</Text>
        </Pressable>
      )}
    </View>
  );
}
