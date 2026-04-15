import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const CsataPage = () => {
  const [hajok, setHajok] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5014/api/Csata/Resztvevok/Denmark Strait")
      .then((res) => setHajok(res.data))
      .catch((err) => console.log(err));
  }, []);

const navigate = useNavigate();

const handleDelete = (hajonev) => {
  const biztos = window.confirm("Biztosan szeretnéd törölni?");

  if (!biztos) return;

  fetch(`http://localhost:5014/api/Kimenet/KimenetTorles/Denmark Strait/${hajonev}`, {
    method: "DELETE",
  })
    .then(() => {
      alert("Sikeres törlés!");
      navigate("/");
    })
    .catch((err) => console.log(err));
};
  return (
    <div className="p-5 text-center">
      <h2>Denmark Strait</h2>

      {hajok.map((nev, index) => (
        <div key={index} className="card m-2 p-2 d-inline-block">
          {nev}
          <button className="btn btn-danger ms-2"onClick={() => handleDelete(nev)}>
            Törlés
            </button>
        </div>
      ))}
    </div>
  );
};