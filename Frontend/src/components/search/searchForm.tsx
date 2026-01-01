"use client";
import React, { useEffect } from "react";
import { Form, Select, Row, Col, Button } from "antd";
import { getAllUniversity } from "@/api/university/universityApi";

interface SearchFormProps {
  onFinish: (values: any) => void;
}

const coursesOptions = [
  {
    label: "None",
    value: "",
  },
  {
    label: "Agriculture and Veterinary Medicine",
    value: "Agriculture and Veterinary Medicine",
  },
  { label: "Applied and Pure Sciences", value: "Applied and Pure Sciences" },
  {
    label: "Architecture, Building and Planning",
    value: "Architecture, Building and Planning",
  },
  {
    label: "Business and Administrative Studies",
    value: "Business and Administrative Studies",
  },
  {
    label: "Computer and Mathematical Science",
    value: "Computer and Mathematical Science",
  },
  { label: "Creative Arts and Design", value: "Creative Arts and Design" },
  { label: "Education and Training", value: "Education and Training" },
  { label: "Engineering and Technology", value: "Engineering and Technology" },
  {
    label: "English Language Short Courses",
    value: "English Language Short Courses",
  },
  { label: "Health and Medicine", value: "Health and Medicine" },
  { label: "Humanities", value: "Humanities" },
  { label: "Law", value: "Law" },
  { label: "MBA", value: "MBA" },
  { label: "Personal Care and Fitness", value: "Personal Care and Fitness" },
  {
    label: "Social Studies and Communications",
    value: "Social Studies and Communications",
  },
  {
    label: "Travel, Tourism and Hospitality",
    value: "Travel, Tourism and Hospitality",
  },
];

const intakeOptions = [
  { label: "None", value: "" },
  { label: "January", value: "January" },
  { label: "February", value: "February" },
  { label: "March", value: "March" },
  { label: "April", value: "April" },
  { label: "May", value: "May" },
  { label: "June", value: "June" },
  { label: "July", value: "July" },
  { label: "August", value: "August" },
  { label: "September", value: "September" },
  { label: "October", value: "October" },
  { label: "November", value: "November" },
  { label: "December", value: "December" },
];

const regionOptions = [
  { label: "None", value: "" },
  { label: "UK", value: "UK" },
  { label: "USA", value: "USA" },
  { label: "Australia", value: "Australia" },
  { label: "Canada", value: "Canada" },
  { label: "Malta", value: "Malta" },
  { label: "Dubai", value: "Dubai" },
];

const SearchForm: React.FC<SearchFormProps> = ({ onFinish }) => {
  const [universities, setUniversities] = React.useState<any>([]);

  useEffect(() => {
    const fetchUniversities = async () => {
      const data = await getAllUniversity();
      setUniversities(data);
    };
    fetchUniversities();
  }, []);

  return (
    <div className="w-full">
      <Form onFinish={onFinish}>
        <Row gutter={24}>
          <Col xs={24} sm={5}>
            <Form.Item name="subject">
              <Select
                options={coursesOptions}
                placeholder="Select Subject"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={5}>
            <Form.Item name="intake">
              <Select
                options={intakeOptions}
                placeholder="Select Intake"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={5}>
            <Form.Item name="region">
              <Select
                options={regionOptions}
                placeholder="Select Region"
                size="large"
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={5}>
            <Form.Item name="university">
              <Select
                options={[
                  { label: "None", value: "" },
                  ...universities.map((uni: any) => ({
                    label: uni?.universityName,
                    value: uni?.universityName,
                  })),
                ]}
                placeholder="Select University"
                size="large"
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={4}>
            <Form.Item className="">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                className="bg-[#001480] w-full hover:bg-black"
              >
                Search
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default SearchForm;
