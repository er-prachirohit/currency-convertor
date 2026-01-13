import { useEffect, useState } from "react";

function useCurrencyConvertor(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    fetch(
      `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("API Error");
        }
        return res.json();
      })
      .then((res) => {
        setData(res[currency]);
      })
      .catch((error) => {
        console.error("Currency API Error:", error);
        setData({});
      });
  }, [currency]);

  return data;
}

export default useCurrencyConvertor;
