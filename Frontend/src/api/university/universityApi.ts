import axios from "@/utils/axios";

const addUniversity = async (values: any) => {
  try {
    const response = await axios.post('/add-university', values);
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

export const editUniversity = async (values: any) => {
  try {
    const response = await axios.patch(`/university/${values.id}`, values);
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

const getAllUniversity = async () => {
  try {
    const response = await axios.get('/university/all');
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

const addUniversityReview = async (values: any, universityId: string) => {
  try {
    const response = await axios.post(`/review/${universityId}`, values);
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
}

export const deleteUniversity = async (id: any) => {
  try {
    const response = await axios.delete(`/university/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
}

export {
  addUniversity,
  addUniversityReview,
  getAllUniversity
}