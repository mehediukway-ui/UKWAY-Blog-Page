import React, { useState } from "react";
import {
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Checkbox,
  Select,
  Button,
} from "antd";
import { ImageInput } from "../custominputs";
import ImageDisplay from "../image/ImageDisplay";

const { Option } = Select;

interface UniversityFormProps {
  onSubmit: (values: any) => void;
  form: any;
  reviews: any;
  setReviews: any;
}

interface FormValues {
  countryName: string;
  universityName: string;
  established: number;
  location: string;
  courses: string[];
  fees: string;
  englishRequirements: string;
  scholarship: string;
  accommodation: string;
  partTimeJobPossibility: string;
  whyThisUniversity: string;
  intake: string[];
  universityImage: string;
  reviews: any;
}

const coursesOptions = [
  "Agriculture and Veterinary Medicine",
  "Applied and Pure Sciences",
  "Architecture, Building and Planning",
  "Business and Administrative Studies",
  "Computer and Mathematical Science",
  "Creative Arts and Design",
  "Education and Training",
  "Engineering and Technology",
  "English Language Short Courses",
  "Health and Medicine",
  "Humanities",
  "Law",
  "MBA",
  "Personal Care and Fitness",
  "Social Studies and Communications",
  "Travel, Tourism and Hospitality",
];

const intakeOptions = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const regionOptions = ["UK", "USA", "Australia", "Canada", "Malta", "Dubai"];

const UniversityForm: React.FC<UniversityFormProps> = ({
  onSubmit,
  form,
  reviews,
  setReviews,
}) => {
  const onFinish = (values: any) => {
    const fileKey = Object.keys(values).find(
      (key) => values[key]?.file?.response
    );
    if (fileKey) {
      values[fileKey] = values[fileKey].file.response.url;
    }
    // console.log(values);

    reviews.map((review: any, index: any) => {
      if (values.reviews[index].studentImage.file) {
        review.studentImage =
          values.reviews[index].studentImage.file.response.url;
        console.log(review);
      }
    });

    const formValues = {
      ...values,
      reviews,
    };

    console.log(formValues);
    onSubmit(formValues);
    // form.resetFields();
    setReviews([]);
  };

  const handleAddReview = () => {
    setReviews([...reviews, { studentName: "", review: "", studentImage: "" }]);
  };

  const handleRemoveReview = (index: number) => {
    const newReviews = [...reviews];
    newReviews.splice(index, 1);
    setReviews(newReviews);
  };

  const handleReviewChange = (index: number, value: any) => {
    const newReviews = [...reviews];
    newReviews[index] = value;
    setReviews(newReviews);
  };

  return (
    <Form
      form={form}
      onFinish={onFinish}
      layout="vertical"
      className="space-y-2"
    >
      <Form.Item label="Id" name="id" hidden>
        <Input />
      </Form.Item>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Country"
            name="countryName"
            rules={[{ required: true, message: "Please select the country" }]}
          >
            <Select placeholder="Select country">
              {regionOptions.map((option) => (
                <Select.Option key={option} value={option}>
                  {option}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="University Name"
            name="universityName"
            rules={[
              { required: true, message: "Please enter the university name!" },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Established"
            name="established"
            rules={[
              { required: true, message: "Please enter the established year!" },
            ]}
          >
            <InputNumber min={0} max={2999} className="w-full" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Location"
            name="location"
            rules={[{ required: true, message: "Please enter the location!" }]}
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col>
          <Form.Item
            label="Courses"
            name="courses"
            rules={[
              {
                required: true,
                message: "Please select at least one course!",
              },
            ]}
          >
            <Checkbox.Group options={coursesOptions} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Fees"
            name="fees"
            rules={[{ required: true, message: "Please enter the fees!" }]}
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="English Requirements"
            name="englishRequirements"
            rules={[
              {
                required: true,
                message: "Please enter the English Requirements!",
              },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Scholarship"
            name="scholarship"
            rules={[
              { required: true, message: "Please enter the scholarship!" },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Accommodation"
            name="accommodation"
            rules={[
              { required: true, message: "Please enter the accommodation!" },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Part Time Job Possibility"
            name="partTimeJobPossibility"
            rules={[
              {
                required: true,
                message: "Please enter the Part Time Job Possibility!",
              },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Why This University"
            name="whyThisUniversity"
            rules={[
              {
                required: true,
                message: "Please enter the Why This University!",
              },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>
      <Row>
        <Col span={12}>
          <Form.Item
            label="Intake"
            name="intake"
            rules={[{ required: true, message: "Please enter the intake!" }]}
          >
            <Select placeholder="Intake" mode="multiple">
              {intakeOptions.map((option) => (
                <Select.Option key={option} value={option}>
                  {option}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
        <Col span={12} className="flex justify-center">
          <div className="flex justify-center items-center ">
            <ImageInput
              name={"universityImage"}
              label={"University Image"}
              rules={[{ required: true, message: "Please Upload an image!" }]}
              listType="picture-card"
              actionUrl="/university/image"
            />
            { form.getFieldValue(
                  "universityImage"
                ) &&
              <ImageDisplay
                url={`/university/download/${form.getFieldValue(
                  "universityImage"
                )}`}
                className={"h-28 w-28 rounded-full m-2"}
              />
            }
          </div>
        </Col>
      </Row>

      <Row>
        <Col span={24}>
          <h3>Reviews</h3>
          {reviews.map((review: any, index: any) => (
            <div key={index} className="mb-4">
              <h4>Review {index + 1}</h4>
              <Form.Item
                label="Student Name"
                name={[`reviews`, `${index}`, `studentName`]}
                rules={[
                  { required: true, message: "Please enter the student name!" },
                ]}
              >
                <Input
                  value={review.studentName}
                  onChange={(e) =>
                    handleReviewChange(index, {
                      ...review,
                      studentName: e.target.value,
                    })
                  }
                />
              </Form.Item>
              <Form.Item
                label="Review"
                name={[`reviews`, `${index}`, `review`]}
                rules={[
                  { required: true, message: "Please enter the review!" },
                ]}
              >
                <Input
                  value={review.review}
                  onChange={(e) =>
                    handleReviewChange(index, {
                      ...review,
                      review: e.target.value,
                    })
                  }
                />
              </Form.Item>
              <div className="flex  items-center">
                <ImageInput
                  name={[`reviews`, `${index}`, `studentImage`]}
                  label="Student Image"
                  rules={[
                    { required: true, message: "Please Upload an image!" },
                  ]}
                  listType="picture-circle"
                  actionUrl="/review/image"
                />
                { form.getFieldValue([
                      `reviews`,
                      `${index}`,
                      `studentImage`,
                    ]) 
                    &&
                  <ImageDisplay
                    url={`/review/download/${form.getFieldValue([
                      `reviews`,
                      `${index}`,
                      `studentImage`,
                    ])}`}
                    className={"h-28 w-28 rounded-full m-2"}
                  />
                }
              </div>
              {reviews.length > 1 && (
                <Button
                  danger
                  size="small"
                  onClick={() => handleRemoveReview(index)}
                >
                  Remove Review
                </Button>
              )}
            </div>
          ))}
          <Button type="dashed" onClick={handleAddReview}>
            <span>+ Add Review</span>
          </Button>
        </Col>
      </Row>
      <Form.Item>
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 m-2 rounded-md"
          >
            Submit
          </button>
        </div>
      </Form.Item>
    </Form>
  );
};

export default UniversityForm;
