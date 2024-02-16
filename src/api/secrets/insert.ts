import axios from "axios";

export const InsertNew = async (
    issuer: string,
    user: string,
    secret: string,
    interval: number,
    digits: number
) => {
    try {
        const response = await axios.post("/api/secrets/insert", {
            issuer,
            user,
            secret,
            interval,
            digits
        });
        return response.data;
    } catch (error) {
        return null;
    }
};
