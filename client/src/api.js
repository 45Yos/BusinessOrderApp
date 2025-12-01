import axios from 'axios';

const API_URL = 'http://localhost:5000/api/orders';

export const getOrders = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createOrder = async (orderData) => {
  const res = await axios.post(API_URL, orderData);
  return res.data;
};

export const updateOrderStatus = async (id, status) => {
  const res = await axios.patch(`${API_URL}/${id}`, { status });
  return res.data;
};

// PUT - עדכון מלא של הזמנה
export const updateOrder = async (id, updatedData) => {
  const res = await axios.put(`${API_URL}/${id}`, updatedData);
  return res.data;
};

export const deleteOrder = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};


export const getOrderById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};
