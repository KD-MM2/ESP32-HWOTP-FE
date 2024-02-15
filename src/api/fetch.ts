import axios from "axios";

export const FetchAll = async () => {
    try {
        const response = await axios.get("/api/fetch");
        console.log("FetchAll response:", response, typeof response.data);
        return JSON.parse(response.data);
    } catch (error) {
        console.error(error);
        return null;
    }
};
