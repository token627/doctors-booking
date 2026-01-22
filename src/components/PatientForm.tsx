'use client';

import React, { useState } from 'react';
import { Form, Input, Select, Button, DatePicker, Card } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Option } = Select;

export interface PatientData {
    name: string;
    email?: string;
    phone?: string;
    gender: string;
    dob: string;
}

interface PatientFormProps {
    onSubmit: (data: PatientData) => void;
    initialData?: Partial<PatientData>;
    loading?: boolean;
}

const PatientForm: React.FC<PatientFormProps> = ({ onSubmit, initialData, loading = false }) => {
    const [form] = Form.useForm();

    const onFinish = (values: any) => {
        const formattedData: PatientData = {
            ...values,
            dob: values.dob ? values.dob.format('YYYY-MM-DD') : '',
        };
        onSubmit(formattedData);
    };

    return (
        <Card title="Patient Details" bordered={false} style={{ boxShadow: 'none' }}>
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                initialValues={{
                    ...initialData,
                    dob: initialData?.dob ? dayjs(initialData.dob) : null,
                }}
            >
                <Form.Item
                    name="name"
                    label="Patient Name"
                    rules={[{ required: true, message: 'Please enter patient name' }]}
                >
                    <Input prefix={<UserOutlined />} placeholder="Full Name" />
                </Form.Item>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <Form.Item
                        name="email"
                        label="Email (Optional)"
                        rules={[{ type: 'email', message: 'Invalid email' }]}
                    >
                        <Input prefix={<MailOutlined />} placeholder="Email" />
                    </Form.Item>

                    <Form.Item
                        name="phone"
                        label="Phone (Optional)"
                    >
                        <Input prefix={<PhoneOutlined />} placeholder="Phone Number" />
                    </Form.Item>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <Form.Item
                        name="gender"
                        label="Gender"
                        rules={[{ required: true, message: 'Please select gender' }]}
                    >
                        <Select placeholder="Select Gender">
                            <Option value="Male">Male</Option>
                            <Option value="Female">Female</Option>
                            <Option value="Other">Other</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="dob"
                        label="Date of Birth"
                        rules={[{ required: true, message: 'Please select Date of Birth' }]}
                    >
                        <DatePicker style={{ width: '100%' }} maxDate={dayjs()} />
                    </Form.Item>
                </div>

                <Form.Item>
                    <Button type="primary" htmlType="submit" block loading={loading}>
                        Confirm Patient Details
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    );
};

export default PatientForm;
