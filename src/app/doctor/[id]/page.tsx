'use client';

import React from 'react';
import { Row, Col, Card, Avatar, Typography, Rate, Tag, Divider, Space, Breadcrumb, Button } from 'antd';
import { UserOutlined, CalendarOutlined, SafetyCertificateOutlined, EnvironmentOutlined } from '@ant-design/icons';
import SlotPicker from '@/components/SlotPicker';
import { mockDoctors } from '@/lib/data';
import { useParams } from 'next/navigation';
import Link from 'next/link';

const { Title, Text, Paragraph } = Typography;

const DoctorDetailPage = () => {
    const params = useParams();
    const doctorId = params.id as string;
    const doctor = mockDoctors.find((d) => d.id === doctorId);

    if (!doctor) {
        return <div style={{ padding: 40, textAlign: 'center' }}><Title level={2}>Doctor not found</Title></div>;
    }

    return (
        <div style={{ padding: '40px 0 80px 0' }}>
            <Breadcrumb style={{ marginBottom: 24 }}>
                <Breadcrumb.Item><Link href="/">Home</Link></Breadcrumb.Item>
                <Breadcrumb.Item><Link href="/">Specialists</Link></Breadcrumb.Item>
                <Breadcrumb.Item>{doctor.name}</Breadcrumb.Item>
            </Breadcrumb>

            <Row gutter={[32, 32]}>
                {/* Doctor Info Sidebar */}
                <Col xs={24} lg={9}>
                    <Card bordered={false} style={{ borderRadius: 24, boxShadow: '0 12px 40px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
                        <div style={{ textAlign: 'center', padding: '24px 0', background: 'linear-gradient(to bottom, #f0f9f9, #fff)' }}>
                            <Avatar size={160} src={doctor.image} icon={<UserOutlined />} style={{ border: '6px solid #fff', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }} />
                            <Title level={2} style={{ marginTop: 24, marginBottom: 8 }}>{doctor.name}</Title>
                            <Tag color="teal" style={{ fontSize: 14, padding: '4px 12px' }}>{doctor.specialty}</Tag>
                            <div style={{ marginTop: 12 }}>
                                <Text type="secondary" style={{ fontSize: 13, fontWeight: 500 }}>{doctor.qualification}</Text>
                            </div>
                            <div style={{ marginTop: 16 }}>
                                <Rate disabled defaultValue={doctor.rating} />
                                <div style={{ marginTop: 8 }}>
                                    <Text strong>{doctor.rating}</Text> <Text type="secondary">(500+ Reviews)</Text>
                                </div>
                            </div>
                        </div>

                        <Divider style={{ margin: 0 }} />

                        <div style={{ padding: 24 }}>
                            <Row gutter={[16, 16]}>
                                <Col span={12}>
                                    <Space direction="vertical" size={0}>
                                        <Text type="secondary" style={{ fontSize: 12 }}>Experience</Text>
                                        <Text strong>{doctor.experience} Years</Text>
                                    </Space>
                                </Col>
                                <Col span={12}>
                                    <Space direction="vertical" size={0}>
                                        <Text type="secondary" style={{ fontSize: 12 }}>Consultations</Text>
                                        <Text strong>2,000+</Text>
                                    </Space>
                                </Col>
                                <Col span={24}>
                                    <Space direction="vertical" size={0}>
                                        <Text type="secondary" style={{ fontSize: 12 }}>Languages</Text>
                                        <Text strong>English, Hindi, Spanish</Text>
                                    </Space>
                                </Col>
                            </Row>

                            <Divider />

                            <Title level={5}>Expertise</Title>
                            <Space wrap>
                                <Tag variant="filled">Cardiology</Tag>
                                <Tag variant="filled">Echo-cardiogram</Tag>
                                <Tag variant="filled">Heart Health</Tag>
                            </Space>

                            <Divider />

                            <Title level={5}>Location & Contact</Title>
                            <Space direction="vertical" size="small">
                                <Text><EnvironmentOutlined /> Medical Plaza, East Wing, Tower A</Text>
                                <Text><SafetyCertificateOutlined /> Certified Practitioner</Text>
                            </Space>
                        </div>
                    </Card>
                </Col>

                {/* Booking & Details Main Content */}
                <Col xs={24} lg={15}>
                    <Space direction="vertical" size="large" style={{ width: '100%' }}>
                        <Card bordered={false} style={{ borderRadius: 24, boxShadow: '0 8px 30px rgba(0,0,0,0.04)' }}>
                            <Title level={4}>About {doctor.name}</Title>
                            <Paragraph style={{ color: '#595959', fontSize: 16, lineHeight: 1.8 }}>
                                {doctor.name} is a highly accomplished {doctor.specialty} specialist with over {doctor.experience} years of clinical experience.
                                Known for a patient-centric approach and expertise in advanced medical procedures, {doctor.name} has
                                helped thousands of patients achieve better health outcomes.
                            </Paragraph>
                            <Paragraph style={{ color: '#595959', fontSize: 16, lineHeight: 1.8 }}>
                                Member of the International Medical Association and recipient of the Best Doctor Award in 2023.
                            </Paragraph>
                        </Card>

                        <Card bordered={false} style={{ borderRadius: 24, boxShadow: '0 8px 30px rgba(0,0,0,0.04)', padding: '12px 24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
                                <div style={{ width: 48, height: 48, borderRadius: 12, background: '#e6f7f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <CalendarOutlined style={{ fontSize: 24, color: '#008080' }} />
                                </div>
                                <div>
                                    <Title level={4} style={{ margin: 0 }}>Schedule Appointment</Title>
                                    <Text type="secondary">Select your preferred date and time slot</Text>
                                </div>
                            </div>
                            <SlotPicker doctorId={doctorId} price={doctor.price} availability={doctor.availability} />
                        </Card>

                        <Card bordered={false} style={{ borderRadius: 24, background: '#001529', color: '#fff' }}>
                            <Row align="middle" gutter={24}>
                                <Col flex="1">
                                    <Title level={4} style={{ color: '#fff', margin: 0 }}>Instant Consultation Available</Title>
                                    <Text style={{ color: 'rgba(255,255,255,0.65)' }}>Emergency case? Our specialists are available 24/7 for quick calls.</Text>
                                </Col>
                                <Col>
                                    <Button type="primary" size="large" ghost style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}>Start Quick Chat</Button>
                                </Col>
                            </Row>
                        </Card>
                    </Space>
                </Col>
            </Row>
        </div>
    );
};

export default DoctorDetailPage;
