import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOrderById, updateOrder } from "../api";
import { useNotification } from "../NotificationContext";

const EditOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [order, setOrder] = useState({
    customerName: "",
    product: "",
    quantity: 0,
    status: "pending"
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await getOrderById(id);
        setOrder(data);
      } catch (err) {
        showNotification("Failed to load order");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, showNotification]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrder((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateOrder(id, order);
      showNotification("Order updated successfully");
      navigate("/");
    } catch (err) {
      showNotification("Failed to update order");
    }
  };

  if (loading) return <p className="text-center mt-6">Loading...</p>;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-xl font-bold mb-4">Edit Order</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Customer Name</label>
          <input
            type="text"
            name="customerName"
            value={order.customerName}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block mb-1">Product</label>
          <input
            type="text"
            name="product"
            value={order.product}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block mb-1">Quantity</label>
          <input
            type="number"
            name="quantity"
            value={order.quantity}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            min="1"
            required
          />
        </div>
        <div>
          <label className="block mb-1">Status</label>
          <select
            name="status"
            value={order.status}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="canceled">Canceled</option>
          </select>
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default EditOrder;
