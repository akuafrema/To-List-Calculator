import React from "react";
import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="mt-5 text-center font-sans">
      <h1 className=" text-rose-900 mb-5 text-center p-5 text-bold"> Welcome! </h1>
        <h2 className="text-center">
        Want to organize your activities without having to forget? 
        </h2>
      <Link to="/todo" > Click here to get started </Link>
    </div>
  );
}

export default Home;
