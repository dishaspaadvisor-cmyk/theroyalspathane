import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import type { ServiceItem } from '../../data/services';
import { SERVICE_CATEGORIES } from '../../data/serviceCategories';
import { ImageWithFallback } from '../ui/ImageWithFallback';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  const category = SERVICE_CATEGORIES.find((c) => c.id === service.categoryId);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#403044]/12 bg-[#FFFFFF] transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
      {!compact && (
        <Link to={`/services/${service.slug}/`} className="block aspect-[4/3] w-full overflow-hidden">
          <ImageWithFallback
            src={service.image}
            alt={service.imageAlt}
            titleFallback={service.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Clean unboxed inline metadata — Zero Pill Discipline */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
            <span>{category?.shortName}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#302A30] dark:text-[#F7F2F0]">
              {service.status === 'Approved' ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#403044] dark:text-[#B77C82]" aria-hidden="true" />
                  <span>Available</span>
                </>
              ) : (
                <>
                  <Clock className="h-3.5 w-3.5 text-[#B77C82]" aria-hidden="true" />
                  <span>Pending Confirmation</span>
                </>
              )}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#403044] dark:text-[#F7F2F0]">
            <Link
              to={`/services/${service.slug}/`}
              className="hover:text-[#B77C82] transition-colors"
            >
              {service.name}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
            {service.shortSummary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#403044]/10 pt-4 text-xs dark:border-[#F7F2F0]/10">
          <span className="text-[#756B73] dark:text-[#CBBEC6]">
            {service.audience.slice(0, 2).join(' · ')}
          </span>
          <Link
            to={`/services/${service.slug}/`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#403044] hover:text-[#B77C82] whitespace-nowrap shrink-0 dark:text-[#F7F2F0] dark:hover:text-[#B77C82]"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
