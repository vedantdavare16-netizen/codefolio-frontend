import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./Portfolio.css";
import Minimal from "../templates/Minimal";
import Modern from "../templates/Modern";



function Portfolio() {
  const { username } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`https://codefolio-backend-production.up.railway.app/api/auth/portfolio/${username}`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [username]);

  if (!data) return <h2>Loading...</h2>;
  const templateMap = {
  minimal: Minimal,
  modern: Modern,
};

const Layout = templateMap[data.templateId] || Minimal;

// 👇 FINAL RETURN
return <Layout data={data} />;
}

export default Portfolio;