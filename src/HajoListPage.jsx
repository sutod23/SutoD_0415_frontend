import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

export const HajoListPage = () => {
  const [hajok, setHajok] = useState([]);

  useEffect(() => {
    axios
      .get("https://localhost:7074/api/Hajo/All")
      .then((res) => setHajok(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-5 text-center">
      <h2>Csatahajók</h2>

      <div className="row">
        {hajok.map((hajo, index) => (
          <div className="col-sm-3" key={index}>
            <div className="card m-2 p-3">
              
                <NavLink to={"/hajo/" + hajo.nev}>
                <h5>{hajo.nev}</h5>
                </NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};