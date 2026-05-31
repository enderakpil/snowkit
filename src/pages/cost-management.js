import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import CostManagementContent from '@site/src/content/pages/cost-management.mdx';

export default function CostManagementPage() {
  return (
    <RoutePage title="Cost Management" description="Optimize your Snowflake spending with proven cost reduction strategies">
      <MDXContent>
        <CostManagementContent />
      </MDXContent>
    </RoutePage>
  );
}