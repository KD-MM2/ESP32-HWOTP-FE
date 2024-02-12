import axios from "axios";

export const FetchAll = async () => {
    try {
        const response = await axios.get("http://127.0.0.1:8000/api/fetch");
        return response.data;
    } catch (error) {
        console.error(error);
    }
};
