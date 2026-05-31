import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import DbtContent from '@site/src/content/pages/dbt.mdx';

export default function DbtPage() {
  return (
    <RoutePage title="dbt" description="Automate your dbt runs, visualize complex data lineage, and ensure top-tier data quality with zero infrastructure overhead.">
      <MDXContent>
        <DbtContent />
      </MDXContent>
    </RoutePage>
  );
}