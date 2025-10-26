/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { createPostsResource } from "../buscardados";

// Cria o resource uma única vez (fora do render)
const postsResource = createPostsResource();

// Componente que lê os dados — ele “suspende” enquanto o fetch não termina
export function DadosPosts() {
  const posts = postsResource.read();

  return (
    <ul>
      {posts.slice(0, 10).map((p: any) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}