import Link from 'next/link'
import React from 'react'
import { Product } from '@/types'

export default async function ProductsPage() {
    const products = await fetch("https://dummyjson.com/products", { cache: "no-store" })
        .then(res => res.json())
        .then((data) => data.products)

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Title */}
            <h1 className="text-4xl font-extrabold text-center text-[#163f45] mb-10">
                🛍️ Products Page
            </h1>

            {/* Grid Layout */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product: Product) => (
                    <li
                        key={product.id}
                        className="border rounded-2xl p-5 shadow-md bg-white hover:shadow-xl transition-all duration-300"
                    >
                        <Link href={`/products/${product.id}`}>
                            <div className="space-y-3">
                                {/* Image */}
                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="w-full h-48 object-cover rounded-lg"
                                />

                                {/* Title */}
                                <h2 className="text-xl font-semibold text-gray-800 hover:text-[#163f45]">
                                    {product.title}
                                </h2>

                                {/* Description */}
                                <p className="text-gray-600 text-sm line-clamp-2">
                                    {product.description}
                                </p>

                                {/* Price */}
                                <p className="text-lg font-bold text-green-600">
                                    ${product.price}
                                </p>

                                {/* Button */}
                                <button className="w-full bg-[#163f45] text-white py-2 rounded-lg hover:bg-[#196155] transition-colors">
                                    View Details
                                </button>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
