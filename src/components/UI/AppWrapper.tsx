import type { ReactNode } from "react";
import HeaderComponent from "./Header";
import FooterComponent from "./Footer";
import { CartProvider } from "../Shop/CartContext";
import CartSidebar from "../Shop/CartSidebar";
import { usePathname } from "./usePathname";

export default function AppWrapper({
  children,
  hideHeader = false,
  hideFooter = false,
}: {
  children: ReactNode;
  hideHeader?: boolean;
  hideFooter?: boolean;
}) {
  const pathname = usePathname();

  return (
    <CartProvider>
      {!hideHeader && <HeaderComponent />}
      <main className={hideHeader ? "" : "pt-14"}>{children}</main>
      {!hideFooter && pathname !== "/shop" && <FooterComponent />}
      <CartSidebar />
    </CartProvider>
  );
}
