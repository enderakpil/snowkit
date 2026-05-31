import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import MicroBatchContent from '@site/src/content/pages/micro-batch.mdx';

export default function MicroBatchPage() {
  return (
    <RoutePage title="Micro Batch" description="Near real-time data processing with efficient micro-batch patterns.">
      <MDXContent>
        <MicroBatchContent />
      </MDXContent>
    </RoutePage>
  );
}