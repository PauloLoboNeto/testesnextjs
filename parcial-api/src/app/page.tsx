"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [count, setCount] = useState(0);

  // Só irá baixar e executar depois do HTML estar na tela
  useEffect(() => {
    console.log("mounted");

    const isBrowser = typeof window !== "undefined";
    if (isBrowser) {
      window.document
        .getElementById("cor")
        ?.setAttribute("style", "background-color: red");
    }
  }, []);

    useEffect(() => {
    console.log("mounted, count:", count);
  }, [count]);

  const click = () => router.push("/home");
  const clickHome2 = () => router.push("/home2");
  const changeCount = () => setCount(count + 1);

  return (
    <>
      <h1>principal page</h1>
      <h1>principal page</h1>
      <h1>principal page</h1>
      <h1 id="cor" onClick={click}>
        Ir para Home
      </h1>
      <h1 onClick={changeCount}>Change counter</h1>
      <h1 onClick={clickHome2}>Ir para Home2</h1>
      <h1>principal page</h1>
      <h1>principal page</h1>
      <h1>principal page</h1>
      <h1>principal page</h1>
      <h1>principal page</h1>
    </>
  );
}
