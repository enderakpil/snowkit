import React from "react";
import PageHeader from "@site/src/components/PageHeader";
import StatCard from "@site/src/components/StatCard";
import { CardGrid, SectionTitle } from "@site/src/components/snowkit/sections";

export default function AccountManagementPage({
  header,
  organizationHierarchies,
  identitySSO,
  systemStatus,
  integrations,
  guardrails,
}) {
  return (
    <>
      <PageHeader title={header?.title} description={header?.description} />

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <SectionTitle
            title={organizationHierarchies?.title}
            description={organizationHierarchies?.description}
          />
          <div className="grid gap-4 md:grid-cols-2">
            {(organizationHierarchies?.nodes || []).map((node) => (
              <div
                key={node.name}
                className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-sm"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-lg font-bold">{node.name}</h3>
                  {node.isRoot ? (
                    <span className="text-xs font-semibold uppercase text-[var(--ifm-color-primary)]">
                      ROOT
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-[var(--ifm-color-emphasis-700)]">
                  {node.subtitle}
                </p>
                {node.accounts ? (
                  <div className="mt-3 text-sm font-semibold">
                    {node.accounts}
                  </div>
                ) : null}
                {node.policyStatus ? (
                  <div className="mt-1 text-xs uppercase text-[var(--ifm-color-emphasis-500)]">
                    {node.policyStatus}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle title={identitySSO?.title} />
          <div className="space-y-3">
            {(identitySSO?.providers || []).map((p) => (
              <div
                key={p.name}
                className="rounded-lg border border-[rgba(15,23,42,0.06)] bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-sm text-[var(--ifm-color-emphasis-500)]">
                      {p.status}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-4">
              <StatCard
                label={systemStatus?.title}
                value={systemStatus?.uptime}
                change={systemStatus?.trend}
                trend={"up"}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <SectionTitle
          title={integrations?.title}
          description={integrations?.description}
        />
        <CardGrid
          items={(integrations?.services || []).map((s) => ({
            title: s.name,
            description: s.description,
            badge: s.status,
          }))}
          columns={"grid-cols-1 md:grid-cols-3"}
        />
      </div>
    </>
  );
}