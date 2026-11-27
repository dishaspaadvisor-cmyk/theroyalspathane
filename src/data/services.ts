import { SERVICES_PART_1 } from './servicesPart1';
import { SERVICES_PART_2 } from './servicesPart2';
import { SERVICES_PART_3 } from './servicesPart3';
import type { ServiceItem } from './serviceTypes';

export type { ServiceAudience, ServiceFaq, ServiceItem, ServiceStatus } from './serviceTypes';

export const SERVICES: ServiceItem[] = [
  ...SERVICES_PART_1,
  ...SERVICES_PART_2,
  ...SERVICES_PART_3,
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(service: ServiceItem): ServiceItem[] {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));
}
