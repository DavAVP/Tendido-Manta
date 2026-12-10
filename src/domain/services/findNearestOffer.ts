import { meetingPoints } from '../constants/reportCatalog';
import type { MeetingPoint, Report } from '../types/report';

function distanceKm(first: MeetingPoint, second: MeetingPoint) {
  const from = meetingPoints[first];
  const to = meetingPoints[second];
  const radians = Math.PI / 180;
  const latitude = (to.latitude - from.latitude) * radians;
  const longitude = (to.longitude - from.longitude) * radians;
  const haversine = Math.sin(latitude / 2) ** 2
    + Math.cos(from.latitude * radians) * Math.cos(to.latitude * radians)
    * Math.sin(longitude / 2) ** 2;

  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, haversine)));
}

export function findNearestOffer(need: Report, reports: readonly Report[]) {
  if (need.type !== 'need' || need.status !== 'open') return undefined;

  let nearest: { offer: Report; distance: number } | undefined;
  for (const offer of reports) {
    if (offer.type !== 'offer' || offer.status !== 'open' || offer.category !== need.category) {
      continue;
    }
    const distance = distanceKm(need.meetingPoint, offer.meetingPoint);
    if (!nearest || distance < nearest.distance) {
      nearest = { offer, distance };
    }
  }
  return nearest;
}
