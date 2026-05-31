import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import PerformanceContent from '@site/src/content/pages/performance.mdx';

export default function PerformancePage() {
  return (
    <RoutePage title="Performance" description="Monitor query performance and resource usage">
      <MDXContent>
        <PerformanceContent />
      </MDXContent>
    </RoutePage>
  );
}