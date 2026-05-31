import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import SqlEditorContent from '@site/src/content/pages/sql-editor.mdx';

export default function SqlEditorPage() {
  return (
    <RoutePage title="SQL Editor" description="Write and execute Snowflake queries">
      <MDXContent>
        <SqlEditorContent />
      </MDXContent>
    </RoutePage>
  );
}