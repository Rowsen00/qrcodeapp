import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

function ComputerDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [qr, setQr] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/computers/${id}`)
      .then((res) => setData(res.data))
      .catch(() => alert("Haryt informasyalary alynmady"));
  }, [id]);

  const getQr = () => {
    axios
      .get(`${API_URL}/computers/${id}/qrcode`)
      .then((res) => setQr(res.data))
      .catch(() => alert("QR kod alynmady"));
  };

  if (!data) return <p>Maglumat cekip bolonok yada maglumat yok</p>;

  return (
    <div className="p-4 max-w-3xl bg mx-auto">
      
      <Link to="/" className="text-blue-600">
        Yza
      </Link>

      <div className="bg-black/10  p-4 rounded-xl shadow mt-4">
       
        <h1 className="text-2xl font-bold mb-4">{data.name}</h1>

        <div className="flex gap-4">
          <img
            src={data.photoUrl}
            alt={data.name}
            className="w-48  rounded-lg"
          />

          <div>
            <p>
              <b>Seri No:</b> {data.serialNumber}
            </p>
            <p>
              <b>Manufactured year:</b> {data.year}
            </p>
            <p>
              <b>Color:</b> {data.color}
            </p>
            <p className="mt-2">{data.about || "."}</p>
          </div>
        </div>

        {/*QR kod bölümü*/}
        <div className="mt-6 text-center">
          {qr ? (
            // eger qr ko bar bolsa surat gorkez
            <img src={qr} alt="QR Kod" className="w-40 h-40 mx-auto" />
          ) : (
            // img yok bolsa butonu gorkez
            <button onClick={getQr} className="bg-blue-500 text-white px-4 py-2 rounded">QR CODE</button>
          )}
        </div>
      </div>
    </div>
  );
}
export default ComputerDetail;