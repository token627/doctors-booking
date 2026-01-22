'use client';

import React, { useState, useEffect } from 'react';
import { Layout, Menu, Typography, Button, Dropdown, Avatar, Space, type MenuProps } from 'antd';
import { HomeOutlined, UserOutlined, CalendarOutlined, LogoutOutlined, HistoryOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import AuthModal from './AuthModal';

const { Header } = Layout;
const { Title } = Typography;

const Navbar: React.FC = () => {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        {
            key: '/',
            icon: <HomeOutlined />,
            label: <Link href="/">Find Doctors</Link>,
        },
        {
            key: '/about',
            label: <Link href="/about">About Us</Link>,
        },
        {
            key: '/contact',
            label: <Link href="/contact">Contact</Link>,
        },
        {
            key: '/appointments',
            icon: <CalendarOutlined />,
            label: <Link href="/appointments">My Appointments</Link>,
        },
    ];

    const userMenu: MenuProps = {
        items: [
            {
                key: 'profile',
                label: 'Profile',
                icon: <UserOutlined />,
            },
            {
                key: 'history',
                label: 'Medical History',
                icon: <HistoryOutlined />,
            },
            {
                type: 'divider',
            },
            {
                key: 'logout',
                label: 'Logout',
                icon: <LogoutOutlined />,
                onClick: logout,
            },
        ],
    };

    return (
        <Header
            className={`glass-effect ${scrolled ? 'navbar-scrolled' : ''}`}
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                padding: '0 40px',
                height: 72,
                transition: 'all 0.3s ease',
                boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.05)' : 'none',
                background: scrolled ? 'rgba(255, 255, 255, 0.8)' : 'transparent'
            }}
        >
            <div className="logo" style={{ marginRight: '60px', display: 'flex', alignItems: 'center' }}>
                <Link href="/" style={{ textDecoration: 'none' }}>
                    <Title level={3} style={{ margin: 0, color: '#008080', fontWeight: 800, letterSpacing: '-0.5px' }}>
                        MediConnect
                    </Title>
                </Link>
            </div>
            <Menu
                theme="light"
                mode="horizontal"
                defaultSelectedKeys={[pathname]}
                selectedKeys={[pathname]}
                items={menuItems}
                style={{
                    flex: 1,
                    borderBottom: 'none',
                    background: 'transparent',
                    lineHeight: '72px'
                }}
            />
            <div style={{ marginLeft: '20px' }}>
                {user ? (
                    <Dropdown menu={userMenu} placement="bottomRight" arrow>
                        <Space style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: '8px' }} className="hover-lift">
                            <Avatar size="large" icon={<UserOutlined />} style={{ backgroundColor: '#008080' }} />
                            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                                <span style={{ fontWeight: 600, fontSize: '14px' }}>{user.name}</span>
                                <span style={{ fontSize: '10px', color: '#8c8c8c' }}>Patient Portal</span>
                            </div>
                        </Space>
                    </Dropdown>
                ) : (
                    <Button
                        type="primary"
                        size="large"
                        shape="round"
                        icon={<UserOutlined />}
                        onClick={() => setAuthModalOpen(true)}
                        className="hover-lift"
                        style={{ padding: '0 24px' }}
                    >
                        Sign In
                    </Button>
                )}
            </div>
            <AuthModal
                open={authModalOpen}
                onCancel={() => setAuthModalOpen(false)}
            />
        </Header>
    );
};

export default Navbar;
