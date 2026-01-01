'use client'
import React, { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SearchForm from "../../components/search/searchForm";
import SearchResult from "../../components/search/SearchResult";
import getUniversitySearch from "@/api/university/useUniversitySearch";
import Loader from "@/components/loader/loader";

const Search: React.FC = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [subject, setSubject] = useState<string | null>(searchParams.get("subject"));
  const [intake, setIntake] = useState<string | null>(searchParams.get("intake"));
  const [region, setRegion] = useState<string | null>(searchParams.get("region"));
  const [university, setUniversity] = useState<string | null>(searchParams.get("university"));
  const [loading, setLoading] = useState<boolean>(true);

  const fetchUniversity = async () => {
    try {
      const res = await getUniversitySearch(intake, subject, region, university); // Make sure to pass university
      setData(res ?? []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const onFinish = (values: any) => {

    console.log("Hello");
    
    const { subject, intake, region, university } = values;
    let url = "/search?";
    if (subject) {
      url += `subject=${subject}&`;
      setSubject(subject);
    }
    if (intake) {
      url += `intake=${intake}&`;
      setIntake(intake);
    }
    if (region) {
      url += `region=${region}&`;
      setRegion(region);
    }
    if (university) {
      url += `university=${university}&`;
      setUniversity(university);
    }
    router.push(url.slice(0, -1)); // Remove trailing "&" from the URL
  };

  useEffect(() => {
    if (pathname === "/search") {
      fetchUniversity();
    }
  }, [subject, intake, region, university]); // Include university in the dependency array

  if (pathname !== "/search") {
    return <SearchForm onFinish={onFinish} />;
  }
  if (loading) return <Loader />;

  return (
    <>
      <div className="shadow border-[#001480] mx-auto text-black px-4 lg:px-32 py-8 space-y-8">
        <div className="font-semibold text-3xl text-[#001580]">
          Search for UK courses and scholarships
        </div>
        <SearchForm onFinish={onFinish} />
        {data.length === 0 && (
          <div className="p-6 flex justify-center rounded-lg">
            <h1 className="text-2xl font-semibold mb-4">No Results Found</h1>
          </div>
        )}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {data.map((item) => (
            <a key={item.id} href={`/universityDetails/${item.id}`}>
              <SearchResult key={item.id} data={item} />
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Search;
