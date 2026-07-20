import api from "./axios";

export const sendMessage = (data) =>
    api.post("/message/send", data);

export const getInbox = async () => {
    const res = await api.get("/message/inbox");
    return res.data;
};

export const getSent = async () => {
    const res = await api.get("/message/sent");
    return res.data;
};

export const markAsRead = (id) =>
    api.put(`/message/read/${id}`);

export const deleteMessage = (id) =>
    api.delete(`/message/${id}`);

export const getUnreadCount = async () => {
    const res = await api.get("/message/unread-count");
    return res.data;
};