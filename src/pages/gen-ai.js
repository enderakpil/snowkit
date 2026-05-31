import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import GenAiContent from '@site/src/content/pages/gen-ai.mdx';

export default function GenAiPage() {
  return (
    <RoutePage title="Gen AI" description="Harness the full power of Snowflake Cortex and large language models.">
      <MDXContent>
        <GenAiContent />
      </MDXContent>
    </RoutePage>
  );
}