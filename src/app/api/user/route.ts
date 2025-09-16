import { User } from "@/types";

const users: User[] = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
    { id: 3, name: "Alice Johnson" },
]

export async function GET() {
    return new Response(JSON.stringify({ users }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    })
}
export async function POST(request: Request) {
    const { name } = await request.json();
    const newUser: User = {
        id: users.length + 1,
        name
    };
    users.push(newUser);
    return new Response(JSON.stringify({ user: newUser }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
    });
}
