'use client'
import { client } from '@/sanity/lib/client';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/slices/cartSlice';
import { toast } from 'react-hot-toast';
const getProducts = async () => {
  return await client.fetch(\*[_type == "product"]{
    _id, name, price, "imageUrl": mainImage.asset->url
  }\);
};
export default async function ScoutShop() {
  const products = await getProducts();
  const dispatch = useDispatch();
  return (
    <div className="min-h-screen bg-gray py-15 px-4 sm:px-7.5">
      <div className="max-w-container mx-auto">
        <h1 className="text-heading-3 font-bold text-dark text-center mb-12 uppercase tracking-tight">
          „ Ã— «·›ÂÊœ «·ﬂ‘›Ì
        </h1>
        <div className="grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product: any) => (
            <div key={product._id} className="group bg-white p-5 rounded-2xl shadow-2 hover:shadow-3 transition-all duration-300 border border-gray-3">
              <div className="relative overflow-hidden rounded-xl bg-gray-2 aspect-square">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="mt-5">
                <h3 className="text-custom-lg font-bold text-dark-2 uppercase">{product.name}</h3>
                <p className="mt-2 text-custom-2xl font-bold text-green">{product.price} EGP</p>
              </div>
              <button
                onClick={() => {
                  dispatch(addToCart(product));
                  toast.success(' „  «·≈÷«›… ··”·…! ??');
                }}
                className="mt-6 w-full bg-green hover:bg-green-dark text-white py-3 rounded-lg font-bold transition-colors shadow-1"
              >
                ≈÷«›… ··”·…
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
