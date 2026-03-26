import { useEffect, useState } from "react";
import axios from "axios";

function DataFetcher({ url }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(url);
        setData(response.data);
      } catch {
        setError("Помилка завантаження даних.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return (
    <div className="card">
      <h2>Data Fetcher</h2>

      {loading && <p>Завантаження даних...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && data && (
        <div className="result">
          <h3>Дані користувача:</h3>
          <p>
            <strong>Ім'я:</strong> {data.name}
          </p>
          <p>
            <strong>Email:</strong> {data.email}
          </p>
          <p>
            <strong>Телефон:</strong> {data.phone}
          </p>
          <p>
            <strong>Місто:</strong> {data.address.city}
          </p>
          <p>
            <strong>Компанія:</strong> {data.company.name}
          </p>
        </div>
      )}
    </div>
  );
}

export default DataFetcher;
