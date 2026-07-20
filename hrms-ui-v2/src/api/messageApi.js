import api from "./axios";

export async function getInbox() {
    const res = await api.get("/message/inbox");
    return res.data;
}

export async function getSent() {
    const res = await api.get("/message/sent");
    return res.data;
}

export async function sendMessage(data) {
    const res = await api.post("/message/send", data);
    return res.data;
}

export async function markAsRead(id) {
    const res = await api.put(`/message/read/${id}`);
    return res.data;
}

export async function deleteMessage(id) {
    const res = await api.delete(`/message/${id}`);
    return res.data;
}