import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import OpenFlowContent from '@site/src/content/pages/openflow.mdx';

export default function OpenFlowPage() {
  return (
    <RoutePage title="OpenFlow" description="High-throughput event streaming and architectural flow management.">
      <MDXContent>
        <OpenFlowContent />
      </MDXContent>
    </RoutePage>
  );
}