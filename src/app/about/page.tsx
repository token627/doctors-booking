'use client';

import React from 'react';
import { Typography, Row, Col, Card, Space, Divider, Tag, Button, Statistic } from 'antd';
import { RocketOutlined, EyeOutlined, TeamOutlined, HeartOutlined, GlobalOutlined, SafetyCertificateOutlined, TrophyOutlined, UserOutlined, ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const AboutPage = () => {
    return (
        <div style={{ paddingBottom: 80 }}>
            {/* Hero Section - Full Width */}
            <div className="full-width-breakout curved-bottom-right" style={{
                textAlign: 'center',
                padding: '120px 48px 160px 48px',
                background: 'linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%)',
                marginTop: '-24px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <Tag color="cyan" style={{ borderRadius: 20, padding: '4px 16px', marginBottom: 24, fontWeight: 600 }}>
                        ESTABLISHED 2024
                    </Tag>
                    <Title level={1} style={{ fontSize: '4.5rem', marginBottom: 24, fontWeight: 800, letterSpacing: '-2px', lineHeight: 1.1 }}>
                        Revolutionizing <br /> <span className="text-gradient">Healthcare Access</span>
                    </Title>
                    <Paragraph style={{ fontSize: '1.4rem', color: '#666', marginBottom: 48, lineHeight: 1.6 }}>
                        MediConnect bridges the gap between patients and world-class medical expertise,
                        making quality healthcare accessible to everyone, everywhere.
                    </Paragraph>
                </div>

                {/* Decorative elements */}
                <div className="animate-float" style={{ position: 'absolute', top: 100, left: '10%', opacity: 0.08 }}>
                    <HeartOutlined style={{ fontSize: 200 }} />
                </div>
                <div className="animate-float" style={{ position: 'absolute', top: 150, right: '10%', opacity: 0.08, animationDelay: '1.5s' }}>
                    <SafetyCertificateOutlined style={{ fontSize: 180 }} />
                </div>
            </div>

            {/* Stats Section */}
            <div style={{ maxWidth: 1200, margin: '-80px auto 100px auto', position: 'relative', zIndex: 2 }}>
                <Row gutter={[32, 32]}>
                    {[
                        { label: 'Verified Doctors', value: '500+', icon: <UserOutlined />, color: '#008080' },
                        { label: 'Consultations', value: '50K+', icon: <ClockCircleOutlined />, color: '#1890ff' },
                        { label: 'Countries Served', value: '50+', icon: <GlobalOutlined />, color: '#722ed1' },
                        { label: 'Patient Satisfaction', value: '98%', icon: <TrophyOutlined />, color: '#52c41a' },
                    ].map((stat, i) => (
                        <Col xs={12} md={6} key={i}>
                            <Card bordered={false} className="hover-lift" style={{ borderRadius: 24, boxShadow: '0 20px 40px rgba(0,0,0,0.06)', textAlign: 'center', padding: 24 }}>
                                <Space direction="vertical" size={12}>
                                    <div style={{ fontSize: 36, color: stat.color }}>{stat.icon}</div>
                                    <Statistic value={stat.value} valueStyle={{ fontSize: '2.5rem', fontWeight: 800, color: stat.color }} />
                                    <Text type="secondary" style={{ fontWeight: 600, fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 }}>{stat.label}</Text>
                                </Space>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Mission & Vision */}
            <Row gutter={[48, 48]} style={{ marginBottom: 120 }}>
                <Col xs={24} md={12}>
                    <Card
                        bordered={false}
                        className="hover-lift"
                        style={{
                            height: '100%',
                            borderRadius: 32,
                            background: 'linear-gradient(135deg, #f0f9f9 0%, #fff 100%)',
                            boxShadow: '0 20px 40px rgba(0, 128, 128, 0.08)',
                            padding: 32
                        }}
                    >
                        <Space direction="vertical" size="large" style={{ width: '100%' }}>
                            <div style={{ width: 80, height: 80, borderRadius: 24, background: '#008080', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <RocketOutlined style={{ fontSize: 40, color: '#fff' }} />
                            </div>
                            <Title level={2} style={{ margin: 0 }}>Our Mission</Title>
                            <Paragraph style={{ fontSize: 18, lineHeight: 1.8, color: '#434343', margin: 0 }}>
                                To democratize healthcare access by providing a seamless, secure, and intuitive digital
                                platform that connects patients with top-tier medical experts regardless of geographical
                                barriers. We're committed to making quality healthcare a fundamental right, not a privilege.
                            </Paragraph>
                        </Space>
                    </Card>
                </Col>
                <Col xs={24} md={12}>
                    <Card
                        bordered={false}
                        className="hover-lift"
                        style={{
                            height: '100%',
                            borderRadius: 32,
                            background: 'linear-gradient(135deg, #fff9f0 0%, #fff 100%)',
                            boxShadow: '0 20px 40px rgba(250, 173, 20, 0.08)',
                            padding: 32
                        }}
                    >
                        <Space direction="vertical" size="large" style={{ width: '100%' }}>
                            <div style={{ width: 80, height: 80, borderRadius: 24, background: '#faad14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <EyeOutlined style={{ fontSize: 40, color: '#fff' }} />
                            </div>
                            <Title level={2} style={{ margin: 0 }}>Our Vision</Title>
                            <Paragraph style={{ fontSize: 18, lineHeight: 1.8, color: '#434343', margin: 0 }}>
                                To be the global leader in telehealth innovation, creating a world where quality medical consultation
                                is just a click away for everyone. We envision a future where healthcare transcends borders,
                                fostering a healthier and more connected global society.
                            </Paragraph>
                        </Space>
                    </Card>
                </Col>
            </Row>

            {/* Core Values */}
            <div style={{ textAlign: 'center', marginBottom: 60 }}>
                <Title level={2} style={{ fontSize: '2.8rem', fontWeight: 800 }} className="text-gradient">
                    Core Values That Drive Us
                </Title>
                <Text type="secondary" style={{ fontSize: 18 }}>The principles we live by every day at MediConnect</Text>
            </div>

            <Row gutter={[32, 32]} style={{ marginBottom: 120 }}>
                {[
                    {
                        title: 'Verified Experts',
                        desc: 'Every doctor on our platform goes through a rigorous 5-step verification process to ensure clinical excellence and patient safety.',
                        icon: <TeamOutlined />,
                        color: '#008080',
                        bg: '#f0f9f9'
                    },
                    {
                        title: 'Empathy First',
                        desc: 'We believe technology should humanize healthcare, not distance it. Empathy and compassion guide every decision we make.',
                        icon: <HeartOutlined />,
                        color: '#ff4d4f',
                        bg: '#fff1f0'
                    },
                    {
                        title: 'Global Reach',
                        desc: 'Breaking geographical barriers to provide consultations in 20+ languages across 50 countries worldwide.',
                        icon: <GlobalOutlined />,
                        color: '#1890ff',
                        bg: '#e6f7ff'
                    }
                ].map((item, index) => (
                    <Col xs={24} md={8} key={index}>
                        <Card bordered={false} className="hover-lift" style={{ borderRadius: 28, padding: 32, textAlign: 'center', boxShadow: '0 12px 40px rgba(0,0,0,0.04)', height: '100%' }}>
                            <div style={{
                                width: 96,
                                height: 96,
                                borderRadius: '50%',
                                background: item.bg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 24px auto'
                            }}>
                                {React.cloneElement(item.icon, { style: { fontSize: 48, color: item.color } })}
                            </div>
                            <Title level={4} style={{ fontSize: '1.5rem', marginBottom: 16 }}>{item.title}</Title>
                            <Text type="secondary" style={{ fontSize: 16, lineHeight: 1.7 }}>{item.desc}</Text>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Why Choose Us Section */}
            <div className="full-width-breakout curved-top-left" style={{
                padding: '100px 48px',
                background: 'linear-gradient(135deg, #f0f9f9 0%, #e6f7ff 100%)',
                marginBottom: 100
            }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 60 }}>
                        <Title level={2} style={{ fontSize: '2.8rem', fontWeight: 800 }}>
                            Why Choose <span className="text-gradient">MediConnect</span>
                        </Title>
                        <Text style={{ fontSize: 18, color: '#666' }}>
                            Experience healthcare the way it should be
                        </Text>
                    </div>

                    <Row gutter={[40, 40]}>
                        {[
                            { title: '24/7 Availability', desc: 'Access medical experts anytime, anywhere', icon: <ClockCircleOutlined /> },
                            { title: 'Secure & Private', desc: 'End-to-end encrypted consultations', icon: <SafetyCertificateOutlined /> },
                            { title: 'Instant Booking', desc: 'Book appointments in under 60 seconds', icon: <CheckCircleOutlined /> },
                            { title: 'Affordable Care', desc: 'Quality healthcare at transparent prices', icon: <TrophyOutlined /> },
                        ].map((feature, i) => (
                            <Col xs={24} sm={12} key={i}>
                                <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                                    <div style={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: 16,
                                        background: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
                                        flexShrink: 0
                                    }}>
                                        {React.cloneElement(feature.icon, { style: { fontSize: 28, color: '#008080' } })}
                                    </div>
                                    <div>
                                        <Title level={4} style={{ margin: '0 0 8px 0', fontSize: '1.3rem' }}>{feature.title}</Title>
                                        <Text type="secondary" style={{ fontSize: 16 }}>{feature.desc}</Text>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>
            </div>

            {/* CTA Section */}
            <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
                <Title level={2} style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 24 }}>
                    Ready to Experience Better Healthcare?
                </Title>
                <Paragraph style={{ fontSize: 18, color: '#666', marginBottom: 40 }}>
                    Join thousands of satisfied patients who have already discovered the convenience of MediConnect
                </Paragraph>
                <Space size="large">
                    <Button type="primary" size="large" style={{ height: 60, padding: '0 48px', fontSize: 18, borderRadius: 16, fontWeight: 700 }}>
                        Get Started Today
                    </Button>
                    <Button size="large" style={{ height: 60, padding: '0 48px', fontSize: 18, borderRadius: 16, fontWeight: 700 }}>
                        Learn More
                    </Button>
                </Space>
            </div>
        </div>
    );
};

export default AboutPage;
