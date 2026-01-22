'use client';

import React from 'react';
import { Result, Button, Typography, Steps } from 'antd';
import { CalendarOutlined, FilePdfOutlined, HomeOutlined } from '@ant-design/icons';
import Link from 'next/link';

const { Paragraph } = Typography;

export default function SuccessPage() {
    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 0' }}>
            <Steps
                current={2}
                items={[
                    { title: 'Select Doctor' },
                    { title: 'Payment' },
                    { title: 'Confirmation', status: 'finish' },
                ]}
                style={{ marginBottom: 40 }}
            />

            <Result
                status="success"
                title="Appointment Confirmed Successfully!"
                subTitle="We have sent the appointment details to your email address. Please arrive 10 mins before your scheduled time."
                extra={[
                    <Link key="home" href="/">
                        <Button type="primary" icon={<HomeOutlined />}>
                            Back to Home
                        </Button>
                    </Link>,
                    <Button key="download" icon={<FilePdfOutlined />}>Download Receipt</Button>,
                    <Button key="calendar" icon={<CalendarOutlined />}>Add to Calendar</Button>,
                ]}
            />

            <div style={{ marginTop: 40, textAlign: 'center', background: '#fafafa', padding: 20, borderRadius: 8 }}>
                <Paragraph type="secondary">
                    Need help? Contact support at support@mediconnect.com or call +1 234 567 890
                </Paragraph>
            </div>
        </div>
    );
}
