import Heading from '@theme/Heading';

export default function PageHeader({ title, description, action, kicker }) {
  return (
    <div className="mb-8 flex flex-col gap-2">
      {kicker ? <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ifm-color-primary)]">{kicker}</p> : null}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <Heading as="h1" className="text-3xl font-bold tracking-tight text-[var(--ifm-color-emphasis-900)]">
            {title}
          </Heading>
          {description ? <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--ifm-color-emphasis-700)]">{description}</p> : null}
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </div>
  );
}
