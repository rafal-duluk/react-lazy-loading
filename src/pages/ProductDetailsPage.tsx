import { useParams } from "react-router-dom";

export default function ProductDetailsPage() {
  const { id } = useParams();

  return (
    <div>
      <h2>Product Details</h2>
      <p>Showing details for product with ID: {id}</p>
    </div>
  );
}
