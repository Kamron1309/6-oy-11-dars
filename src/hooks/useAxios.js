import axios from "axios";
import { useEffect, useState } from "react";

export const useAxios = (url) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://dummyjson.com/${url}`)
      .then((res) => setData(res.data.products))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, [url]);

  return { loading, error, data };
};