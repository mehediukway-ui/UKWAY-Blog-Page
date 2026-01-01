"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import { Form, Input } from "antd";
import { login } from "@/api/auth/apis";
import { toast } from "react-toastify";

function AdminLogin() {
  const router = useRouter();
  const [form] = Form.useForm();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (window !== undefined) {
          const token = localStorage.getItem("token");
          if (token) {
            router.push("/admin");
          } else {
            setIsAuthenticated(true);
          }
        }
      } catch (error) {
        router.push("/admin/login");
      }
    };

    checkAuth();
  }, [router, isAuthenticated]);

  const loginEmailPassword = async (email: string, password: string) => {
    try {
      const response = await login(email, password);
      console.log(response);

      if (response.status === "success") {
        localStorage.setItem("token", response.accessToken);
        // route to home
        toast("Successfully Logged in");
        router.push("/admin");
      }
    } catch (error: any) {
      console.error("Error logging in:", error);
      toast(error.message);
    }
  };

  const onFinish = async (values: any) => {
    await loginEmailPassword(values.email, values.password);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="to-secondary relative flex min-h-screen flex-col items-center justify-center overflow-hidden ">
      {isAuthenticated && (
        <div className="w-full p-6 rounded-md shadow-lg lg:max-w-md md:max-w-xl bg-white">
          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
            <div className="space-y-4">
              <div className="flex-col">
                <h1 className="text-center text-2xl font-bold">{"Login"}</h1>
                <p className="mt-[14px] text-center">
                  {"Welcome back! Please enter your details."}
                </p>
              </div>
              <Form
                form={form}
                layout="vertical"
                name="login_form"
                initialValues={{ modifier: "public" }}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
              >
                <Form.Item
                  className="w-full"
                  name="email"
                  label={<span className="">Email</span>}
                  rules={[
                    {
                      required: true,
                      message: "Please input your email",
                    },
                    {
                      type: "email",
                      message: "Please enter a valid email",
                    },
                  ]}
                >
                  <Input
                    autoComplete="email"
                    placeholder="Enter your email"
                    className={"h-12"}
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  label="password"
                  rules={[
                    { required: true, message: "Please input your password" },
                    {
                      min: 6,
                      message: "Password must be at least 6 characters",
                    },
                  ]}
                >
                  <Input.Password
                    type="password"
                    autoComplete="currentpassword"
                    className="h-12"
                    placeholder="Enter your password"
                    size="large"
                  />
                </Form.Item>

                <Form.Item>
                  <div className="w-full text-white cursor-pointer">
                    <Input
                      type="submit"
                      value={"Sign in"}
                      className="rounded-[8px] p-3 bg-[#001580] text-white text-[16px] cursor-pointer hover:bg-black"
                    />
                  </div>
                </Form.Item>
              </Form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminLogin;
