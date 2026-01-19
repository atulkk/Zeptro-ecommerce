import axios from "axios";
import { createContext, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://fakestoreapi.com/products?limit=150"
      );
      setData(res.data);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );
      setCategories(res.data);
    } catch (error) {
      console.error("Category Error:", error);
    }
  };

  const fetchProductsByCategory = async (category) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://fakestoreapi.com/products/category/${category}`
      );
      setData(res.data);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DataContext.Provider
      value={{
        data,
        categories,
        loading,
        fetchAllProducts,
        fetchCategories,
        fetchProductsByCategory,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
