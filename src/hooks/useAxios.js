// import axios from "axios";
// import { useEffect, useState } from "react";

// export const useAxios = (url) => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     setLoading(true);
//     axios
//       .get(`https://dummyjson.com/${url}`)
//       .then((res) => setData(res.data.products))
//       .catch((error) => setError(error))
//       .finally(() => setLoading(false));
//   }, [url]);

//   return { loading, error, data };
// };



import axios from "axios";
import { useEffect, useState } from "react";

export const useAxios = (url) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    axios
      .get(`https://dummyjson.com/${url}`)
      .then((res) => {
        // Handle different response structures
        if (res.data.products !== undefined) {
          setData(res.data.products);
        } else if (Array.isArray(res.data)) {
          setData(res.data);
        } else {
          setData([res.data]);
        }
      })
      .catch((error) => {
        setError(error);
        console.error('API Error:', error);
      })
      .finally(() => setLoading(false));
  }, [url]);

  return { loading, error, data };
};