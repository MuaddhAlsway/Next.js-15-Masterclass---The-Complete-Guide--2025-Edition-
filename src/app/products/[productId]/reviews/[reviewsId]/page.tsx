import { notFound } from "next/navigation";

export default function ProductReview({
  params,
}: {
  params: { productId: string; reviewsId: string };
}) {
  const { productId, reviewsId } = params;

  // ✅ Fix: parseInt must wrap the value, not the comparison
  if (parseInt(reviewsId) > 1000) {
    notFound();
  }

  return <h1>Review {reviewsId} for product {productId}</h1>;
}
