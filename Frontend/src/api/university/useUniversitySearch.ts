import useSWR from 'swr';
import axios from '@/utils/axios';

const url = '/university';

export default async function getUniversitySearch(intake: string | null, subject: string | null, region: string | null, university: string | null) {
  try {
    const response = await axios.get(`${url}`, { params: { intake, subject, region, university } });
    return response.data;
  } catch (error) {
    console.error('Error getting data:', error);
    throw error;
  }
}
