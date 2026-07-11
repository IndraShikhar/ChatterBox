import axios from "./axios";

export const getAllChats = async () => {
    const res = await axios.get(`/chats`);
    return res.data;
}

export const getChatById = async (chatId) => {
    const res = await axios.get(`/chats/${chatId}`);
    return res.data;
}

export const startChat = async (participant_id) => {
    const res = await axios.post(`/chats`, { participant_id });
    return res.data;
}

export const getMessages = async (chatId) => {
    const res = await axios.get(`/chats/${chatId}/messages`);
    return res.data;
}

export const sendMessage = async (chatId, text) => {
    const res = await axios.post(`/chats/${chatId}/messages`, { text_content: text });
    return res.data;
}

export const deleteChat = async (chatId) => {
    const res = await axios.delete(`/chats/${chatId}`);
    return res.data;
}