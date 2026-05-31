import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import LeanDwhContent from '@site/src/content/pages/lean-dwh.mdx';

export default function LeanDwhPage() {
  return (
    <RoutePage title="Lean DWH" description="Lean DWH is a cloud-native framework designed for speed, agility, and massive scalability.">
      <MDXContent>
        <LeanDwhContent />
      </MDXContent>
    </RoutePage>
  );
}