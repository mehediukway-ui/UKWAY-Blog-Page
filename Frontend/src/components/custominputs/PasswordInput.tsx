import React from 'react';
import { Form, Input } from 'antd';

interface PasswordInputProps {
  name: string;
  label: React.ReactNode | string;
  placeholder: string;
  className?: string;
  rules: any;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  name,
  label,
  placeholder,
  className,
  rules,
}) => {
  return (
    <Form.Item name={name} label={label} rules={rules}>
      <Input.Password
        type='password'
        autoComplete='currentpassword'
        placeholder={placeholder}
        className={className}
        size='large'
      />
    </Form.Item>
  );
};

export { PasswordInput };
