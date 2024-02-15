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
        const response = await axios.post("/api/update", {
            id,
            issuer,
            user,
            secret,
            interval,
            digits
        });
        console.log("UpdateOne response:", response, typeof response.data);
        console.log("Data updated successfully:", response.data);
        return JSON.parse(response.data);
    } catch (error) {
        console.error("Error updating data:", error);
        return null;
    }
};
