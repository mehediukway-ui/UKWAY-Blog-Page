import React from 'react';
import { Form, Input } from 'antd';

interface EmailInputProps {
  name: string;
  label: React.ReactNode | string;
  placeholder: string;
  className?: string;
  rules: any;
}

const EmailInput: React.FC<EmailInputProps> = ({
  name,
  label,
  placeholder,
  className,
  rules,
}) => {
  return (
    <Form.Item name={name} label={label} rules={rules}>
      <Input
        type='email'
        autoComplete='email'
        placeholder={placeholder}
        className={className}
        size='large'
      />
    </Form.Item>
  );
};

export { EmailInput };
