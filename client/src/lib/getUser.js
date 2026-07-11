import { cookies } from "next/headers";
import { getUser as getUserAPI } from "@/api/userAPI";

const getUser = async () => {
  const token = (await cookies()).get("token")?.value;
  if (!token) return null;

  const res = await getUserAPI(token);

  if (!res) {
    return null;
  }

  const user = res.data.user;

  return user;
};

export default getUser;
