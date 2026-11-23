import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ArrowLeft, Check, Loader2 } from "lucide-react";
import { useCart } from "./CartContext";

type Step = "cart" | "inquiry" | "sent";

type InquiryItem = {
  title: string;
  color?: string;
  quantity: number;
  image?: string;
};

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.28, ease: "easeInOut" },
} as const;

const inputClass =
  "w-full bg-transparent border-b border-black/20 py-2 font-helvetica text-sm text-black placeholder:text-black/30 focus:border-black focus:outline-none transition-colors";

export default function CartSidebar() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    closeCart,
  } = useCart();

  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentItems, setSentItems] = useState<InquiryItem[]>([]);
  const [sentName, setSentName] = useState("");

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Reset the drawer a moment after it closes so the exit animation plays.
  useEffect(() => {
    if (isCartOpen) return;
    const timeout = setTimeout(() => {
      setStep("cart");
      setError(null);
    }, 350);
    return () => clearTimeout(timeout);
  }, [isCartOpen]);

  // Prevent the page behind the drawer from scrolling while the cart is open.
  useEffect(() => {
    if (!isCartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isCartOpen]);

  const itemsForInquiry: InquiryItem[] = cartItems.map((item) => ({
    title: item.title,
    color: item.selectedVariantColor,
    quantity: item.quantity,
    image: item.selectedVariantImage || item.mainImg,
  }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          message,
          items: itemsForInquiry,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error || "The inquiry could not be sent. Please try again."
        );
      }

      setSentItems(itemsForInquiry);
      setSentName(name.trim());
      clearCart();
      setStep("sent");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "The inquiry could not be sent. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 z-[99] bg-black/30"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[100] w-full sm:w-[420px] bg-white text-black border-l border-black/10 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
              <div className="flex flex-col">
                <h2 className="font-helvetica font-[800] uppercase tracking-tight text-xl text-black">
                  {step === "cart"
                    ? "Inquiry list"
                    : step === "sent"
                      ? "Inquiry sent"
                      : "inquiry"}
                </h2>
                <p className="font-helvetica font-[500] uppercase tracking-tight text-xs text-black/60">
                  {step === "cart"
                    ? `${totalItems} ${totalItems === 1 ? "item" : "items"}`
                    : step === "sent"
                      ? "Sent"
                      : `${itemsForInquiry.length} ${
                          itemsForInquiry.length === 1 ? "item" : "items"
                        } to inquire`}
                </p>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="text-black hover:text-black/60 transition-colors cursor-pointer"
              >
                <X size={28} strokeWidth={2} />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {step === "cart" && (
                <motion.div
                  key="cart"
                  {...fade}
                  className="flex flex-col flex-1 min-h-0"
                >
                  {/* Items */}
                  <div className="flex-1 overflow-y-auto px-6 py-6">
                    {cartItems.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full gap-4">
                        <p className="font-helvetica font-[800] uppercase tracking-tight text-black/60">
                          Your inquiry list is empty
                        </p>
                        <button
                          onClick={closeCart}
                          className="border border-black/30 px-6 py-3 font-helvetica font-[800] uppercase tracking-tight text-xs text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                        >
                          Keep browsing
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col">
                        {cartItems.map((item) => {
                          const image = item.selectedVariantImage || item.mainImg;
                          return (
                            <motion.div
                              key={`${item.id}-${item.selectedVariantSku}`}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0 }}
                              className="flex gap-4 py-5 border-b border-black/10"
                            >
                              <div className="w-20 h-20 shrink-0 border border-black/10 bg-neutral-100 flex items-center justify-center">
                                {image && (
                                  <img
                                    src={image}
                                    alt={item.title}
                                    className="w-full h-full object-contain"
                                  />
                                )}
                              </div>

                              <div className="flex-1 flex flex-col justify-between min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex flex-col min-w-0">
                                    <p className="font-helvetica font-[800] uppercase tracking-tight text-sm text-black truncate">
                                      {item.title}
                                    </p>
                                    {item.selectedVariantColor && (
                                      <p className="font-helvetica font-[500] uppercase tracking-tight text-xs text-black/60">
                                        Color: {item.selectedVariantColor}
                                      </p>
                                    )}
                                  </div>
                                  <button
                                    onClick={() =>
                                      removeFromCart(
                                        item.id,
                                        item.selectedVariantSku
                                      )
                                    }
                                    aria-label={`Remove ${item.title} from cart`}
                                    className="text-black/60 hover:text-black transition-colors cursor-pointer shrink-0"
                                  >
                                    <Trash2 size={16} strokeWidth={2} />
                                  </button>
                                </div>

                                <div className="flex items-center justify-between mt-3">
                                  {/* Quantity stepper */}
                                  <div className="flex items-center border border-black/20">
                                    <button
                                      onClick={() =>
                                        updateQuantity(
                                          item.id,
                                          item.quantity - 1,
                                          item.selectedVariantSku
                                        )
                                      }
                                      aria-label="Decrease quantity"
                                      className="px-2 py-1 text-black hover:text-black/60 transition-colors cursor-pointer"
                                    >
                                      <Minus size={14} strokeWidth={2} />
                                    </button>
                                    <span className="px-3 py-1 font-helvetica font-[800] text-sm text-black border-x border-black/20 min-w-[32px] text-center">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() =>
                                        updateQuantity(
                                          item.id,
                                          item.quantity + 1,
                                          item.selectedVariantSku
                                        )
                                      }
                                      aria-label="Increase quantity"
                                      className="px-2 py-1 text-black hover:text-black/60 transition-colors cursor-pointer"
                                    >
                                      <Plus size={14} strokeWidth={2} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}

                        <button
                          onClick={clearCart}
                          className="self-start mt-4 font-helvetica font-[500] uppercase tracking-tight text-xs text-black/50 hover:text-black/80 transition-colors cursor-pointer"
                        >
                          Clear 
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  {cartItems.length > 0 && (
                    <div className="px-6 py-6 border-t border-black/10 flex flex-col gap-4">
                      <p className="font-helvetica font-[500] text-xs text-black/50 leading-relaxed">
                        Pricing and availability are shared by e-mail after your
                        inquiry.
                      </p>

                      <button
                        onClick={() => setStep("inquiry")}
                        className="w-full bg-black text-white py-4 font-helvetica font-[800] uppercase tracking-tight text-base hover:bg-black/80 transition-colors cursor-pointer"
                      >
                        Make an inquiry
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {step === "inquiry" && (
                <motion.form
                  key="inquiry"
                  {...fade}
                  onSubmit={handleSubmit}
                  className="flex flex-col flex-1 min-h-0"
                >
                  <div className="flex-1 overflow-y-auto px-6 py-6">
                    {/* Checkout items summary */}
                    <div className="flex flex-col">
                      {itemsForInquiry.map((item, index) => (
                        <div
                          key={`${item.title}-${item.color}-${index}`}
                          className="flex items-center gap-4 py-4 border-b border-black/10"
                        >
                          <div className="w-14 h-14 shrink-0 border border-black/10 bg-neutral-100 flex items-center justify-center">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-contain"
                              />
                            )}
                          </div>
                          <div className="flex flex-col flex-1 min-w-0">
                            <p className="font-helvetica font-[800] uppercase tracking-tight text-sm text-black truncate">
                              {item.title}
                            </p>
                            {item.color && (
                              <p className="font-helvetica font-[500] uppercase tracking-tight text-xs text-black/60">
                                Color: {item.color}
                              </p>
                            )}
                          </div>
                          <p className="font-helvetica font-[800] text-sm text-black shrink-0">
                            ×{item.quantity}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Contact form */}
                    <div className="flex flex-col gap-5 pt-7">
                      <p className="font-helvetica font-[500] text-xs text-black/50 leading-relaxed">
                        Tell us where to reach you and we will follow up with
                        pricing, availability and shipping.
                      </p>

                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="inquiry-name"
                          className="font-helvetica font-[500] uppercase tracking-tight text-[10px] text-black/60"
                        >
                          Name *
                        </label>
                        <input
                          id="inquiry-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="inquiry-phone"
                          className="font-helvetica font-[500] uppercase tracking-tight text-[10px] text-black/60"
                        >
                          Phone *
                        </label>
                        <input
                          id="inquiry-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="inquiry-email"
                          className="font-helvetica font-[500] uppercase tracking-tight text-[10px] text-black/60"
                        >
                          E-mail *
                        </label>
                        <input
                          id="inquiry-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="inquiry-message"
                          className="font-helvetica font-[500] uppercase tracking-tight text-[10px] text-black/60"
                        >
                          Message (optional)
                        </label>
                        <textarea
                          id="inquiry-message"
                          name="message"
                          rows={4}
                          value={message}
                          onChange={(event) => setMessage(event.target.value)}
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      {error && (
                        <p
                          role="alert"
                          className="font-helvetica text-xs text-red-600"
                        >
                          {error}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-5 border-t border-black/10 flex flex-col gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 bg-black text-white py-4 font-helvetica font-[800] uppercase tracking-tight text-base hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting && (
                        <Loader2 size={16} className="animate-spin" />
                      )}
                      {submitting ? "Sending..." : "Send inquiry"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 py-2 font-helvetica font-[500] uppercase tracking-tight text-xs text-black/60 hover:text-black transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <ArrowLeft size={14} strokeWidth={2} />
                      Back to cart
                    </button>
                  </div>
                </motion.form>
              )}

              {step === "sent" && (
                <motion.div
                  key="sent"
                  {...fade}
                  className="flex flex-col flex-1 min-h-0"
                >
                  <div className="flex-1 overflow-y-auto px-6 py-10">
                    <div className="flex flex-col items-center gap-6 text-center">
                      <div className="w-14 h-14 rounded-full border border-black/15 flex items-center justify-center">
                        <Check size={26} strokeWidth={2} />
                      </div>

                      <div className="flex flex-col gap-2">
                        <p className="font-helvetica font-[800] uppercase tracking-tight text-xl">
                          Inquiry sent
                        </p>
                        <p className="font-helvetica text-sm text-black/60 leading-relaxed">
                          {sentName
                            ? `Thank you, ${sentName}.`
                            : "Thank you."}{" "}
                          We received your request and will get back to you by
                          e-mail soon.
                        </p>
                      </div>

                      <div className="w-full flex flex-col pt-2">
                        {sentItems.map((item, index) => (
                          <div
                            key={`${item.title}-${item.color}-${index}`}
                            className="flex items-center justify-between gap-4 py-3 border-b border-black/10 text-left"
                          >
                            <div className="flex flex-col min-w-0">
                              <p className="font-helvetica font-[800] uppercase tracking-tight text-sm truncate">
                                {item.title}
                              </p>
                              {item.color && (
                                <p className="font-helvetica font-[500] uppercase tracking-tight text-xs text-black/60">
                                  Color: {item.color}
                                </p>
                              )}
                            </div>
                            <p className="font-helvetica font-[800] text-sm shrink-0">
                              ×{item.quantity}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-5 border-t border-black/10">
                    <button
                      onClick={closeCart}
                      className="w-full bg-black text-white py-4 font-helvetica font-[800] uppercase tracking-tight text-base hover:bg-black/80 transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
