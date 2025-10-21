import axios from "axios";
import { UserData } from "../lib/validations";

export const loginUser = async (data: UserData) => {
  const response = await axios.post(`/api/session`, data);
  return response.data;
};
