
import { useEffect, useState } from "react";
import type { ApiResponse, IProduct } from "../types/Product.Types";
import api from "../config/api";

const useProducts = () => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await api.get<ApiResponse>("/api/product/view");

        setProducts(response.data.data);
      } catch (err) {
        console.log(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  return { loading, error, products };
};

export default useProducts;
