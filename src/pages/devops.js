import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import DevOpsContent from '@site/src/content/pages/devops.mdx';

export default function DevOpsPage() {
  return (
    <RoutePage title="DevOps" description="Automate, secure, and accelerate your infrastructure with Snowkit's high-velocity deployment engine.">
      <MDXContent>
        <DevOpsContent />
      </MDXContent>
    </RoutePage>
  );
}