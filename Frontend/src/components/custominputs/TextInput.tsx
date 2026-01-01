import React from 'react';
import { Form, Input } from 'antd';

interface TextInputProps {
  name: string;
  label: React.ReactNode | string;
  prefix?: React.ReactNode | string;
  placeholder: string;
  className?: string;
  rules?: any;
}

const TextInput: React.FC<TextInputProps> = ({
  name,
  label,
  prefix,
  placeholder,
  className,
  rules,
}) => {
  return (
    <Form.Item name={name} label={label} rules={rules}>
      <Input
        prefix={prefix}
        type='text'
        placeholder={placeholder}
        className={className}
        size='large'
      />
    </Form.Item>
  );
};

export { TextInput };
