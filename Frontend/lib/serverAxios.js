//this is not a client comp ,it is server component so browser cant directly add domain route automatically behind 
//routes like as https://cooking-master-ck.vercel.app/api/.... etc
import axios from "axios";

const serverApi = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_BACKEND_API_URL}`,
  timeout: 15000,
});



export default serverApi;