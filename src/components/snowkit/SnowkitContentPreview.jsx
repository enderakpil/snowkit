import Link from '@docusaurus/Link';

export default function SnowkitFeatureShowcase({badge, title, description, features, ctaLabel, ctaHref}) {
  return (
    <div className="my-8 rounded-[28px] border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-sm">
      {badge ? <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D649A]">{badge}</p> : null}
      <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ifm-color-emphasis-900)]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--ifm-color-emphasis-700)]">{description}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {features?.map((feature) => {
          const Icon = feature.icon;

          return (
            <div key={feature.title} className="rounded-2xl bg-[rgba(13,100,154,0.04)] p-4">
              <div className="flex items-center gap-3">
                {Icon ? <Icon className="h-5 w-5 text-[#0D649A]" /> : null}
                <span className="text-sm font-bold text-[var(--ifm-color-emphasis-900)]">{feature.title}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--ifm-color-emphasis-700)]">{feature.description}</p>
            </div>
          );
        })}
      </div>
      {ctaLabel && ctaHref ? (
        <div className="mt-6">
          <Link to={ctaHref} className="inline-flex items-center rounded-xl bg-[#0D649A] px-4 py-2.5 text-sm font-bold text-white">
            {ctaLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
