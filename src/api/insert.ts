import axios from "axios";

export const InsertNew = async (
    issuer: string,
    user: string,
    secret: string,
    interval: number,
    digits: number
) => {
    try {
        const response = await axios.post("/api/insert", {
            issuer,
            user,
            secret,
            interval,
            digits
        });
        console.log("InsertNew response:", response, typeof response.data);
        console.log("Data inserted successfully:", response.data);
        return JSON.parse(response.data);
    } catch (error) {
        console.error("Error inserting data:", error);
        return null;
    }
};
