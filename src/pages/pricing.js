import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import PricingContent from '@site/src/content/pages/pricing.mdx';

export default function PricingPage() {
  return (
    <RoutePage title="Pricing" description="Flexible pricing plans for every team">
      <MDXContent>
        <PricingContent />
      </MDXContent>
    </RoutePage>
  );
}