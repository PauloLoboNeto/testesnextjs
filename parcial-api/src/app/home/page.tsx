import React from "react";
import { Posts } from "../componentes/posts";
import { ListPostsServer } from "../componentes/list-posts";
import ListPostStaticProps from "../componentes/list-post-staticprops";
export default function HomeComponent() {

  return (
    <div>
      <h1>Titulo 1</h1>
      <h2>Titulo 2</h2>
      <p>paragrafo simples</p>


      <Posts />

      <ListPostsServer />

      <ListPostStaticProps></ListPostStaticProps>

      <p>paragrafo complexo</p>
      <span>span simples</span>
      <br />
      <span>span complexo</span>
    </div>
  );
}
