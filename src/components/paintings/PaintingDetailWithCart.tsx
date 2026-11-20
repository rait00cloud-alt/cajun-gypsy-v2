import { CartProvider } from "../Shop/CartContext";
import PaintingDetail from "./PaintingDetail";

export default function PaintingDetailWithCart({ id }: { id: string }) {
  return (
    <CartProvider>
      <PaintingDetail id={id} />
    </CartProvider>
  );
}
