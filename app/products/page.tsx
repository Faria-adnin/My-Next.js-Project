import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";
import ProductShowcase from "./_showcase/ProductShowcase";

export default function Product() {
    return (
        <ProductShowcase>
            <div className="space-y-8">
                {
                    <div className="space-y-8">
                        <header>
                            <h1 className="text-3xl font-bold text-slate-900">Port Products</h1>
                            <p className="mt-2 text-slate-600">Tools for container operations and port logistics.</p>
                        </header>
                        <nav aria-label="Products" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {products.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/products/${product.id}`}
                                    className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
                                >
                                    <Image
                                        src={product.image}
                                        alt={product.imageAlt}
                                        width={640}
                                        height={360}
                                        className="h-52 w-full object-cover"
                                    />
                                    <div className="p-5">
                                        <h2 className="text-xl font-semibold text-slate-900">{product.name}</h2>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
                                        <span className="mt-4 inline-block font-medium text-cyan-700">View full details →</span>
                                    </div>
                                </Link>
                            ))}
                        </nav>
                    </div>
                }
            </div>
        </ProductShowcase>
    );
}