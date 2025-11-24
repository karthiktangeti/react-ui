import React, { useState } from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import Collection from "../components/Collection";
import WomenCollection from "../components/WomenCollection";
import Fotter from "../components/Fotter";
import { Gents, Ladies } from "../data";
const Mainpage = () => {
  const [gentsFashion, setGentsFashion] = useState(Gents);
  const [ladiesFashion, setLadiesFashion] = useState(Ladies);
  return (
    <div>
      <Header />
      <Banner />
      <Collection gentsFashion={gentsFashion} />
      <WomenCollection ladiesFashion={ladiesFashion} />
      <Fotter />
    </div>
  );
};

export default Mainpage;
