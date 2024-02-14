import axios from "axios";

export const FetchAll = async () => {
    try {
        const response = await axios.get("http://192.168.11.31/api/fetch");
        return response.data;
    } catch (error) {
        console.error(error);
    }
};
