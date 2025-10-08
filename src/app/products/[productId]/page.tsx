
export default async function productDetails({
    params,
}: {
    params: { productId: string };
}) {
    const productId = params.productId;
    return <h1>Details about product {productId}</h1>
}