import api from "./axios";

export async function getEmployees(search = "") {
    const res = await api.get("/employee", {
        params: { search }
    });

    return res.data;
}