import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import QueryBuilderContent from '@site/src/content/pages/query-builder.mdx';

export default function QueryBuilderPage() {
  return (
    <RoutePage title="Query Builder" description="Visually construct Snowflake queries">
      <MDXContent>
        <QueryBuilderContent />
      </MDXContent>
    </RoutePage>
  );
}