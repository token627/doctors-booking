'use client';

import React from 'react';
import { ConfigProvider, Layout, Row, Col, Typography, Space, Divider } from 'antd';
import Navbar from './Navbar';
import Link from 'next/link';

const { Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

import { AuthProvider } from '@/context/AuthContext';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <ConfigProvider
            theme={{
                token: {
                    colorPrimary: '#008080',
                    borderRadius: 12,
                    fontFamily: "'Inter', sans-serif",
                    colorBgContainer: '#ffffff',
                    colorBgLayout: 'transparent',
                },
                components: {
                    Button: {
                        borderRadius: 8,
                        controlHeight: 40,
                        fontWeight: 600,
                        boxShadow: '0 4px 12px rgba(0, 128, 128, 0.15)',
                    },
                    Card: {
                        borderRadiusLG: 20,
                        boxShadowCard: '0 8px 30px rgba(0, 0, 0, 0.04)',
                    },
                    Menu: {
                        itemBg: 'transparent',
                        itemHoverBg: 'rgba(0, 128, 128, 0.05)',
                    }
                },
            }}
        >
            <AuthProvider>
                <Layout style={{ minHeight: '100vh', background: 'transparent' }}>
                    <Navbar />
                    <Content style={{ padding: '0 48px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
                        {children}
                    </Content>
                    <Footer style={{
                        textAlign: 'center',
                        background: '#001529',
                        color: 'rgba(255, 255, 255, 0.65)',
                        padding: '80px 20px 40px 20px',
                        marginTop: 80,
                        borderRadius: '40px 40px 0 0'
                    }}>
                        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                            <Row gutter={[48, 48]} justify="center">
                                <Col xs={24} md={8} style={{ textAlign: 'left' }}>
                                    <Title level={3} style={{ color: '#fff', marginBottom: 24, fontWeight: 800 }}>MediConnect</Title>
                                    <Paragraph style={{ color: 'rgba(255, 255, 255, 0.45)', fontSize: 15, lineHeight: 1.8 }}>
                                        Revolutionizing healthcare through accessible, reliable, and compassionate digital consultations. Join thousands of satisfied patients today.
                                    </Paragraph>
                                </Col>
                                <Col xs={12} md={6} style={{ textAlign: 'left' }}>
                                    <Title level={5} style={{ color: '#fff', marginBottom: 24 }}>Company</Title>
                                    <Space direction="vertical" size="middle">
                                        <Link href="/about" style={{ color: 'inherit' }}>About Us</Link>
                                        <Link href="/contact" style={{ color: 'inherit' }}>Contact Us</Link>
                                        <Link href="/" style={{ color: 'inherit' }}>Find Doctors</Link>
                                    </Space>
                                </Col>
                                <Col xs={12} md={6} style={{ textAlign: 'left' }}>
                                    <Title level={5} style={{ color: '#fff', marginBottom: 24 }}>Support</Title>
                                    <Space direction="vertical" size="middle">
                                        <Link href="/privacy" style={{ color: 'inherit' }}>Privacy Policy</Link>
                                        <Link href="/terms" style={{ color: 'inherit' }}>Terms of Service</Link>
                                        <Link href="#" style={{ color: 'inherit' }}>Help Center</Link>
                                    </Space>
                                </Col>
                                <Col xs={24} md={4} style={{ textAlign: 'left' }}>
                                    <Title level={5} style={{ color: '#fff', marginBottom: 24 }}>Connect</Title>
                                    <Space size="large" style={{ fontSize: 20 }}>
                                        {/* Icons would go here */}
                                    </Space>
                                </Col>
                            </Row>
                            <Divider style={{ borderColor: 'rgba(255, 255, 255, 0.1)', margin: '48px 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                                <Text style={{ color: 'rgba(255, 255, 255, 0.35)' }}>
                                    ©{new Date().getFullYear()} MediConnect. All rights reserved.
                                </Text>
                                <Text style={{ color: 'rgba(255, 255, 255, 0.35)' }}>
                                    Made with ❤️ for a healthier world.
                                </Text>
                            </div>
                        </div>
                    </Footer>
                </Layout>
            </AuthProvider>
        </ConfigProvider>
    );
};

export default MainLayout;
