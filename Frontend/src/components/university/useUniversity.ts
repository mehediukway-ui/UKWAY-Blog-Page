import useSWR, { mutate } from 'swr';
import { University } from './universityType';
import axios from '@/utils/axios';

const url = '/university';

async function updateRequest(id: number, data: University) {
  try {
    const response = await axios.put(`${url}/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating data:', error);
    throw error;
  }
}

async function addRequest(data: University) {
  try {
    const response = await axios.post(url, data);
    return response.data;
  } catch (error) {
    console.error('Error adding data:', error);
    throw error;
  }
}

async function deleteRequest(id: any) {
  try {
    const response = await axios.delete(`${url}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting data:', error);
    throw error;
  }
}

async function getRequest() {
  try {
    const response = await axios.get(`${url}/all`);
    return response.data;
  } catch (error) {
    console.error('Error getting data:', error);
    throw error;
  }
}


export default function useStudents() {
  const { data, isValidating } = useSWR(url, getRequest);

  const updateRow = async (id: number, postData: University) => {
    await updateRequest(id, postData);
    mutate(url);
  };

  const deleteRow = async (id: string) => {
    await deleteRequest(id);
    mutate(url);
  };

  const addRow = async (postData: University) => {
    await addRequest(postData);
    mutate(url);
  };

  return {
    data: data ?? [],
    isValidating,
    addRow,
    updateRow,
    deleteRow
  };
}