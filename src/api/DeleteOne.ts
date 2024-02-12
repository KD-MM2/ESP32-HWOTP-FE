import axios from "axios";

export const DeleteOne = async (id: number) => {
    try {
        const response = await axios.post("http://127.0.0.1:8000/api/delete", {
            id
        });
        console.log(response.data);
    } catch (error) {
        console.error(error);
    }
};
