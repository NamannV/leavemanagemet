import api from "./axios";

export async function getProfile() {
    const res = await api.get("/auth/profile");
    return res.data;
}

export async function changePassword(data) {
    const res = await api.put("/auth/change-password", data);
    return res.data;
}