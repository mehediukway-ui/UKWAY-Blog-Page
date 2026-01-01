import axios from "@/utils/axios";

const login = async (email: any, password: any) => {
  try {
    const response = await axios.post('/auth/local/login', { email, password });
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

const isLoggedIn = async () => {
  try {
    const response = await axios.get('/auth/local/isloggedin');
    if (response.data.status === 'success') {
      return true;
    } else return false;
  } catch (error) {
    return false;
  }
};


export {
  login, isLoggedIn
}