import axios from "axios";

export const DeleteOne = async (id: number) => {
    try {
        const response = await axios.post("/api/delete", {
            id
        });
        console.log(response.data);
    } catch (error) {
        console.error(error);
    }
};
