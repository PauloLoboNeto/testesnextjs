/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Suspense, useEffect, useState } from "react";
import { DadosPosts } from "./obterpostsparasuspense";

const shimmerStyle = {
  width: "600px",
  height: "44px",
  background:
    "linear-gradient(90deg, #f0f0f0 25%,rgb(90, 88, 88) 37%, #f0f0f0 63%)",
  animation: "shimmer 2s ease infinite",
  backgroundSize: "200% 100%",
};

//deixar o componente separado evita o re-mount de todo o componente pai quando ele atualiza
// assim ele só remonta ele mesmo
export function Posts() {
  const [posts, setPost] = useState<string>();

  useEffect(() => {
    console.log("Posts component mounted");
    const fetchPosts = async () => {
      const resposta = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const posts = await resposta.json();
      setPost(posts[0].title);
    };

    fetchPosts();
  }, []);

  const shimmer = (texto: string) => (
    <>
      <p>{texto}</p>
      <div style={shimmerStyle}></div>
      <style>{`
            @keyframes shimmer {
              0% {
                background-position: -70% 0;
              }
              100% {
                background-position: 140% 0;
              }
            }         
            `}</style>
    </>
  );

  return (
    <>
      {posts ? (
        <h3 style={{ backgroundColor: "red", color: "white" }}>
          {posts.slice(0, 10)} montado em runtime sem suspense
        </h3>
      ) : (
        shimmer("Carregando post sem suspense...")
      )}

      <div style={{ margin: "40px" }}></div>

      <Suspense fallback={shimmer("Carregando post com suspense...")}>
        <DadosPosts />
      </Suspense>
    </>
  );
}
