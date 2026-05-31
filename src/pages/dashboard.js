import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import DashboardContent from '@site/src/content/pages/dashboard.mdx';

export default function DashboardPage() {
  return (
    <RoutePage title="Welcome to Snowkit" description="Your comprehensive toolkit for Snowflake data warehouse solutions">
      <MDXContent>
        <DashboardContent />
      </MDXContent>
    </RoutePage>
  );
}