import React, { useState } from "react";
import { createOrder } from "../api";
import { useNotification } from "../NotificationContext";

export default function NewOrder() {
  const [customerName, setCustomerName] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { showNotification } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newOrder = {
      customerName,
      product,
      quantity: Number(quantity),
      status: "pending"
    };

    try {
      await createOrder(newOrder);
      showNotification("הזמנה נוצרה בהצלחה!");
      setCustomerName("");
      setProduct("");
      setQuantity(1);
    } catch (err) {
      showNotification("שגיאה ביצירת הזמנה");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">יצירת הזמנה חדשה</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-semibold mb-1">שם לקוח</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">מוצר</label>
          <input
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">כמות</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          צור הזמנה
        </button>
      </form>
    </div>
  );
}
