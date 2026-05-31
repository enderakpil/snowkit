import Layout from '@theme/Layout';

export default function RoutePage({ title, description, children }) {
  return (
    <Layout title={title} description={description}>
      <main className="container py-8 md:py-12">{children}</main>
    </Layout>
  );
}
