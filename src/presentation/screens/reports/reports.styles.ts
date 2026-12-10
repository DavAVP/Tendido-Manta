import { StyleSheet } from 'react-native';
import { C } from '../../lib/constants';

export const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: C.background },
  page: { paddingHorizontal: C.pad, paddingBottom: 24, gap: C.gapLg },

  hero: {
    margin: C.pad,
    marginBottom: 10,
    borderRadius: 24,
    backgroundColor: C.ink,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  heroTag: {
    color: C.onDarkSub,
    fontSize: 12,
    letterSpacing: 1,
    fontWeight: '800',
  },
  heroLiveWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heroLiveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  heroLiveText: {
    color: C.onDark,
    fontSize: 13,
    fontWeight: '700',
  },
  heroTitle: {
    color: C.onDark,
    fontSize: 44,
    fontWeight: '900',
    lineHeight: 48,
  },
  heroSubtitle: {
    marginTop: 4,
    color: C.onDarkSub,
    fontSize: 16,
    fontWeight: '600',
  },

  typeTabs: {
    flexDirection: 'row',
    gap: 10,
  },
  tabChip: {
    flex: 1,
    minHeight: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  tabChipActiveNeed: {
    borderColor: C.need,
    backgroundColor: C.needSoft,
  },
  tabChipActiveOffer: {
    borderColor: C.inkMid,
    backgroundColor: C.tint,
  },
  tabChipText: {
    color: C.ink,
    fontSize: 16,
    fontWeight: '800',
  },

  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: C.radiusPill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  actionPrimaryNeed: {
    backgroundColor: C.need,
    borderColor: C.need,
  },
  actionPrimaryOffer: {
    backgroundColor: C.offer,
    borderColor: C.offer,
  },
  actionSafe: {
    backgroundColor: C.safe,
    borderColor: C.safe,
  },
  actionTextPrimary: {
    color: C.onDark,
    fontSize: 16,
    fontWeight: '900',
  },

  banner: {
    borderRadius: C.radiusMd,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  bannerSuccess: { backgroundColor: C.successSoft, borderColor: C.safeBorder },
  bannerOffline: { backgroundColor: C.warningSoft, borderColor: '#F0C987' },
  bannerError: { backgroundColor: C.errorSoft, borderColor: C.needBorder },
  bannerText: {
    color: C.ink,
    fontSize: 14,
    fontWeight: '700',
  },

  card: {
    backgroundColor: C.surface,
    borderRadius: C.radius,
    borderColor: C.borderSoft,
    borderWidth: 1,
    padding: 14,
    gap: 8,
    minHeight: 100,
  },
  cardStrip: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    borderTopLeftRadius: C.radius,
    borderBottomLeftRadius: C.radius,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  cardTypeTag: {
    borderRadius: C.radiusPill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  cardTypeText: {
    fontWeight: '900',
    fontSize: 12,
  },
  cardClaimed: { opacity: 0.62 },
  cardClaimedText: {
    color: C.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  cardTitle: {
    color: C.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  cardMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cardMetaText: {
    color: C.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
  cardNote: {
    color: C.inkSoft,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  cardAction: {
    minHeight: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  cardActionText: {
    fontSize: 15,
    fontWeight: '900',
  },

  sectionTitle: {
    color: C.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  filterChip: {
    minHeight: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.surface,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: C.inkMid,
    borderColor: C.inkMid,
  },
  filterText: {
    color: C.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  filterTextActive: { color: C.onDark },

  emptyWrap: {
    alignItems: 'center',
    gap: 10,
    padding: 20,
    borderRadius: C.radius,
    backgroundColor: C.surface,
    borderColor: C.borderSoft,
    borderWidth: 1,
  },
  emptyTitle: {
    color: C.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  emptyText: {
    color: C.secondary,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
  },

  retryButton: {
    minHeight: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    borderColor: C.inkMid,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: C.tint,
  },
  retryText: {
    color: C.ink,
    fontWeight: '900',
    fontSize: 15,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.38)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
    backgroundColor: C.surface,
    maxHeight: '90%',
    gap: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  modalTitle: {
    color: C.ink,
    fontSize: 26,
    fontWeight: '900',
    flex: 1,
  },
  closeButton: {
    width: C.touchMin,
    height: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: { color: C.inkSoft, fontWeight: '800', fontSize: 16 },

  stepDots: { flexDirection: 'row', gap: 6 },
  stepDot: {
    height: 4,
    borderRadius: 4,
    flex: 1,
    backgroundColor: C.borderSoft,
  },
  stepDotActive: { backgroundColor: C.inkMid },

  label: {
    color: C.inkMid,
    fontSize: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryChip: {
    width: '48%',
    minHeight: C.touchMin,
    borderRadius: C.radiusMd,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.surface,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  categoryChipSelected: {
    borderColor: C.inkMid,
    backgroundColor: C.tint,
  },
  categoryChipText: {
    color: C.ink,
    fontSize: 16,
    fontWeight: '800',
  },

  locationMainButton: {
    minHeight: 52,
    borderRadius: C.radiusPill,
    backgroundColor: C.inkMid,
    borderColor: C.inkMid,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  locationMainButtonText: {
    color: C.onDark,
    fontSize: 16,
    fontWeight: '900',
  },
  locationHint: {
    marginTop: 8,
    color: C.warning,
    fontSize: 13,
    fontWeight: '700',
  },
  locationList: {
    marginTop: 12,
    gap: 8,
  },
  locationChip: {
    minHeight: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.surface,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  locationChipSelected: {
    borderColor: C.inkMid,
    backgroundColor: C.tint,
  },
  locationChipText: {
    color: C.ink,
    fontSize: 15,
    fontWeight: '700',
  },

  noteInput: {
    minHeight: 120,
    borderRadius: C.radiusMd,
    borderWidth: 1,
    borderColor: C.border,
    padding: 12,
    color: C.ink,
    fontSize: 16,
    fontWeight: '600',
    textAlignVertical: 'top',
    backgroundColor: C.surface,
  },
  noteCounter: {
    textAlign: 'right',
    color: C.secondary,
    fontSize: 12,
    fontWeight: '700',
  },

  formActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  formActionButton: {
    flex: 1,
    minHeight: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formActionCancel: {
    borderColor: C.border,
    backgroundColor: C.surfaceAlt,
  },
  formActionPrimary: {
    borderColor: C.inkMid,
    backgroundColor: C.inkMid,
  },
  formActionTextCancel: {
    color: C.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  formActionTextPrimary: {
    color: C.onDark,
    fontSize: 16,
    fontWeight: '900',
  },

  mapWrap: { flex: 1, backgroundColor: C.background },
  map: { flex: 1 },
  mapFilters: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    backgroundColor: 'transparent',
  },

  mapDetailCard: {
    backgroundColor: C.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderColor: C.borderSoft,
    padding: 16,
    gap: 8,
  },
});
