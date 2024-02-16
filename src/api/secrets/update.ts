import axios from "axios";

export const UpdateOne = async (
    id: number,
    issuer: string,
    user: string,
    secret: string,
    interval: number,
    digits: number
) => {
    try {
        const response = await axios.post("/api/secrets/update", {
            id,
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
