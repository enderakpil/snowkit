import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import UtilitiesContent from '@site/src/content/pages/utilities.mdx';

export default function UtilitiesPage() {
  return (
    <RoutePage title="Utilities" description="SQL formatting and developer productivity utilities">
      <MDXContent>
        <UtilitiesContent />
      </MDXContent>
    </RoutePage>
  );
}