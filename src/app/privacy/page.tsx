'use client';

import React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

const PrivacyPage = () => {
    return (
        <div style={{ padding: '40px 0', maxWidth: 800, margin: '0 auto' }}>
            <Title>Privacy Policy</Title>
            <Paragraph type="secondary">Last updated: January 21, 2026</Paragraph>

            <Title level={3}>1. Information We Collect</Title>
            <Paragraph>
                We collect personal information that you provide to us directly when you create an account,
                book an appointment, or communicate with us. This includes your name, email, phone number,
                and medical consultation history.
            </Paragraph>

            <Title level={3}>2. How We Use Your Information</Title>
            <Paragraph>
                We use your information to facilitate medical consultations, process payments, and improve our services.
                Your medical data is strictly confidential and shared only with the healthcare professional you consult.
            </Paragraph>

            <Title level={3}>3. Data Security</Title>
            <Paragraph>
                We implement robust security measures to protect your personal and medical information. However,
                no system is 100% secure, and we cannot guarantee absolute security.
            </Paragraph>

            <Title level={3}>4. Your Rights</Title>
            <Paragraph>
                You have the right to access, correct, or delete your personal information. Contact us for any data-related requests.
            </Paragraph>
        </div>
    );
};

export default PrivacyPage;
