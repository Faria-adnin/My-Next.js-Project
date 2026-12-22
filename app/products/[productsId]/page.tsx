import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

type ProductDetailsProps = {
    params: Promise<{ productsId: string }>;
};

export default function ProductDetails({ params }: ProductDetailsProps) {
    return (
        <Suspense fallback={<p>Loading product details...</p>}>
            <ProductDetailsContent params={params} />
        </Suspense>
    );
}

async function ProductDetailsContent({ params }: ProductDetailsProps) {
    const { productsId } = await params;
    const product = products.find(({ id }) => id === productsId);

    if (!product) {
        notFound();
    }

    return (
        <article className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <Image
                src={product.image}
                alt={product.imageAlt}
                width={960}
                height={540}
                className="max-h-[28rem] w-full object-cover"
            />
            <div className="space-y-4 p-6 sm:p-8">
                <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>
                <p className="text-base leading-7 text-slate-700">{product.description}</p>
                <Link href="/products" className="inline-block font-medium text-cyan-700 hover:text-cyan-900">
                    ← Back to products
                </Link>
            </div>
        </article>
    );
}

// import {Metadata} from "next";
// type Props = {
//     params: Promise<{ productsId: string }>;
// };

// export const generateMetadata = async ({params,} : Props): Promise<Metadata> => {
//     const id = (await params).productsId;
//     return{
//         title: `Product Details - ${id}`,
//     }
// }

// export default async function ProductDetails({ params }: Props) {
//     const productsId = (await params).productsId;
//     return(
//         <div>
//             <h1>Details about product{productsId}</h1>
//         </div>
//     )
// }