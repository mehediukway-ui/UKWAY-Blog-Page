import axios from "@/utils/axios";

const addBlog = async (values: any) => {
  try {
    const response = await axios.post("/blog", values);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

const getBlogs = async () => {
  try {
    const response = await axios.get("/blog");
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};
const getBlogsCountry = async (country: string) => {
  try {
    const response = await axios.get(`/blog/country/${country}`);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};
const updateBlogs = async (id: string, value: any) => {
  try {
    const response = await axios.patch(`/blog/${id}`, value);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

const deleteBlog = async (id: string) => {
  try {
    const response = await axios.delete(`/blog/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export { addBlog, getBlogs, updateBlogs, deleteBlog, getBlogsCountry };
