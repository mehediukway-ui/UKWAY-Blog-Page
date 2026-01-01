import useSWR from 'swr';
import axios from '@/utils/axios';

const url = '/university';

async function getRequest(id: any) {
  try {
    const response = await axios.get(`${url}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error getting data:', error);
    throw error;
  }
}


export default function useUniversity(id: any) {
  const { data, isValidating } = useSWR(id ? `${id}` : null, getRequest);
  return {
    data: data ?? null,
    isValidating,
  };
}
