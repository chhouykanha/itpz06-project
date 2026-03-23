import Header from "../components/Header";
import Footer from "../components/Footer";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
function ProductDetail() {
  const route = useParams()
  const [product, setProduct] = useState({})
  const getSingleProduct = async () => {
    const response = await fetch(`https://fakestoreapi.com/products/${route.id}`)
    const data = await response.json()
    console.log(data)
    setProduct(data)
  }
  useEffect(() => {
     getSingleProduct()
  },[])

  return (
    <>
      <Header></Header>
      <div className="max-w-7xl mx-auto px-6 py-8 h-screen">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-6">
          Home &gt; Product &gt; {product?.title}
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <div className="border border-gray-300 rounded-lg p-2 flex justify-center">
            <img
              src={product?.image}
              alt="Fjallraven Backpack"
              className="w-[50%]"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="uppercase text-gray-500 text-sm tracking-wide mb-2">
              {product?.category}
            </p>

            <h1 className="text-3xl font-semibold mb-4">
              {product?.title}
            </h1>

            <p className="text-2xl font-bold mb-6">${product?.price}</p>

            {/* Quantity + Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border rounded-md">
                <button className="px-3 py-1 text-lg">-</button>
                <span className="px-4">3</span>
                <button className="px-3 py-1 text-lg">+</button>
              </div>

              <button className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-2 rounded-md">
                Add to cart
              </button>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product?.description}
            </p>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}
export default ProductDetail;
