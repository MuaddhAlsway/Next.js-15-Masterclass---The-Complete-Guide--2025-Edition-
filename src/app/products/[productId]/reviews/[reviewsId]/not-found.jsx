'use client'
import { usePathname } from "next/navigation"
function notfound() {
  const pathname = usePathname()
  const productId = pathname.split('/')[2]
  const reviewId = pathname.split('/')[4]
  console.log("Product ID:", productId) // Log the productId for debugging
  return (
    <div>
        <h1>Reviews {reviewId} not Found for {productId}</h1>
   
    </div>
  )
}
export default notfound