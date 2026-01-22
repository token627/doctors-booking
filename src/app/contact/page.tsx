'use client';

import React from 'react';
import { Typography, Row, Col, Form, Input, Button, Card, Space, message, Tag, Divider } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, SendOutlined, TwitterOutlined, LinkedinOutlined, FacebookOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const ContactPage = () => {
    const [form] = Form.useForm();

    const onFinish = () => {
        message.success('Thank you for contacting us! We will get back to you soon.');
        form.resetFields();
    };

    return (
        <div style={{ padding: '60px 0' }}>
            <div style={{ textAlign: 'center', marginBottom: 80 }}>
                <Tag color="blue" style={{ borderRadius: 20, padding: '4px 16px', marginBottom: 24, fontWeight: 600 }}>
                    WE&apos;RE HERE TO HELP
                </Tag>
                <Title level={1} style={{ fontSize: '3.5rem', fontWeight: 800, color: '#008080' }}>Let&apos;s Start a Conversation</Title>
                <Paragraph style={{ fontSize: 20, color: '#666', maxWidth: 600, margin: '0 auto' }}>
                    Have questions about our platform or need technical support?
                    Our team is ready to assist you.
                </Paragraph>
            </div>

            <Row gutter={[48, 48]}>
                <Col xs={24} lg={10}>
                    <Space vertical size={32} style={{ width: '100%' }}>
                        <div>
                            <Title level={3}>Support Channels</Title>
                            <Paragraph type="secondary">Reach out through any of these channels for a quick response.</Paragraph>
                        </div>

                        <Card variant='borderless' className="hover-lift" style={{ borderRadius: 24, boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                            <Space vertical size="large" style={{ width: '100%' }}>
                                <Space size="middle" align="start">
                                    <div style={{ width: 40, height: 40, borderRadius: 12, background: '#f0f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <EnvironmentOutlined style={{ fontSize: 20, color: '#008080' }} />
                                    </div>
                                    <div>
                                        <Text strong style={{ display: 'block', fontSize: 16 }}>Headquarters</Text>
                                        <Text type="secondary">123 Health Ave, Medical District, NY 10001</Text>
                                    </div>
                                </Space>
                                <Space size="middle" align="start">
                                    <div style={{ width: 40, height: 40, borderRadius: 12, background: '#fff1f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <PhoneOutlined style={{ fontSize: 20, color: '#ff4d4f' }} />
                                    </div>
                                    <div>
                                        <Text strong style={{ display: 'block', fontSize: 16 }}>Phone Support</Text>
                                        <Text type="secondary">+1 (555) 123-4567 <br /> <span style={{ fontSize: 12 }}>Mon-Fri, 9am - 6pm EST</span></Text>
                                    </div>
                                </Space>
                                <Space size="middle" align="start">
                                    <div style={{ width: 40, height: 40, borderRadius: 12, background: '#e6f7ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <MailOutlined style={{ fontSize: 20, color: '#1890ff' }} />
                                    </div>
                                    <div>
                                        <Text strong style={{ display: 'block', fontSize: 16 }}>Email Us</Text>
                                        <Text type="secondary">support@mediconnect.com</Text>
                                    </div>
                                </Space>
                            </Space>

                            <Divider />

                            <div>
                                <Text strong style={{ display: 'block', marginBottom: 16 }}>Follow Us</Text>
                                <Space size="middle">
                                    <Button shape="circle" icon={<TwitterOutlined />} />
                                    <Button shape="circle" icon={<LinkedinOutlined />} />
                                    <Button shape="circle" icon={<FacebookOutlined />} />
                                </Space>
                            </div>
                        </Card>
                    </Space>
                </Col>

                <Col xs={24} lg={14}>
                    <Card bordered={false} style={{ borderRadius: 32, boxShadow: '0 30px 60px rgba(0, 128, 128, 0.08)', padding: 32 }}>
                        <Title level={3} style={{ marginBottom: 32 }}>Send a Message</Title>
                        <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
                            <Row gutter={24}>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="name"
                                        label="Your Name"
                                        rules={[{ required: true, message: 'Please enter your name' }]}
                                    >
                                        <Input size="large" placeholder="E.g. John Doe" style={{ borderRadius: 12 }} />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} md={12}>
                                    <Form.Item
                                        name="email"
                                        label="Email Address"
                                        rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}
                                    >
                                        <Input size="large" placeholder="E.g. john@example.com" style={{ borderRadius: 12 }} />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item
                                name="subject"
                                label="Subject"
                                rules={[{ required: true, message: 'Please enter a subject' }]}
                            >
                                <Input size="large" placeholder="How can we help you?" style={{ borderRadius: 12 }} />
                            </Form.Item>

                            <Form.Item
                                name="message"
                                label="Message"
                                rules={[{ required: true, message: 'Please enter your message' }]}
                            >
                                <TextArea rows={5} placeholder="Tell us more about your inquiry..." style={{ borderRadius: 16 }} />
                            </Form.Item>

                            <Form.Item style={{ marginBottom: 0 }}>
                                <Button type="primary" size="large" icon={<SendOutlined />} htmlType="submit" block style={{ height: 56, borderRadius: 16, fontSize: 16 }}>
                                    Send Message
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ContactPage;
