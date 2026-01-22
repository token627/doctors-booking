'use client';

import React, { useState } from 'react';
import { Typography, Row, Col, Card, Tag, Button, Tabs, Empty, Modal, List, Space, Badge, Avatar, Divider } from 'antd';
import {
    CalendarOutlined,
    ClockCircleOutlined,
    VideoCameraOutlined,
    EnvironmentOutlined,
    FileTextOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    HistoryOutlined,
    MedicineBoxOutlined,
    UserOutlined
} from '@ant-design/icons';
import { mockAppointments, Appointment, Prescription } from '@/lib/data';

const { Title, Text, Paragraph } = Typography;

const MyAppointments = () => {
    const [isPrescriptionModalVisible, setIsPrescriptionModalVisible] = useState(false);
    const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

    const showPrescriptionModal = (prescription: Prescription) => {
        setSelectedPrescription(prescription);
        setIsPrescriptionModalVisible(true);
    };

    const handleOk = () => {
        setIsPrescriptionModalVisible(false);
    };

    const handleCancel = () => {
        setIsPrescriptionModalVisible(false);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'upcoming': return 'processing';
            case 'completed': return 'success';
            case 'cancelled': return 'error';
            default: return 'default';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'upcoming': return <ClockCircleOutlined />;
            case 'completed': return <CheckCircleOutlined />;
            case 'cancelled': return <CloseCircleOutlined />;
            default: return null;
        }
    };

    const renderAppointmentCard = (appointment: Appointment) => (
        <Card
            key={appointment.id}
            className="hover-lift"
            style={{
                marginBottom: 24,
                borderRadius: 24,
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                border: '1px solid #f0f0f0'
            }}
            bodyStyle={{ padding: 24 }}
        >
            <Row gutter={[24, 24]} align="middle">
                <Col xs={24} sm={4} md={3} style={{ textAlign: 'center' }}>
                    <Avatar
                        src={appointment.doctorImage}
                        size={80}
                        icon={<UserOutlined />}
                        style={{ border: '4px solid #fff', boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}
                    />
                </Col>
                <Col xs={24} sm={10} md={11}>
                    <Space direction="vertical" size={4}>
                        <Title level={4} style={{ margin: 0 }}>{appointment.doctorName}</Title>
                        <Text type="secondary" style={{ fontSize: 16 }}>{appointment.doctorSpecialty}</Text>
                        <Space style={{ marginTop: 8 }}>
                            <Tag icon={<CalendarOutlined />} color="blue" style={{ borderRadius: 8, padding: '4px 12px' }}>
                                {appointment.date}
                            </Tag>
                            <Tag icon={<ClockCircleOutlined />} color="orange" style={{ borderRadius: 8, padding: '4px 12px' }}>
                                {appointment.time}
                            </Tag>
                        </Space>
                    </Space>
                </Col>
                <Col xs={24} sm={10} md={10} style={{ textAlign: 'right' }}>
                    <div style={{ marginBottom: 16 }}>
                        <Tag
                            color={getStatusColor(appointment.status)}
                            icon={getStatusIcon(appointment.status)}
                            style={{
                                borderRadius: 20,
                                padding: '4px 16px',
                                fontWeight: 700,
                                textTransform: 'capitalize',
                                fontSize: 14
                            }}
                        >
                            {appointment.status}
                        </Tag>
                        <Tag color="cyan" icon={appointment.type === 'Video Call' ? <VideoCameraOutlined /> : <EnvironmentOutlined />} style={{ borderRadius: 20, padding: '4px 12px', fontSize: 14 }}>
                            {appointment.type}
                        </Tag>
                    </div>
                    {appointment.status === 'completed' && appointment.prescription && (
                        <Button
                            type="primary"
                            icon={<FileTextOutlined />}
                            onClick={() => showPrescriptionModal(appointment.prescription!)}
                            style={{
                                borderRadius: 12,
                                height: 44,
                                padding: '0 24px',
                                fontSize: 15,
                                background: '#008080',
                                border: 'none'
                            }}
                        >
                            View Prescription
                        </Button>
                    )}
                    {appointment.status === 'upcoming' && (
                        <Space size="middle">
                            <Button danger style={{ borderRadius: 12, height: 44 }}>Cancel Appointment</Button>
                            <Button type="primary" style={{ borderRadius: 12, height: 44, padding: '0 24px' }}>Join Call</Button>
                        </Space>
                    )}
                </Col>
            </Row>
        </Card>
    );

    const filterAppointments = (status: string) => mockAppointments.filter((apt: Appointment) => apt.status === status);

    const tabItems = [
        {
            key: '1',
            label: (
                <Space>
                    <ClockCircleOutlined />
                    Upcoming
                    <Badge count={filterAppointments('upcoming').length} offset={[10, -5]} style={{ backgroundColor: '#1890ff' }} />
                </Space>
            ),
            children: (
                <div style={{ marginTop: 24 }}>
                    {filterAppointments('upcoming').length > 0 ? (
                        filterAppointments('upcoming').map((apt: Appointment) => renderAppointmentCard(apt))
                    ) : (
                        <Empty description="No upcoming appointments" style={{ padding: '80px 0' }} />
                    )}
                </div>
            )
        },
        {
            key: '2',
            label: (
                <Space>
                    <HistoryOutlined />
                    Completed
                </Space>
            ),
            children: (
                <div style={{ marginTop: 24 }}>
                    {filterAppointments('completed').length > 0 ? (
                        filterAppointments('completed').map((apt: Appointment) => renderAppointmentCard(apt))
                    ) : (
                        <Empty description="No completed appointments" />
                    )}
                </div>
            )
        },
        {
            key: '3',
            label: (
                <Space>
                    <CloseCircleOutlined />
                    Cancelled
                </Space>
            ),
            children: (
                <div style={{ marginTop: 24 }}>
                    {filterAppointments('cancelled').length > 0 ? (
                        filterAppointments('cancelled').map((apt: Appointment) => renderAppointmentCard(apt))
                    ) : (
                        <Empty description="No cancelled appointments" />
                    )}
                </div>
            )
        }
    ];

    return (
        <div style={{ paddingBottom: 80 }}>
            {/* Header Hero */}
            <div className="full-width-breakout curved-bottom-right" style={{
                padding: '80px 48px 120px 48px',
                background: 'linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%)',
                marginTop: '-24px',
                marginBottom: 60
            }}>
                <div style={{ maxWidth: 1000, margin: '0 auto' }}>
                    <Title level={1} style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: 16 }}>
                        My <span className="text-gradient">Appointments</span>
                    </Title>
                    <Text style={{ fontSize: '1.2rem', color: '#666' }}>
                        Manage your health journey, view consultations history, and access prescriptions.
                    </Text>
                </div>
            </div>

            <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px' }}>
                <Tabs
                    defaultActiveKey="1"
                    items={tabItems}
                    size="large"
                    className="custom-tabs"
                    style={{ marginBottom: 32 }}
                />
            </div>

            {/* Prescription Modal */}
            <Modal
                title={
                    <Space style={{ fontSize: 24 }}>
                        <MedicineBoxOutlined style={{ color: '#008080' }} />
                        <span>Medical Prescription</span>
                    </Space>
                }
                open={isPrescriptionModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
                footer={[
                    <Button key="download" icon={<FileTextOutlined />} style={{ borderRadius: 10 }}>Download PDF</Button>,
                    <Button key="close" type="primary" onClick={handleOk} style={{ borderRadius: 10, background: '#008080', border: 'none' }}>Close</Button>
                ]}
                width={700}
                centered
                bodyStyle={{ padding: '24px 32px' }}
            >
                {selectedPrescription && (
                    <div>
                        <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <div>
                                <Text type="secondary" style={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: 12, fontWeight: 700 }}>Prescription ID</Text>
                                <div style={{ fontSize: 18, fontWeight: 700 }}>#{selectedPrescription.id}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <Text type="secondary" style={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: 12, fontWeight: 700 }}>Date Issued</Text>
                                <div style={{ fontSize: 18, fontWeight: 700 }}>{selectedPrescription.date}</div>
                            </div>
                        </div>

                        <Divider style={{ margin: '16px 0' }} />

                        <Title level={4} style={{ marginBottom: 20 }}>Medicines & Dosage</Title>
                        <List
                            dataSource={selectedPrescription.medicines}
                            renderItem={(item: { name: string; dosage: string; instructions: string }) => (
                                <List.Item style={{ padding: '20px 0' }}>
                                    <List.Item.Meta
                                        avatar={
                                            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#f0f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <MedicineBoxOutlined style={{ fontSize: 24, color: '#008080' }} />
                                            </div>
                                        }
                                        title={<Text style={{ fontSize: 18, fontWeight: 700 }}>{item.name}</Text>}
                                        description={
                                            <div style={{ marginTop: 4 }}>
                                                <Badge status="processing" text={<Text strong>{item.dosage}</Text>} />
                                                <Paragraph style={{ marginTop: 8, color: '#666', fontSize: 15 }}>
                                                    {item.instructions}
                                                </Paragraph>
                                            </div>
                                        }
                                    />
                                </List.Item>
                            )}
                        />

                        <div style={{ marginTop: 32, padding: 24, background: '#f9f9f9', borderRadius: 16 }}>
                            <Text strong style={{ display: 'block', marginBottom: 8 }}>Doctor&apos;s Advice:</Text>
                            <Text type="secondary" style={{ fontSize: 15 }}>
                                Please follow the prescribed dosage carefully. If symptoms persist or any side effects occur, contact the clinic immediately. Drink plenty of water and maintain a healthy diet.
                            </Text>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default MyAppointments;
