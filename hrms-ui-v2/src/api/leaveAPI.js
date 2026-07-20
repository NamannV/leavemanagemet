import api from "./axios";
console.log(api.defaults.baseURL);

export async function applyLeave(data) {
    const res = await api.post("/leave/apply", data);
    return res.data;
}

export async function getMyLeaves() {
    const res = await api.get("/leave/my");
    return res.data;
}

export async function getPendingLeaves() {
    const res = await api.get("/leave/pending");
    return res.data;
}

export async function approveLeave(id) {
    const res = await api.put(`/leave/approve/${id}`);
    return res.data;
}

export async function rejectLeave(id) {
    const res = await api.put(`/leave/reject/${id}`);
    return res.data;
}