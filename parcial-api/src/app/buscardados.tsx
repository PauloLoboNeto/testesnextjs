/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

// Cria um resource pattern para lançar uma promise e enganar o react, suspendendo até o fetch terminar
export function createPostsResource() {
  let status = "pending";
  let result: any;
  const suspender = fetch("https://jsonplaceholder.typicode.com/posts")
    .then((r) => r.json())
    .then((data) => new Promise((resolve) => setTimeout(() => resolve(data), 3000)))
    .then(
      (data) => {
        status = "success";
        result = data;
      },
      (err) => {
        status = "error";
        result = err;
      }
    );

  return {
    read() {
      if (status === "pending") throw suspender;
      if (status === "error") throw result;
      return result;
    },
  };
}