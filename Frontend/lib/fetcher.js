//this is a client component so browser add domain route outomatically 
// //routes like as .....add domain routes/api/.... etc
import api from "./axios";

export const fetcher = async (url) => {
  const response = await api.get(url);
  return response.data;
};