"use client";

import React, { Suspense, useEffect, useState } from "react";

export default function HomeComponent() {
  const [posts, setPost] = useState<string>();

  const LazyPosts = React.lazy(() =>
    import("../componentes/suspenseexample").then((mod) => ({
      default: mod.SuspenseExample,
    }))
  );

  useEffect(() => {
    console.log("Home2 component mounted");
    setTimeout(() => {
      const fetchPosts = async () => {
        const resposta = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        const posts = await resposta.json();
        setPost(posts[0].title);
      };

      fetchPosts();
    }, 3000);
  }, []);

  return (
    <div>
      <h1>Titulo 1</h1>
      <h2>Titulo 2</h2>
      <p>paragrafo simples</p>

      {/* método 1 */}
      <Suspense fallback={<h1 style={{ padding: "10px" }}>Carregando 1...</h1>}>
        <LazyPosts />
      </Suspense>

      {/* método 2 */}
      {/* método 2 - ao invés disso:*/}
      {/* {posts ? (
        <h1 style={{ padding: "10px" }}>{posts}</h1>
      ) : (
        <h1 style={{ padding: "10px" }}>Carregando 2...</h1>
      )} */}

      {/* método 2 - usar isso pra evitar re-mount do elemento inteiro. Faz com que o elemento seja renderizado e só mude o valor*/}
      <h1 style={{ padding: "10px" }}>{posts ?? "Carregando 2..."}</h1>

      {/* método 3 */}
      {/* o react renderiza o padding, mas não tem elemento até que seja retornado pela api, ficando um espaço em branco */}
      <h1 style={{ padding: "10px", backgroundColor: 'pink' }}>{posts}</h1>

      <p>paragrafo complexo</p>
      <span>span simples</span>
      <br />
      <span>span complexo</span>
    </div>
  );
}