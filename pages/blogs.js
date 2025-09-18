import Head from "next/head";

const BlogsPage = ({ posts, timestamp }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Head>
        <title>SSR Blog Listing</title>
        <meta
          name="description"
          content="A list of blogs rendered with Server-Side Rendering (SSR) in Next.js"
        />
      </Head>

      <h1 className="text-4xl font-bold text-center mb-8 text-indigo-600">📝 SSR Blog Listing</h1>
      <p className="text-center text-gray-500 mb-10">Rendered at: {timestamp}</p>

      <div className="grid gap-8">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <h2 className="text-2xl font-semibold mb-2 text-indigo-700">{post.title}</h2>
            <p className="text-gray-700">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts = await res.json();

  const timestamp = new Date().toLocaleTimeString();

  return {
    props: { posts, timestamp },
  };
}

export default BlogsPage;
