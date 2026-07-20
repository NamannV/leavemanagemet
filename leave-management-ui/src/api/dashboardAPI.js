import api from "./axios";

export const getPendingLeaves = () =>
    api.get("/leave/pending");

export const getMyLeaves = () =>
    api.get("/leave/my");

export const getInbox = () =>
    api.get("/message/inbox");