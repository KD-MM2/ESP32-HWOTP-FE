import axios from "axios";

export const DeleteOne = async (id: number) => {
    try {
        const response = await axios.post("/api/secrets/delete", {
            id
        });
        return response.data;
    } catch (error) {
        return null;
    }
};
