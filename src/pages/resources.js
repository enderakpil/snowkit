import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import ResourcesContent from '@site/src/content/pages/resources.mdx';

export default function ResourcesPage() {
  return (
    <RoutePage title="Resources" description="Documentation, guides, and community resources">
      <MDXContent>
        <ResourcesContent />
      </MDXContent>
    </RoutePage>
  );
}