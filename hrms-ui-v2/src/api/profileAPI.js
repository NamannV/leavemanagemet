import api from "./axios";

export async function getProfile() {
    const res = await api.get("/auth/profile");
    return res.data;
}