'use client';

import React, { useState, useRef } from 'react';
import { Input, Row, Col, Typography, Empty, Button, Space, Card, Tag, Rate, Carousel } from 'antd';
import { SearchOutlined, SafetyCertificateOutlined, UserOutlined, HeartOutlined, CalendarOutlined, VideoCameraOutlined, ThunderboltOutlined, TeamOutlined, GiftOutlined, MobileOutlined } from '@ant-design/icons';
import DoctorCard from '@/components/DoctorCard';
import { mockDoctors, Doctor } from '@/lib/data';
import Link from 'next/link';

const { Title, Paragraph, Text } = Typography;

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const doctorListRef = useRef<HTMLDivElement>(null);

  const filteredDoctors = mockDoctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scrollToDoctors = () => {
    doctorListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    // Removed auto-scroll on change - only scroll on button click
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 80 }}>
      {/* Hero Section - Full Width with Curve */}
      <div className="hero-gradient full-width-breakout curved-bottom-right" style={{
        textAlign: 'center',
        padding: '120px 48px 160px 48px',
        marginTop: '-24px', // Offset layout padding
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0, 128, 128, 0.05)'
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Tag color="cyan" style={{ marginBottom: 16, borderRadius: 20, padding: '4px 16px', fontWeight: 600 }}>
            Trusted by 10,000+ Patients
          </Tag>
          <Title level={1} style={{ fontSize: '4.5rem', fontWeight: 800, marginBottom: 24, letterSpacing: '-2px', lineHeight: 1.1 }}>
            Modern Healthcare <br /> <span className="text-gradient">Redefined</span>
          </Title>
          <Paragraph style={{ fontSize: '1.4rem', color: '#666', marginBottom: 48, maxWidth: 700, margin: '0 auto 48px auto', lineHeight: 1.6 }}>
            Connect with certified world-class specialists in seconds.
            Experience the future of medical consultation today.
          </Paragraph>

          <div style={{
            background: '#fff',
            padding: '12px',
            borderRadius: '24px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.08)',
            maxWidth: 750,
            margin: '0 auto',
            display: 'flex',
            gap: 12
          }}>
            <Input
              size="large"
              placeholder="What kind of specialist are you looking for?"
              prefix={<SearchOutlined style={{ color: '#008080', fontSize: 24 }} />}
              style={{ border: 'none', boxShadow: 'none', background: 'transparent', fontSize: 18 }}
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <Button
              type="primary"
              size="large"
              shape="round"
              style={{ height: 64, padding: '0 48px', fontWeight: 700, fontSize: 18 }}
              onClick={scrollToDoctors}
            >
              Explore
            </Button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="animate-float" style={{ position: 'absolute', top: 100, left: '10%', opacity: 0.1 }}>
          <SafetyCertificateOutlined style={{ fontSize: 180 }} />
        </div>
        <div className="animate-float" style={{ position: 'absolute', top: 150, right: '10%', opacity: 0.1, animationDelay: '1.5s' }}>
          <TeamOutlined style={{ fontSize: 160 }} />
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ maxWidth: 1100, margin: '-100px auto 100px auto', position: 'relative', zIndex: 2 }}>
        <Row gutter={[32, 32]}>
          {[
            { label: 'Active Specialists', value: '500+', icon: <UserOutlined />, color: '#008080' },
            { label: 'Successful Consults', value: '25K+', icon: <ThunderboltOutlined />, color: '#1890ff' },
            { label: 'Patient Rating', value: '4.9/5', icon: <HeartOutlined />, color: '#ff4d4f' },
          ].map((stat, i) => (
            <Col xs={24} md={8} key={i}>
              <Card bordered={false} className="hover-lift" style={{ borderRadius: 32, boxShadow: '0 20px 40px rgba(0,0,0,0.06)', textAlign: 'center', padding: 16 }}>
                <Space direction="vertical" size={8}>
                  <div style={{ fontSize: 32, color: stat.color, marginBottom: 8 }}>{stat.icon}</div>
                  <Title level={2} style={{ margin: 0, fontSize: '2.5rem' }}>{stat.value}</Title>
                  <Text type="secondary" style={{ fontWeight: 600, fontSize: 16, textTransform: 'uppercase', letterSpacing: 1 }}>{stat.label}</Text>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Premium Promotional Banner - Full Width Curved */}
      <div className="full-width-breakout moving-mesh curved-top-left" style={{
        padding: '100px 48px',
        marginBottom: 100,
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Row align="middle" gutter={[48, 48]} style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Col xs={24} md={14}>
            <Tag color="#10239e" style={{ borderRadius: 20, padding: '4px 16px', marginBottom: 24, fontWeight: 600 }}>
              LIMITED TIME OFFER
            </Tag>
            <Title level={2} style={{ fontSize: '3rem', fontWeight: 800, marginBottom: 24 }}>
              Your First Consultation is <br /> <span className="text-gradient">On Us!</span>
            </Title>
            <Paragraph style={{ fontSize: 18, color: '#595959', marginBottom: 40, lineHeight: 1.8 }}>
              Experience top-tier medical care without any initial cost. Use coupon code
              <br /> <Tag color="gold" style={{ fontSize: 24, padding: '8px 24px', borderRadius: 12, marginTop: 12, fontWeight: 800 }}>FREEMEDI</Tag>
            </Paragraph>
            <Space size="large">
              <Button type="primary" size="large" shape="round" style={{ height: 60, padding: '0 40px', fontWeight: 700 }}>
                Claim Voucher
              </Button>
              <Button size="large" shape="round" ghost style={{ height: 60, padding: '0 40px', fontWeight: 700, color: '#008080', borderColor: '#008080' }}>
                How it Works
              </Button>
            </Space>
          </Col>
          <Col xs={24} md={10} style={{ textAlign: 'center' }}>
            <div className="animate-float" style={{ fontSize: 240, color: '#008080', opacity: 0.15 }}>
              <GiftOutlined />
            </div>
          </Col>
        </Row>
      </div>

      {/* How it Works Section */}
      <div style={{ textAlign: 'center', marginBottom: 80 }}>
        <Title level={2} style={{ fontSize: '2.5rem', fontWeight: 800 }} className="text-gradient">
          Simple Process for Better Living
        </Title>
        <Paragraph style={{ fontSize: 18, color: '#8c8c8c', maxWidth: 600, margin: '0 auto' }}>
          We&apos;ve eliminated the complexity of traditional medical appointments.
        </Paragraph>
      </div>

      <Row gutter={[48, 48]} style={{ marginBottom: 120 }}>
        {[
          {
            title: 'Search Doctors',
            desc: 'Browse our extensive directory of world-class medical experts and specialists.',
            icon: <SearchOutlined />,
            color: '#008080'
          },
          {
            title: 'Pick a Slot',
            desc: 'Find a date and time that fits perfectly into your busy lifestyle.',
            icon: <CalendarOutlined />,
            color: '#1890ff'
          },
          {
            title: 'Virtual Meet',
            desc: 'Connect via high-definition secure video for your consultation.',
            icon: <VideoCameraOutlined />,
            color: '#722ed1'
          }
        ].map((step, i) => (
          <Col xs={24} md={8} key={i}>
            <div className="hover-lift" style={{
              textAlign: 'center',
              padding: 48,
              borderRadius: 40,
              background: '#fff',
              boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
              height: '100%',
              border: '1px solid #f0f0f0'
            }}>
              <div className="animate-pulse-soft" style={{
                width: 90,
                height: 90,
                borderRadius: 28,
                background: `${step.color}15`,
                color: step.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 32px auto',
                fontSize: 36
              }}>
                {step.icon}
              </div>
              <Title level={4} style={{ marginBottom: 16, fontSize: '1.5rem' }}>{step.title}</Title>
              <Text type="secondary" style={{ fontSize: 16, lineHeight: 1.6 }}>{step.desc}</Text>
            </div>
          </Col>
        ))}
      </Row>

      {/* Doctor List Section - Targeted by Ref */}
      <div ref={doctorListRef} style={{ marginBottom: 120, paddingTop: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
          <div>
            <Title level={2} style={{ margin: 0, fontSize: '2.2rem' }}>Top Rated Specialists</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>The highest quality care provided by verified clinical experts</Text>
          </div>
          <Link href="/doctors">
            <Button type="link" style={{ fontWeight: 700, fontSize: 16 }}>Explore All Doctors →</Button>
          </Link>
        </div>

        {filteredDoctors.length > 0 ? (
          <Row gutter={[32, 32]}>
            {filteredDoctors.slice(0, 4).map((doctor: Doctor) => (
              <Col xs={24} sm={12} md={8} lg={6} key={doctor.id}>
                <DoctorCard doctor={doctor} />
              </Col>
            ))}
          </Row>
        ) : (
          <Empty description="No doctors found matching your criteria" />
        )}
      </div>

      {/* Specialties Section */}
      <div style={{ marginBottom: 120 }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <Title level={2} style={{ fontSize: '2.5rem', fontWeight: 800 }} className="text-gradient">
            Browse by Specialty
          </Title>
          <Text style={{ fontSize: 18, color: '#8c8c8c' }}>
            Find the right specialist for your health needs
          </Text>
        </div>

        <Row gutter={[24, 24]}>
          {[
            { name: 'Cardiology', icon: '❤️', count: '45+', color: '#ff4d4f' },
            { name: 'Dermatology', icon: '✨', count: '38+', color: '#faad14' },
            { name: 'Pediatrics', icon: '👶', count: '52+', color: '#52c41a' },
            { name: 'Neurology', icon: '🧠', count: '31+', color: '#722ed1' },
            { name: 'Orthopedics', icon: '🦴', count: '42+', color: '#1890ff' },
            { name: 'General Practice', icon: '🩺', count: '68+', color: '#008080' },
          ].map((specialty, i) => (
            <Col xs={12} sm={8} md={6} lg={4} key={i}>
              <Card
                hoverable
                className="hover-lift"
                style={{
                  borderRadius: 20,
                  textAlign: 'center',
                  padding: '24px 16px',
                  border: '1px solid #f0f0f0',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.03)',
                  minHeight: 160
                }}
              >
                <div style={{ fontSize: 48, marginBottom: 12 }}>{specialty.icon}</div>
                <Title level={5} style={{ margin: '0 0 4px 0', fontSize: '1rem', wordWrap: 'break-word', overflowWrap: 'break-word', hyphens: 'auto' }}>{specialty.name}</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>{specialty.count} Doctors</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Testimonials Section */}
      <div className="full-width-breakout" style={{
        padding: '100px 48px',
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        marginBottom: 100
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <Title level={2} style={{ fontSize: '2.5rem', fontWeight: 800 }}>
              What Our Patients Say
            </Title>
            <Text style={{ fontSize: 18, color: '#666' }}>
              Real stories from people who found care through MediConnect
            </Text>
          </div>

          <Row gutter={[32, 32]}>
            {[
              {
                name: 'Sarah Johnson',
                role: 'Patient',
                text: 'MediConnect made it so easy to get a consultation with a cardiologist. The doctor was professional and thorough. Highly recommend!',
                rating: 5
              },
              {
                name: 'Michael Chen',
                role: 'Patient',
                text: 'As someone who travels frequently, having access to quality healthcare anywhere is invaluable. The platform is intuitive and secure.',
                rating: 5
              },
              {
                name: 'Emily Rodriguez',
                role: 'Patient',
                text: 'The pediatrician I consulted was amazing with my daughter. Video quality was excellent and the whole process was seamless.',
                rating: 5
              },
            ].map((testimonial, i) => (
              <Col xs={24} md={8} key={i}>
                <Card
                  bordered={false}
                  style={{
                    borderRadius: 24,
                    padding: 24,
                    boxShadow: '0 12px 30px rgba(0,0,0,0.04)',
                    background: '#fff',
                    height: '100%'
                  }}
                >
                  <Space direction="vertical" size={16} style={{ width: '100%' }}>
                    <Rate disabled defaultValue={testimonial.rating} style={{ fontSize: 16, color: '#faad14' }} />
                    <Text style={{ fontSize: 16, lineHeight: 1.7, color: '#434343' }}>
                      &ldquo;{testimonial.text}&rdquo;
                    </Text>
                    <div>
                      <Text strong style={{ display: 'block', fontSize: 15 }}>{testimonial.name}</Text>
                      <Text type="secondary" style={{ fontSize: 13 }}>{testimonial.role}</Text>
                    </div>
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* App Download CTA */}
      <div style={{ marginBottom: 80 }}>
        <Card
          bordered={false}
          style={{
            borderRadius: 32,
            background: 'linear-gradient(135deg, #008080 0%, #006666 100%)',
            padding: '60px 48px',
            boxShadow: '0 20px 50px rgba(0, 128, 128, 0.2)'
          }}
        >
          <Row align="middle" gutter={[48, 48]}>
            <Col xs={24} md={14}>
              <Space direction="vertical" size={24}>
                <Tag color="white" style={{ borderRadius: 12, padding: '4px 12px', color: '#008080', fontWeight: 700 }}>
                  COMING SOON
                </Tag>
                <Title level={2} style={{ color: '#fff', margin: 0, fontSize: '2.5rem' }}>
                  Healthcare in Your Pocket
                </Title>
                <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, margin: 0, lineHeight: 1.7 }}>
                  Download our mobile app for iOS and Android to access healthcare anytime, anywhere.
                  Get instant notifications, manage appointments, and consult with doctors on the go.
                </Paragraph>
                <Space size="large">
                  <Button size="large" style={{ height: 56, padding: '0 32px', borderRadius: 14, fontWeight: 700, background: '#fff', color: '#008080' }}>
                    📱 iOS App
                  </Button>
                  <Button size="large" style={{ height: 56, padding: '0 32px', borderRadius: 14, fontWeight: 700, background: 'rgba(255,255,255,0.2)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)' }}>
                    🤖 Android App
                  </Button>
                </Space>
              </Space>
            </Col>
            <Col xs={24} md={10} style={{ textAlign: 'center' }}>
              <div className="animate-float" style={{ fontSize: 200, opacity: 0.15 }}>
                <MobileOutlined style={{ color: '#fff' }} />
              </div>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  );
}
