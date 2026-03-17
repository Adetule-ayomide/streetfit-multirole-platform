"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/hooks/useCart";
import { useOrders } from "@/lib/hooks/useOrders";
import { submitOrder } from "@/lib/api";
import { ShippingInfo, PaymentInfo, Order } from "@/lib/types";
import LoadingSpinner from "@/components/loading-spinner";

// ─── Validation helpers ──────────────────────────────────────────────────────

interface FieldError {
  [key: string]: string;
}

function validateShipping(info: ShippingInfo): FieldError {
  const errors: FieldError = {};
  if (!info.firstName.trim()) errors.firstName = "First name is required";
  if (!info.lastName.trim()) errors.lastName = "Last name is required";
  if (!info.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email))
    errors.email = "Invalid email address";
  if (!info.phone.trim()) errors.phone = "Phone number is required";
  else if (!/^\+?[\d\s()-]{7,}$/.test(info.phone))
    errors.phone = "Invalid phone number";
  if (!info.address.trim()) errors.address = "Address is required";
  if (!info.city.trim()) errors.city = "City is required";
  if (!info.state.trim()) errors.state = "State is required";
  if (!info.zipCode.trim()) errors.zipCode = "ZIP code is required";
  if (!info.country.trim()) errors.country = "Country is required";
  return errors;
}

function validatePayment(info: PaymentInfo): FieldError {
  const errors: FieldError = {};
  if (!info.cardHolder.trim()) errors.cardHolder = "Cardholder name is required";
  const cardNum = info.cardNumber.replace(/\s/g, "");
  if (!cardNum) errors.cardNumber = "Card number is required";
  else if (!/^\d{16}$/.test(cardNum)) errors.cardNumber = "Card number must be 16 digits";
  if (!info.expiryDate.trim()) errors.expiryDate = "Expiry date is required";
  else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(info.expiryDate))
    errors.expiryDate = "Use MM/YY format";
  if (!info.cvv.trim()) errors.cvv = "CVV is required";
  else if (!/^\d{3,4}$/.test(info.cvv)) errors.cvv = "Invalid CVV";
  return errors;
}

// ─── Input Field Component ───────────────────────────────────────────────────

interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  type?: string;
  placeholder?: string;
  error?: string;
  onChange: (val: string) => void;
  className?: string;
}

