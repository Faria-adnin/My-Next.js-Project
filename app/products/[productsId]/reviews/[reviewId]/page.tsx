import { Suspense } from "react";
import { notFound } from "next/navigation";

type ProductReviewProps = {
    params: Promise<{ productsId: string; reviewId: string }>;
};

export default function ProductReview({ params }: ProductReviewProps) {
    return (
        <Suspense fallback={<p>Loading product review...</p>}>
            <ProductReviewContent params={params} />
        </Suspense>
    );
}

async function ProductReviewContent({ params }: ProductReviewProps) {
    const {productsId, reviewId} = await params;    
    if (parseInt(reviewId) > 100){
        notFound();
    }
    return(
        <div>
            <h1>Product Review</h1>
            <p>Product ID: {productsId}</p>
            <p>Review ID: {reviewId}</p>
        </div>
    )
}