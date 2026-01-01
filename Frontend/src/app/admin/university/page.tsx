"use client";
import React, { useState } from "react";

import { Form, Modal } from "antd";
import UniversityForm from "@/components/university/UniversityForm";
import {
  addUniversity,
  addUniversityReview,
  editUniversity,
} from "@/api/university/universityApi";
import UniversityTableAdmin from "@/components/university/UniversityTableAdmin";
import UniversityReviewForm from "@/components/university/UniversityReviewForm";
import UniverstiyAntdTable from "@/components/university/UniversityAntdTable";

function University() {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isReviewModalVisible, setIsReviewModalVisible] = useState(false);
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [reviews, setReviews] = useState<any>([]);

  const openModal = () => {
    setIsModalVisible(true);
  };

  const closeModal = () => {
    form.resetFields();
    setIsEditing(false);
    setIsModalVisible(false);
    setUniversityId(null);
  };

  const handleAddUniversity = async (newUniversity: any) => {
    if (isEditing) {
      console.log(newUniversity);
      try {
        const response = await editUniversity(newUniversity);
        console.log(response);
        closeModal();
      } catch (error) {
        console.log(error);
      } finally {
        form.resetFields();
        setIsEditing(false);
        closeModal();
      }
    } else {
      try {
        const response = await addUniversity(newUniversity);
        setUniversityId(response.id);
        closeModal();
        // openReviewModal();
      } catch (error) {
        console.error("Error adding university:", error);
      }
    }
  };

  const handleEditUniversity = async (record: any) => {
    setIsEditing(true);
    console.log(record);
    form.setFieldsValue(record);
    setReviews(record.reviews)
    setIsModalVisible(true);
  };

  return (
    <div className="bg-white">
      <div className="flex justify-end mr-12">
        <button
          onClick={openModal}
          className="bg-[#001580] text-white p-2 mt-2 rounded-md flex justify-end"
        >
          Add New University
        </button>
      </div>
      {!isModalVisible && !isReviewModalVisible && (
        <UniverstiyAntdTable handleUniversityEdit={handleEditUniversity} />
      )}
      {/* {!isModalVisible && !isReviewModalVisible && <UniversityTableAdmin />} */}
      <Modal
        title={`${isEditing ? "Edit University" : "Add New University"}`}
        open={isModalVisible}
        onCancel={closeModal}
        footer={null}
        width={800}
      >
        <UniversityForm reviews={reviews} setReviews={setReviews} onSubmit={handleAddUniversity} form={form} />
      </Modal>
    </div>
  );
}

export default University;
