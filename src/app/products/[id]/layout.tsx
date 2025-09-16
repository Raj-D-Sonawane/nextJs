import { Category } from "@/types";

export default async function ProductLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const categories = await fetch(
        "https://dummyjson.com/products/categories"
    ).then((res) => res.json())
    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {children}
            <h2 className="text-2xl font-bold mt-10 mb-4">
                <ul className="flex space-x-4 overflow-x-auto">
                    {categories.map((category: Category) => (
                        <li key={category.slug} className="whitespace-nowrap px-3 py-1 bg-gray-200 rounded-full">
                            <h3 className="text-lg font-medium text-gray-700">{category.name}</h3>
                        </li>
                    ))}
                </ul>
            </h2>
        </div>

    );
}