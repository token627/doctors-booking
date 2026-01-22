'use client';

import React from 'react';
import { Card, Avatar, Typography, Rate, Tag, Button, Divider } from 'antd';
import { UserOutlined, CalendarOutlined, CheckCircleFilled, DollarOutlined, ClockCircleOutlined, BookOutlined, StarFilled, SafetyCertificateOutlined, ThunderboltOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Doctor } from '@/lib/data';

const { Text, Title } = Typography;

interface DoctorCardProps {
    doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
    const router = useRouter();

    return (
        <Card
            hoverable
            className="hover-lift"
            style={{
                width: '100%',
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid #f0f4f8',
                boxShadow: '0 12px 30px rgba(0,0,0,0.03)',
                background: '#fff',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease'
            }}
            bodyStyle={{ padding: 0, flex: 1, display: 'flex', flexDirection: 'column' }}
        >
            <Link href={`/doctor/${doctor.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>

                {/* Header Feature Region */}
                <div style={{ position: 'relative', height: 110, background: 'linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%)', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 12, right: 16, zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                        {/* Status & Fee Row */}
                        <div style={{ display: 'flex', gap: 8 }}>
                            <Tag color="green" style={{
                                borderRadius: '10px',
                                border: 'none',
                                boxShadow: '0 4px 10px rgba(0,128,0,0.05)',
                                color: '#52c41a',
                                fontWeight: 700,
                                margin: 0,
                                padding: '2px 10px',
                                background: '#fff'
                            }}>
                                <ThunderboltOutlined style={{ marginRight: 4 }} />Instant
                            </Tag>
                            <Tag color="white" style={{
                                borderRadius: '10px',
                                border: 'none',
                                boxShadow: '0 4px 10px rgba(0,0,80,0.05)',
                                color: '#008080',
                                fontWeight: 700,
                                margin: 0,
                                padding: '2px 10px'
                            }}>
                                <DollarOutlined style={{ marginRight: 4 }} />{doctor.price}
                            </Tag>
                        </div>

                        {/* Rating Row */}
                        <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.7)', padding: '2px 8px', borderRadius: '8px', backdropFilter: 'blur(4px)' }}>
                            <StarFilled style={{ color: '#faad14', fontSize: 13, marginRight: 4 }} />
                            <Text strong style={{ fontSize: 13, color: '#1a1a1a' }}>{doctor.rating}</Text>
                        </div>
                    </div>
                </div>

                {/* Avatar Positioning with Green Dot */}
                <div style={{ padding: '0 20px', marginTop: -40, position: 'relative', zIndex: 5 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
                        <div style={{ position: 'relative', borderRadius: '50%', padding: 4, background: '#fff' }}>
                            <div className="hover-zoom">
                                <Avatar
                                    src={doctor.image}
                                    size={84}
                                    icon={<UserOutlined />}
                                    style={{
                                        border: '4px solid #fff',
                                        boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
                                    }}
                                />
                            </div>
                            {/* Green Availability Dot */}
                            <div style={{
                                position: 'absolute',
                                bottom: 8,
                                right: 8,
                                width: 16,
                                height: 16,
                                backgroundColor: '#52c41a',
                                borderRadius: '50%',
                                border: '3px solid #fff',
                                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                                zIndex: 1
                            }} />
                        </div>
                        <div style={{ paddingBottom: 8, flex: 1 }}>
                            <Tag color="cyan" style={{
                                borderRadius: 10,
                                fontSize: '11px',
                                fontWeight: 700,
                                border: 'none',
                                background: '#e6fdfd',
                                color: '#008080',
                                margin: 0,
                                maxWidth: '140px',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                            }}>
                                {doctor.specialty}
                            </Tag>
                        </div>
                    </div>

                    {/* Additional Info Tags Below Avatar */}
                    <div style={{ marginTop: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <Tag
                            icon={<SafetyCertificateOutlined />}
                            color="blue"
                            style={{
                                borderRadius: 8,
                                fontSize: '11px',
                                border: 'none',
                                background: '#f0f5ff',
                                color: '#1d39c4'
                            }}
                        >
                            Verified
                        </Tag>
                        <Tag
                            icon={<ClockCircleOutlined />}
                            color="orange"
                            style={{
                                borderRadius: 8,
                                fontSize: '11px',
                                border: 'none',
                                background: '#fff7e6',
                                color: '#d46b08'
                            }}
                        >
                            Today
                        </Tag>
                    </div>
                </div>

                {/* Main Content Body */}
                <div style={{ padding: '16px 20px 20px 20px' }}>
                    <div style={{ marginBottom: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Title level={4} style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#141414' }}>
                                {doctor.name}
                            </Title>
                            <CheckCircleFilled style={{ color: '#1890ff', fontSize: 18, flexShrink: 0 }} />
                        </div>

                        {/* Experience Tag */}
                        <div style={{ marginTop: 8 }}>
                            <Tag color="blue" style={{
                                borderRadius: 6,
                                margin: 0,
                                fontSize: '12px',
                                fontWeight: 700,
                                border: 'none',
                                background: '#f0f5ff',
                                color: '#1d39c4',
                                padding: '2px 8px'
                            }}>
                                {doctor.experience} Yrs Clinical Experience
                            </Tag>
                        </div>

                        {/* Qualification Section */}
                        <div style={{ marginTop: 10, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                            <BookOutlined style={{ color: '#8c8c8c', marginTop: 4 }} />
                            <Text type="secondary" style={{ fontSize: '13px', fontWeight: 500, color: '#595959' }}>
                                {doctor.qualification}
                            </Text>
                        </div>
                    </div>

                    <Divider style={{ margin: '14px 0', opacity: 0.6 }} />

                    {/* Stats Summary */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <Rate disabled defaultValue={doctor.rating} style={{ fontSize: 13, color: '#faad14' }} />
                        </div>
                        <Text type="secondary" style={{ fontSize: 12, fontWeight: 500 }}>2K+ Patients</Text>
                    </div>
                </div>
            </Link>

            {/* CTA Action Bottom */}
            <div style={{ padding: '0 20px 20px 20px' }}>
                <Button
                    type="primary"
                    size="large"
                    block
                    icon={<CalendarOutlined />}
                    style={{
                        height: 54,
                        borderRadius: 16,
                        fontWeight: 700,
                        boxShadow: '0 10px 20px rgba(0, 128, 128, 0.15)',
                        background: '#008080',
                        fontSize: '16px',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        router.push(`/doctor/${doctor.id}`);
                    }}
                >
                    Book Now
                </Button>
            </div>
        </Card>
    );
};

export default DoctorCard;
