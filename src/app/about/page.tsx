'use client'
import { useRouter } from "next/navigation"

export default function AboutPage() {
    const router = useRouter()
    return (
        <div>
            <h1>About Page</h1>
            <p>Lorem ipsum dolor sit
                amet consectetur adipisicing elit.
                Tempora atque facere quibusdam at,
                incidunt, accusantium repellendus
                , nemo id minus exercitationem
                fugiat quaerat placeat! Sed
                quisquam iste rerum obcaecati,
                pariatur atque?</p>
            <button
                onClick={() => router.push('/')}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                go back to home
            </button>
        </div>
    )
}
