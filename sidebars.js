// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'DWH Solutions',
      items: [
        'lean-dwh-architecture',
        'micro-batch-processing',
        'openflow-pipeline-design',
        'dbt-setup-configuration',
      ],
    },
    {
      type: 'category',
      label: 'Best Practices',
      items: [
        'account-management-guide',
        'cost-optimization-playbook',
        'devops-for-snowflake',
        'migration-runbook',
        'performance-tuning-handbook',
      ],
    },
    {
      type: 'category',
      label: 'Gen AI',
      items: [
        'cortex-functions-overview',
        'document-ai-integration',
      ],
    },
  ],
};

export default sidebars;
