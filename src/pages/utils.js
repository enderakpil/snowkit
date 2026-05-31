import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import UtilsContent from '@site/src/content/pages/utils.mdx';

export default function UtilsPage() {
  return (
    <RoutePage title="Utils" description="Boost your team's productivity with a rich library of CLI tools, code generators, schema utilities, and automation scripts.">
      <MDXContent>
        <UtilsContent />
      </MDXContent>
    </RoutePage>
  );
}