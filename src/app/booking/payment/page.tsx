'use client';

import React, { useState, Suspense } from 'react';
import { Card, Form, Input, Button, Typography, Row, Col, Divider, Steps, message } from 'antd';
import { CreditCardOutlined, SafetyOutlined, UserOutlined } from '@ant-design/icons';
import { useRouter, useSearchParams } from 'next/navigation';
import { mockDoctors } from '@/lib/data';

const { Title, Text } = Typography;

function PaymentContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(false);

    const doctorId = searchParams.get('doctorId');
    const date = searchParams.get('date');
    const time = searchParams.get('time');
    const price = searchParams.get('price');

    const doctor = mockDoctors.find((d) => d.id === doctorId);

    const onFinish = (values: any) => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            router.push('/booking/success');
            message.success('Payment successful!');
        }, 1500);
    };

    if (!doctor) return <div>Invalid booking details</div>;

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 0' }}>
            <Steps
                current={1}
                items={[
                    { title: 'Select Doctor' },
                    { title: 'Payment', status: 'process' },
                    { title: 'Confirmation' },
                ]}
                style={{ marginBottom: 40 }}
            />

            <Row gutter={32}>
                <Col xs={24} md={12}>
                    <Card title="Booking Summary" bordered={false} style={{ height: '100%', background: '#fafafa' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                            <UserOutlined style={{ fontSize: 24, marginRight: 12, color: '#008080' }} />
                            <div>
                                <Text type="secondary">Doctor</Text>
                                <div style={{ fontWeight: 600 }}>{doctor.name}</div>
                                <Text type="secondary" style={{ fontSize: 12 }}>{doctor.specialty}</Text>
                            </div>
                        </div>

                        <Divider />

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <Text>Date</Text>
                            <Text strong>{date}</Text>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <Text>Time</Text>
                            <Text strong>{time}</Text>
                        </div>

                        <Divider />

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}>
                            <Text strong>Total Amount</Text>
                            <Text strong style={{ color: '#008080' }}>${price}</Text>
                        </div>
                    </Card>
                </Col>

                <Col xs={24} md={12}>
                    <Card title="Payment Details">
                        <Form layout="vertical" onFinish={onFinish}>
                            <Form.Item
                                label="Card Number"
                                name="cardNumber"
                                rules={[{ required: true, message: 'Please enter card number' }]}
                            >
                                <Input prefix={<CreditCardOutlined />} placeholder="0000 0000 0000 0000" />
                            </Form.Item>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        label="Expiry Date"
                                        name="expiry"
                                        rules={[{ required: true, message: 'Required' }]}
                                    >
                                        <Input placeholder="MM/YY" />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="CVV"
                                        name="cvv"
                                        rules={[{ required: true, message: 'Required' }]}
                                    >
                                        <Input prefix={<SafetyOutlined />} placeholder="123" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item
                                label="Card Holder Name"
                                name="name"
                                rules={[{ required: true, message: 'Please enter name' }]}
                            >
                                <Input placeholder="JOHN DOE" />
                            </Form.Item>

                            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                                Pay ${price} & Confirm
                            </Button>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}

export default function PaymentPage() {
    return (
        <Suspense fallback={<div>Loading payment...</div>}>
            <PaymentContent />
        </Suspense>
    );
}
