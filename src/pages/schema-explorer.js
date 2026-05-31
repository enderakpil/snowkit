import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import SchemaExplorerContent from '@site/src/content/pages/schema-explorer.mdx';

export default function SchemaExplorerPage() {
  return (
    <RoutePage title="Schema Explorer" description="Browse databases, schemas, and tables">
      <MDXContent>
        <SchemaExplorerContent />
      </MDXContent>
    </RoutePage>
  );
}