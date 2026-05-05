import instance from "./instance";
import Endpoints from "./endpoint";

export const getAllRooms = async () => {
  const res = await instance.get(Endpoints.getAllChats);

  return res.data;
};

export default {
  getAllRooms,
};
