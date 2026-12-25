import { Layout } from '../components/Layout';

export function NotFound() {
  return (
    <Layout>
      <div className="my-auto py-14">
        <h1 className="headline">This page doesn’t exist</h1>
        <p className="mt-6 text-xl">
          <a href="/" className="link underline">
            Go to the homepage
          </a>
        </p>
      </div>
    </Layout>
  );
}
