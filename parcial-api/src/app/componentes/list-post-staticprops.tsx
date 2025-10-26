/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function ListPostStaticProps() {
  const resposta = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await resposta.json();
  return (
    <>
      { posts.slice(0,1).map((post: any, index: number) => (
        <h4 key={index} style={{ backgroundColor: "black", color: "white" }}>
          {post.title.slice(0, 10)} - Montado de forma estática porque faz a chamada sem useEffect e sem useClient
        </h4>
      ))}
    </>
  );
}
