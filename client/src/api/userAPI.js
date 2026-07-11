import axios from "./axios.js";

export const getUser = async (token) => {
  try {
    let res;
    if (token) {
      res = await axios.get("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      res = await axios.get("/users/me");
    }

    if (res.status !== 200) {
      return null;
    }

    return res.data;
  } catch (err) {
    return null;
  }
};

export const searchUsers = async (query) => {
  const res = await axios.get(`/users/search?query=${query}`);
  return res.data;
};

export const getUserById = async (userId) => {
  const res = await axios.get(`/users/${userId}`);
  return res.data;
};

export const getContacts = async () => {
  const res = await axios.get(`/users/me/contacts`);
  return res.data;
};

export const addContact = async (userId) => {
  const res = await axios.post(`/users/me/contacts/${userId}`);
  return res.data;
};

export const removeContact = async (userId) => {
  const res = await axios.delete(`/users/me/contacts/${userId}`);
  return res.data;
};