function InputField({
  label,
  name,
  value,
  type = "text",
  placeholder,
  error,
  onChange,
  className = "",
}: InputFieldProps) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-neutral-400 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3 py-2.5 rounded-lg border text-sm text-white bg-neutral-900 placeholder:text-neutral-600 focus:outline-none transition-colors ${
          error
            ? "border-red-500 focus:border-red-400"
            : "border-neutral-700 focus:border-amber-400"
        }`}
      />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { addOrder } = useOrders();

  const shippingCost = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const [step, setStep] = useState<"shipping" | "payment">("shipping");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [shipping, setShipping] = useState<ShippingInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  });

  const [payment, setPayment] = useState<PaymentInfo>({
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
  });

  const [shippingErrors, setShippingErrors] = useState<FieldError>({});
  const [paymentErrors, setPaymentErrors] = useState<FieldError>({});

  const handleShippingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateShipping(shipping);
    setShippingErrors(errors);
    if (Object.keys(errors).length === 0) {
      setStep("payment");
    }
  };

  const handlePaymentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errors = validatePayment(payment);
    setPaymentErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitOrder({
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          size: i.selectedSize,
          color: i.selectedColor,
        })),
        shipping: shipping as unknown as Record<string, string>,
        payment: payment as unknown as Record<string, string>,
      });

      // Create order object and save to orders context
      const newOrder: Order = {
        id: result.orderId,
        items: items,
        shipping: shipping,
        subtotal: subtotal,
        shipping_cost: shippingCost,
        tax: tax,
        totalAmount: total,
        customer: {
          id: shipping.email,
          name: shipping.firstName,
          email: shipping.email,
          phone: shipping.phone,
        },
        createdAt: new Date().toISOString(),
        status: "processing",
        estimatedDeliveryDate: result.estimatedDelivery,
      };

      addOrder(newOrder);
      clearCart();
      router.push(
        `/order-confirmation?orderId=${result.orderId}&delivery=${encodeURIComponent(result.estimatedDelivery)}`
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-white mb-2">
          Your cart is empty
        </h1>
        <p className="text-neutral-400 mb-6">
          Add some items before checking out.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-amber-400 text-black font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors"
        >
          Shop Now
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">Checkout</h1>

      {/* Steps indicator */}
      <div className="flex items-center gap-3 mb-8 text-sm">
        <span
          className={`flex items-center gap-1.5 ${
            step === "shipping" ? "text-amber-400" : "text-green-400"
          }`}
        >
          <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold">
            {step === "payment" ? "✓" : "1"}
          </span>
          Shipping
        </span>
        <span className="w-8 h-px bg-neutral-700" />
        <span
          className={`flex items-center gap-1.5 ${
            step === "payment" ? "text-amber-400" : "text-neutral-600"
          }`}
        >
          <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold">
            2
          </span>
          Payment
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form area */}
        <div className="lg:col-span-2">
          {step === "shipping" ? (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <h2 className="text-lg font-semibold text-white mb-2">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="First Name"
                  name="firstName"
                  value={shipping.firstName}
                  placeholder="John"
                  error={shippingErrors.firstName}
                  onChange={(v) =>
                    setShipping({ ...shipping, firstName: v })
                  }
                />
                <InputField
                  label="Last Name"
                  name="lastName"
                  value={shipping.lastName}
                  placeholder="Doe"
                  error={shippingErrors.lastName}
                  onChange={(v) =>
                    setShipping({ ...shipping, lastName: v })
                  }
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={shipping.email}
                  placeholder="john@example.com"
                  error={shippingErrors.email}
                  onChange={(v) => setShipping({ ...shipping, email: v })}
                />
                <InputField
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={shipping.phone}
                  placeholder="+1 (555) 123-4567"
                  error={shippingErrors.phone}
                  onChange={(v) => setShipping({ ...shipping, phone: v })}
                />
              </div>
              <InputField
                label="Street Address"
                name="address"
                value={shipping.address}
                placeholder="123 Main St, Apt 4B"
                error={shippingErrors.address}
                onChange={(v) => setShipping({ ...shipping, address: v })}
              />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <InputField
                  label="City"
                  name="city"
                  value={shipping.city}
                  placeholder="New York"
                  error={shippingErrors.city}
                  onChange={(v) => setShipping({ ...shipping, city: v })}
                  className="col-span-2 sm:col-span-1"
                />
                <InputField
                  label="State"
                  name="state"
                  value={shipping.state}
                  placeholder="NY"
                  error={shippingErrors.state}
                  onChange={(v) => setShipping({ ...shipping, state: v })}
                />
                <InputField
                  label="ZIP Code"
                  name="zipCode"
                  value={shipping.zipCode}
                  placeholder="10001"
                  error={shippingErrors.zipCode}
                  onChange={(v) =>
                    setShipping({ ...shipping, zipCode: v })
                  }
                />
                <InputField
                  label="Country"
                  name="country"
                  value={shipping.country}
                  placeholder="United States"
                  error={shippingErrors.country}
                  onChange={(v) =>
                    setShipping({ ...shipping, country: v })
                  }
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-400 text-black font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors mt-2"
              >
                Continue to Payment
              </button>
            </form>
          ) : (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold text-white">
                  Payment Details
                </h2>
                <button
                  type="button"
                  onClick={() => setStep("shipping")}
                  className="text-sm text-amber-400 hover:text-amber-300 transition-colors"
                >
                  ← Edit Shipping
                </button>
              </div>

              {/* Shipping summary */}
              <div className="bg-neutral-800/50 rounded-lg p-3 text-sm text-neutral-400 mb-4">
                <p className="text-white font-medium">
                  {shipping.firstName} {shipping.lastName}
                </p>
                <p>
                  {shipping.address}, {shipping.city}, {shipping.state}{" "}
                  {shipping.zipCode}
                </p>
                <p>{shipping.email}</p>
              </div>

              <InputField
                label="Cardholder Name"
                name="cardHolder"
                value={payment.cardHolder}
                placeholder="John Doe"
                error={paymentErrors.cardHolder}
                onChange={(v) =>
                  setPayment({ ...payment, cardHolder: v })
                }
              />
              <InputField
                label="Card Number"
                name="cardNumber"
                value={payment.cardNumber}
                placeholder="4242 4242 4242 4242"
                error={paymentErrors.cardNumber}
                onChange={(v) =>
                  setPayment({
                    ...payment,
                    cardNumber: v
                      .replace(/\D/g, "")
                      .replace(/(.{4})/g, "$1 ")
                      .trim(),
                  })
                }
              />
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Expiry Date"
                  name="expiryDate"
                  value={payment.expiryDate}
                  placeholder="MM/YY"
                  error={paymentErrors.expiryDate}
                  onChange={(v) => {
                    let val = v.replace(/\D/g, "");
                    if (val.length >= 3)
                      val = val.slice(0, 2) + "/" + val.slice(2, 4);
                    setPayment({ ...payment, expiryDate: val });
                  }}
                />
                <InputField
                  label="CVV"
                  name="cvv"
                  value={payment.cvv}
                  placeholder="123"
                  error={paymentErrors.cvv}
                  onChange={(v) =>
                    setPayment({
                      ...payment,
                      cvv: v.replace(/\D/g, "").slice(0, 4),
                    })
                  }
                />
              </div>

              {submitError && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-amber-400 text-black font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <LoadingSpinner className="w-4 h-4" />
                    Processing...
                  </>
                ) : (
                  `Pay $${total.toFixed(2)}`
                )}
              </button>

              <p className="text-xs text-neutral-600 text-center mt-2">
                This is a mock checkout — no real payment will be processed.
              </p>
            </form>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 h-fit sticky top-24">
          <h2 className="text-lg font-bold text-white mb-4">Your Order</h2>
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex gap-3"
              >
                <div className="relative w-12 h-14 rounded-md overflow-hidden bg-neutral-800 shrink-0">
                  <Image
                    src={item.product.images && item.product.images.length > 0 ? item.product.images[0] : "/public/images/No-Image.svg.png"}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                  <span className="absolute -top-1 -right-1 bg-neutral-700 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white truncate">
                    {item.product.name}
                  </p>
                  <p className="text-[10px] text-neutral-500">
                    {item.selectedSize} / {item.selectedColor}
                  </p>
                </div>
                <p className="text-xs text-white font-medium">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm border-t border-neutral-800 pt-3">
            <div className="flex justify-between text-neutral-400">
              <span>Subtotal</span>
              <span className="text-white">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Shipping</span>
              <span className="text-white">
                {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Tax</span>
              <span className="text-white">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-neutral-800 pt-2 flex justify-between text-white font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
