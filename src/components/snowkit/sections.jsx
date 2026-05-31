import Link from '@docusaurus/Link';
import {Check, ExternalLink, FileText} from 'lucide-react';
import PageHeader from '../PageHeader';
import StatCard from '../StatCard';

export const SectionTitle = ({kicker, title, description, action}) => (
  <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
    <div>
      {kicker ? <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ifm-color-primary)]">{kicker}</p> : null}
      <h2 className="mt-1 text-[26px] font-bold tracking-tight text-[var(--ifm-color-emphasis-900)]">{title}</h2>
      {description ? <p className="mt-1 max-w-3xl text-sm leading-7 text-[var(--ifm-color-emphasis-700)]">{description}</p> : null}
    </div>
    {action ? <div>{action}</div> : null}
  </div>
);

export const CardGrid = ({items, columns = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}) => (
  <div className={`grid ${columns} gap-4`}>
    {items.map((item) => {
      const Icon = item.icon;

      return (
        <div key={item.title} className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0D649A]">
              {Icon ? <Icon className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
            </div>
            {item.badge ? <span className="rounded-full bg-[rgba(13,100,154,0.08)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0D649A]">{item.badge}</span> : null}
          </div>
          <h3 className="text-lg font-bold tracking-tight text-[var(--ifm-color-emphasis-900)]">{item.title}</h3>
          <p className="mt-2 text-sm leading-7 text-[var(--ifm-color-emphasis-700)]">{item.description || item.desc}</p>
          {item.extra ? <div className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ifm-color-emphasis-500)]">{item.extra}</div> : null}
        </div>
      );
    })}
  </div>
);

export const Timeline = ({steps}) => (
  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
    {steps.map((step) => {
      const Icon = step.icon;

      return (
        <div key={step.title} className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ifm-color-primary)]">{step.step || step.stepNumber || step.number || step.id}</span>
            {Icon ? <Icon className="h-5 w-5 text-[#0D649A]" /> : null}
          </div>
          <h3 className="text-lg font-bold text-[var(--ifm-color-emphasis-900)]">{step.title}</h3>
          <p className="mt-2 text-sm leading-7 text-[var(--ifm-color-emphasis-700)]">{step.description}</p>
        </div>
      );
    })}
  </div>
);

export const DocList = ({docs}) => (
  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
    {docs.map((doc) => (
      <Link key={doc.slug} to={`/docs/${doc.slug}`} className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0D649A]">
            <FileText className="h-5 w-5" />
          </div>
          <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ifm-color-emphasis-500)]">{doc.category}</span>
        </div>
        <h3 className="text-lg font-bold text-[var(--ifm-color-emphasis-900)]">{doc.title}</h3>
        <p className="mt-2 text-sm leading-7 text-[var(--ifm-color-emphasis-700)]">{doc.description}</p>
        <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#0D649A]">
          Read more <ExternalLink className="h-4 w-4" />
        </div>
      </Link>
    ))}
  </div>
);

export const PricingCards = ({plans, prices}) => (
  <div className="grid gap-6 md:grid-cols-3">
    {plans.map((plan) => {
      const Icon = plan.icon;
      const price = prices[plan.priceKey];

      return (
        <div key={plan.name} className={`relative flex h-full flex-col rounded-[28px] border p-8 shadow-sm transition-all duration-300 ${plan.highlighted ? 'border-transparent bg-gradient-to-br from-[#0D649A] to-[#12395B] text-white shadow-xl' : 'border-[rgba(15,23,42,0.08)] bg-white hover:shadow-md'}`}>
          {plan.badge ? <span className="absolute right-0 top-0 rounded-bl-2xl bg-[#0D649A] px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-white">{plan.badge}</span> : null}
          <div className="mb-8 mt-2 flex items-center gap-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${plan.highlighted ? 'bg-white/10 text-white' : 'bg-[#F0F9FF] text-[#0D649A]'}`}>
              {Icon ? <Icon className="h-6 w-6" /> : null}
            </div>
            <div>
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className={`text-[11px] font-bold uppercase tracking-[0.15em] ${plan.highlighted ? 'text-white/80' : 'text-[var(--ifm-color-emphasis-500)]'}`}>{plan.subtitle}</p>
            </div>
          </div>
          <div className="mb-10 flex items-baseline gap-1">
            <span className={`text-[48px] font-bold leading-none ${plan.highlighted ? 'text-white' : 'text-[#0D649A]'}`}>{price}</span>
            {price !== 'Custom' ? <span className={plan.highlighted ? 'text-white/80' : 'text-[var(--ifm-color-emphasis-500)]'}>/mo</span> : null}
          </div>
          <div className="mb-10 flex-1 space-y-4">
            {plan.features.map((feature) => (
              <div key={feature.text} className="flex items-start gap-3">
                <Check className={`mt-1 h-4 w-4 ${feature.included ? (plan.highlighted ? 'text-white' : 'text-[#0D649A]') : 'text-[var(--ifm-color-emphasis-400)]'}`} />
                <span className={`text-sm leading-6 ${feature.included ? (plan.highlighted ? 'font-semibold text-white' : 'font-semibold text-[var(--ifm-color-emphasis-900)]') : 'text-[var(--ifm-color-emphasis-500)]'}`}>{feature.text}</span>
              </div>
            ))}
          </div>
          <button className={`rounded-xl px-4 py-3 text-sm font-bold transition-all duration-300 ${plan.highlighted ? 'bg-white text-[#12395B]' : plan.buttonVariant === 'dark' ? 'bg-[#12395B] text-white' : 'border border-[rgba(15,23,42,0.08)] bg-white text-[#0D649A]'}`}>
            {plan.buttonText}
          </button>
        </div>
      );
    })}
  </div>
);

