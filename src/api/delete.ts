import axios from "axios";

export const DeleteOne = async (id: number) => {
    try {
        const response = await axios.post("/api/delete", {
            id
        });
        return JSON.parse(response.data);
    } catch (error) {
        return null;
    }
};
