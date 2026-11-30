import { Route, Routes } from "react-router-dom";
import PageCategories from "./pages/PageCategories";
import HomePage from "./pages/HomePage";
import Details from "./pages/Details";
import Layout from "./layout/Layout";
import AddProduct from "./pages/AddProduct";



export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<Details />} />
        <Route path="/categories" element={<PageCategories />} />
        <Route path="/addproduct" element={<AddProduct />} />
      </Routes>
    </Layout>
  );
}