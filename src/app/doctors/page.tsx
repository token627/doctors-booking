'use client';

import React, { useState, useMemo } from 'react';
import { Typography, Row, Col, Empty, Input, Select, Space, Tag } from 'antd';
import { SearchOutlined, MedicineBoxOutlined, FilterOutlined } from '@ant-design/icons';
import DoctorCard from '@/components/DoctorCard';
import { mockDoctors, Doctor } from '@/lib/data';

const { Title, Text } = Typography;
const { Option } = Select;

export default function ExploreDoctorsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState<string>('all');

    // Get unique departments
    const departments = useMemo<string[]>(() => {
        const uniqueDepts = Array.from(new Set(mockDoctors.map((d: Doctor) => d.specialty)));
        return (uniqueDepts as string[]).sort();
    }, []);

    // Filter doctors based on search and department
    const filteredDoctors = useMemo(() => {
        return mockDoctors.filter((doctor: Doctor) => {
            const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesDepartment = selectedDepartment === 'all' || doctor.specialty === selectedDepartment;
            return matchesSearch && matchesDepartment;
        });
    }, [searchTerm, selectedDepartment]);

    return (
        <div style={{ minHeight: '100vh', paddingBottom: 80 }}>
            {/* Full-Width Hero Banner */}
            <div className="full-width-breakout curved-bottom-right" style={{
                textAlign: 'center',
                padding: '100px 48px 140px 48px',
                background: 'linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 50%, #e6fdfd 100%)',
                marginTop: '-24px',
                marginBottom: 60,
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <Tag color="cyan" style={{ borderRadius: 20, padding: '4px 16px', marginBottom: 24, fontWeight: 600 }}>
                        {mockDoctors.length}+ VERIFIED SPECIALISTS
                    </Tag>
                    <Title level={1} style={{ fontSize: '4rem', fontWeight: 800, marginBottom: 24, letterSpacing: '-2px', lineHeight: 1.1 }}>
                        Find Your Perfect <br /><span className="text-gradient">Healthcare Expert</span>
                    </Title>
                    <Text style={{ fontSize: '1.3rem', color: '#666', display: 'block', marginBottom: 48 }}>
                        Search through our network of board-certified specialists and book instant consultations
                    </Text>

                    {/* Search & Filter Section */}
                    <div style={{
                        background: '#fff',
                        borderRadius: 24,
                        padding: '32px',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
                        maxWidth: 900,
                        margin: '0 auto'
                    }}>
                        <Space direction="vertical" size={20} style={{ width: '100%' }}>
                            <Input
                                size="large"
                                placeholder="Search by doctor name or specialty..."
                                prefix={<SearchOutlined style={{ color: '#8c8c8c', fontSize: 18 }} />}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    borderRadius: 16,
                                    height: 56,
                                    fontSize: 16,
                                    border: '2px solid #f0f0f0'
                                }}
                            />

                            <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <FilterOutlined style={{ color: '#8c8c8c' }} />
                                    <Text type="secondary" style={{ fontWeight: 600 }}>Filter by Department:</Text>
                                </div>
                                <Select
                                    size="large"
                                    value={selectedDepartment}
                                    onChange={setSelectedDepartment}
                                    style={{ minWidth: 200, borderRadius: 12 }}
                                    suffixIcon={<MedicineBoxOutlined />}
                                >
                                    <Option value="all">All Departments</Option>
                                    {departments.map(dept => (
                                        <Option key={dept} value={dept}>{dept}</Option>
                                    ))}
                                </Select>

                                {(searchTerm || selectedDepartment !== 'all') && (
                                    <Tag
                                        color="blue"
                                        style={{ padding: '4px 12px', borderRadius: 8, fontSize: 14 }}
                                    >
                                        {filteredDoctors.length} {filteredDoctors.length === 1 ? 'Result' : 'Results'}
                                    </Tag>
                                )}
                            </div>
                        </Space>
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div className="animate-float" style={{ position: 'absolute', top: 80, left: '5%', opacity: 0.06 }}>
                    <MedicineBoxOutlined style={{ fontSize: 180 }} />
                </div>
                <div className="animate-float" style={{ position: 'absolute', top: 120, right: '8%', opacity: 0.06, animationDelay: '1.5s' }}>
                    <SearchOutlined style={{ fontSize: 160 }} />
                </div>
            </div>

            {/* Doctors Grid */}
            <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <Title level={2} style={{ margin: 0, fontSize: '2rem' }}>
                            {selectedDepartment === 'all' ? 'All Specialists' : selectedDepartment}
                        </Title>
                        <Text type="secondary" style={{ fontSize: 15 }}>
                            {filteredDoctors.length} {filteredDoctors.length === 1 ? 'doctor' : 'doctors'} available
                        </Text>
                    </div>

                    {selectedDepartment !== 'all' && (
                        <Tag
                            closable
                            onClose={() => setSelectedDepartment('all')}
                            color="cyan"
                            style={{ padding: '6px 12px', borderRadius: 10, fontSize: 14 }}
                        >
                            {selectedDepartment}
                        </Tag>
                    )}
                </div>

                {filteredDoctors.length > 0 ? (
                    <Row gutter={[32, 32]}>
                        {filteredDoctors.map((doctor: Doctor) => (
                            <Col xs={24} sm={12} md={8} lg={6} key={doctor.id}>
                                <DoctorCard doctor={doctor} />
                            </Col>
                        ))}
                    </Row>
                ) : (
                    <Empty
                        description={
                            <Space direction="vertical" size={8}>
                                <Text style={{ fontSize: 16, color: '#595959' }}>
                                    No doctors found matching your criteria
                                </Text>
                                <Text type="secondary">
                                    Try adjusting your search or filters
                                </Text>
                            </Space>
                        }
                        style={{ padding: '80px 0' }}
                    />
                )}
            </div>
        </div>
    );
}
