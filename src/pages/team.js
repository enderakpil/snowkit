import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import TeamContent from '@site/src/content/pages/team.mdx';

export default function TeamPage() {
  return (
    <RoutePage title="Team" description="Meet the minds behind Snowkit Tech.">
      <MDXContent>
        <TeamContent />
      </MDXContent>
    </RoutePage>
  );
}