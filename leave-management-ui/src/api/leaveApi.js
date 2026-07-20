import api from "./axios";

export const applyLeave = (data) =>
    api.post("/leave/apply", data);

export const getMyLeaves = async () => {
    const res = await api.get("/leave/my");
    return res.data;
};

export const getAllLeaves = () =>
    api.get("/leave/pending");

export const approveLeave = (id) =>
    api.put(`/leave/approve/${id}`);

export const rejectLeave = (id) =>
    api.put(`/leave/reject/${id}`);