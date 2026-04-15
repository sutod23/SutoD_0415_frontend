import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import axios from "axios";

export const HajoSinglePage = () => {
  const { name } = useParams();
  const [hajo, setHajo] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5014/api/Hajo/ByName/" + name)
      .then((res) => setHajo(res.data))
      .catch((err) => console.log(err));
  }, [name]);

  if (!hajo) return <div className="text-center">Betöltés...</div>;

  return (
    <div className="p-5 text-center">
      <div className="card p-4 m-auto" style={{ maxWidth: "400px" }}>
        <h2>{hajo.nev}</h2>
        <p>Osztály: {hajo.osztaly}</p>
        <p>Felavatva: {hajo.felavatva}</p>
        <p>Ágyúk száma: {hajo.agyukSzama}</p>
        <p>Kaliber: {hajo.kaliber}</p>
        <p>Víz kiszorítás: {hajo.vizkiszoritas}</p>

        <NavLink to="/">
          <button className="btn btn-primary mt-3">
            Vissza
          </button>
        </NavLink>
      </div>
    </div>
  );
};