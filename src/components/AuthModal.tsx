'use client';

import React, { useState } from 'react';
import { Modal, Form, Input, Button, Tabs } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '@/context/AuthContext';

interface AuthModalProps {
    open: boolean;
    onCancel: () => void;
    initialTab?: 'login' | 'register';
}

const AuthModal: React.FC<AuthModalProps> = ({ open, onCancel, initialTab = 'login' }) => {
    const [activeKey, setActiveKey] = useState<string>(initialTab);
    const { login, register } = useAuth();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            if (activeKey === 'login') {
                await login(values.email);
            } else {
                await register(values.name, values.email, values.phone);
            }
            onCancel();
            form.resetFields();
        } catch (error) {
            // handled in context usually, or capture here
        } finally {
            setLoading(false);
        }
    };

    const items = [
        {
            key: 'login',
            label: 'Login',
            children: (
                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        name="email"
                        rules={[{ required: true, message: 'Please input your email!' }]}
                    >
                        <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
                    </Form.Item>
                    {/* Mock Password for UI completeness */}
                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                            Login
                        </Button>
                    </Form.Item>
                </Form>
            ),
        },
        {
            key: 'register',
            label: 'Register',
            children: (
                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        name="name"
                        rules={[{ required: true, message: 'Please input your name!' }]}
                    >
                        <Input prefix={<UserOutlined />} placeholder="Full Name" size="large" />
                    </Form.Item>
                    <Form.Item
                        name="email"
                        rules={[{ required: true, message: 'Please input your email!', type: 'email' }]}
                    >
                        <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
                    </Form.Item>
                    <Form.Item
                        name="phone"
                        rules={[{ required: true, message: 'Please input your phone!' }]}
                    >
                        <Input prefix={<PhoneOutlined />} placeholder="Phone Number" size="large" />
                    </Form.Item>
                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: 'Create a password!' }]}
                    >
                        <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
                        <div style={{ marginTop: 8, fontSize: 12, color: '#888' }}>
                            Note: This is a demo. Password is not validated securely.
                        </div>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                            Register
                        </Button>
                    </Form.Item>
                </Form>
            ),
        },
    ];

    return (
        <Modal
            open={open}
            onCancel={onCancel}
            footer={null}
            destroyOnClose
            centered
        >
            <Tabs
                activeKey={activeKey}
                onChange={setActiveKey}
                items={items}
                centered
            />
        </Modal>
    );
};

export default AuthModal;
