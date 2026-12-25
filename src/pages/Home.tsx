import { Layout } from '../components/Layout';

export function Home() {
  return (
    <Layout>
      <h1 className="headline my-auto py-14">Open-source tech for the public good</h1>
      <section aria-labelledby="wu" className="border-t-2 border-ink pt-5">
        <h2 id="wu" className="text-3xl font-bold tracking-tight">
          <a href="https://wu.dstrml.org" className="link">
            Wu
          </a>
        </h2>
        <p className="mt-1 max-w-[36ch] text-lg leading-snug text-pretty">
          The fast, native code editor and agent workspace.
        </p>
      </section>
    </Layout>
  );
}