export const HeroPanel = ({badge, title, highlight, description, primaryButton, secondaryButton, image, stats, background = 'dark'}) => (
  <div className={`relative mb-10 mt-5 overflow-hidden rounded-[32px] p-8 shadow-2xl md:p-12 ${background === 'dark' ? 'bg-[#0A1628] text-white' : 'bg-white text-[var(--ifm-color-emphasis-900)]'}`}>
    {image ? <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{backgroundImage: `url(${image})`}} /> : null}
    <div className="absolute inset-0 bg-gradient-to-r from-[#010B18] via-[#0A1A31]/90 to-transparent opacity-80" />
    <div className="relative z-10 max-w-3xl">
      {badge ? <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">{badge}</span> : null}
      <h1 className="mt-5 whitespace-pre-line text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
        {title} {highlight ? <span className="text-[#93C5FD]">{highlight}</span> : null}
      </h1>
      <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-white/80">{description}</p>
      {(primaryButton || secondaryButton) ? (
        <div className="mt-8 flex flex-wrap gap-4">
          {primaryButton ? <button className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0A1628]">{primaryButton}</button> : null}
          {secondaryButton ? <button className="rounded-xl border border-white/30 bg-transparent px-6 py-3 text-sm font-bold text-white">{secondaryButton}</button> : null}
        </div>
      ) : null}
      {stats ? <div className="mt-8">{Array.isArray(stats) ? <div className="grid gap-3 md:grid-cols-3">{stats.map((item) => <div key={item.label} className="rounded-2xl bg-white/10 px-4 py-3 backdrop-blur"><div className="text-lg font-bold text-white">{item.value}</div><div className="text-[10px] uppercase tracking-[0.18em] text-white/60">{item.label}</div></div>)}</div> : <div className="rounded-2xl bg-white/10 p-4 backdrop-blur"><div className="text-sm font-semibold text-white/80">{stats.title}</div><div className="mt-2 text-2xl font-bold text-white">{stats.label}: {stats.value}</div><p className="mt-2 text-sm text-white/70">{stats.description}</p></div>}</div> : null}
    </div>
  </div>
);

export const SimpleTable = ({rows, columns}) => (
  <div className="overflow-hidden rounded-[28px] border border-[rgba(15,23,42,0.08)] bg-white shadow-sm">
    <table className="w-full text-sm">
      <thead className="bg-[rgba(13,100,154,0.04)]">
        <tr>
          {columns.map((column) => <th key={column} className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ifm-color-emphasis-500)]">{column}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex} className="border-t border-[rgba(15,23,42,0.06)]">
            {Object.values(row).map((value, cellIndex) => <td key={cellIndex} className="px-6 py-4 text-[13px] text-[var(--ifm-color-emphasis-700)]">{value}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const ToolPanel = ({title, description, children, action}) => (
  <div className="rounded-[28px] border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-sm">
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h3 className="text-xl font-bold text-[var(--ifm-color-emphasis-900)]">{title}</h3>
        <p className="mt-1 text-sm leading-7 text-[var(--ifm-color-emphasis-700)]">{description}</p>
      </div>
      {action ? <button className="rounded-xl border border-[rgba(15,23,42,0.08)] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0D649A]">{action}</button> : null}
    </div>
    {children}
  </div>
);

export { PageHeader, StatCard };
