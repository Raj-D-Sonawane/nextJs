import Image from "next/image";

type Props = {
    params: Promise<{ id: string }>
}
const getProduct = async (id: string) => {
    return await fetch(`https://dummyjson.com/products/${id}`)
        .then((res) => res.json())
        .then((res) => res)
        .catch((err) => console.log(err))
}




export default async function ProductPage(props: Props) {
    const { params } = props
    const product = await getProduct((await params).id)
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">{product?.title}</h1>
            <Image
                width={300}
                height={300}
                src={product?.thumbnail}
                alt={product?.title}
                className="w-full h-auto mb-4"
            />
        </div>

    )
}

