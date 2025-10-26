/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";

//como usa useeffet e useclient, ele só carrega no cliente
//isso é para evitar o re-render da home inteira quando o post é carregado
export function ListPostsServer() {
  const [posts, setPost] = useState<any[]>([]);

  useEffect(() => {
    console.log("Posts component mounted");
    setTimeout(() => {
      const fetchPosts = async () => {
        const resposta = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        const posts = await resposta.json();
        setPost(posts);
      };

      fetchPosts();
    }, 4000);
  }, []);

  return (
    <>
      {posts.slice(0, 1).map((post: any, index: number) => (
        <h3 key={index} style={{ backgroundColor: "blue", color: "white" }}>
          {post.title.slice(0, 10)} Montado após fazer buscar em tempo de execução
        </h3>
      ))}
    </>
  );
}
