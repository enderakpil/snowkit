import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import DocumentationContent from '@site/src/content/pages/documentation.mdx';

export default function DocumentationPage() {
  return (
    <RoutePage title="Documentation" description="Comprehensive guides, tutorials, and API references">
      <MDXContent>
        <DocumentationContent />
      </MDXContent>
    </RoutePage>
  );
}