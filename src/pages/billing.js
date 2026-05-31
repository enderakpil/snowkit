import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import BillingContent from '@site/src/content/pages/billing.mdx';

export default function BillingPage() {
  return (
    <RoutePage title="Pricing" description="Choose the perfect plan for your Snowflake data operations">
      <MDXContent>
        <BillingContent />
      </MDXContent>
    </RoutePage>
  );
}