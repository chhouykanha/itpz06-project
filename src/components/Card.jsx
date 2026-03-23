import { Link } from "react-router";

function Card({data}) {
 
  return (
      <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

        {/* Image Section */}
        <Link to={`/product/${data.id}`} className="relative bg-stone-50 h-60 flex items-center justify-center p-6 overflow-hidden">
          {/* Product Image */}
          <img
            src={data?.image}
            alt="Fjallraven Foldsack No. 1 Backpack"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Content */}
        <div className="p-4 border-t border-stone-100">

          {/* Category */}
          <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-1">
            {data?.category}
          </p>

          {/* Title */}
          <h2 className="text-sm font-semibold text-stone-800 leading-snug line-clamp-1 mb-2">
            {data?.title}
          </h2>


          {/* Price Row */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-base font-bold text-stone-900">${data?.price}</span>
          </div>

        </div>
      </div>
  );
}

export default Card;