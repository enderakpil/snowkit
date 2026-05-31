import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import PerformanceManagementContent from '@site/src/content/pages/performance-management.mdx';

export default function PerformanceManagementPage() {
  return (
    <RoutePage title="Performance Management" description="Maximize query performance and optimize compute utilization">
      <MDXContent>
        <PerformanceManagementContent />
      </MDXContent>
    </RoutePage>
  );
}