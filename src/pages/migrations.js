import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import MigrationsContent from '@site/src/content/pages/migrations.mdx';

export default function MigrationsPage() {
  return (
    <RoutePage title="Migrations" description="Discover how Snowkit simplifies the complex transition between legacy systems and modern cloud architectures.">
      <MDXContent>
        <MigrationsContent />
      </MDXContent>
    </RoutePage>
  );
}