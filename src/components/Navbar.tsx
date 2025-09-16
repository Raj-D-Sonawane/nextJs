"use client"
import Link from "next/link"


export default function Navbar() {

    const items = [
        {
            name: 'Home',
            url: '/',
        },
        {
            name: 'About',
            url: '/about'
        },
        {
            name: 'Products',
            url: '/products'
        }

    ]

    return (
        <div>
            <nav className="bg-gray-800 p-4">
                <ul className="flex space-x-4">
                    {items.map((item) => (
                        <li key={item.name}>
                            <Link href={item.url} className="text-white hover:text-gray-400">{item.name}</Link>
                        </li>
                    ))}
                </ul>

            </nav>
        </div>
    )
}