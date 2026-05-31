import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function NotFoundPage() {
  return (
    <Layout title="404" description="Oops! Page not found">
      <main className="container flex min-h-[60vh] items-center justify-center py-16 text-center">
        <div>
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-[var(--ifm-color-emphasis-900)]">404</h1>
          <p className="mb-6 text-lg text-[var(--ifm-color-emphasis-700)]">Oops! Page not found</p>
          <Link className="text-[#0D649A] underline underline-offset-4 hover:opacity-80" to="/">
            Return to Home
          </Link>
        </div>
      </main>
    </Layout>
  );
}