import MDXContent from '@theme/MDXContent';
import RoutePage from '../components/snowkit/RoutePage';
import AccountManagementContent from '@site/src/content/pages/account-management.mdx';

export default function AccountManagementPage() {
  return (
    <RoutePage title="Arctic Multi-Account Governance" description="Centralize control over your global organizational hierarchy, identity providers, and deep technical integrations from a single unified control plane.">
      <MDXContent>
        <AccountManagementContent />
      </MDXContent>
    </RoutePage>
  );
}