import axios from "axios";

export const UpdateOne = async (
    id: number,
    issuer: string,
    user: string,
    secret: string
) => {
    try {
        const response = await axios.put("/api/update", {
            id,
            issuer,
            user,
            secret
        });

        console.log("Data updated successfully:", response.data);
    } catch (error) {
        console.error("Error updating data:", error);
    }
};
