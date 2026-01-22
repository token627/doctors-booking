'use client';

import React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

const TermsPage = () => {
    return (
        <div style={{ padding: '40px 0', maxWidth: 800, margin: '0 auto' }}>
            <Title>Terms of Service</Title>
            <Paragraph type="secondary">Last updated: January 21, 2026</Paragraph>

            <Title level={3}>1. Acceptance of Terms</Title>
            <Paragraph>
                By accessing or using MediConnect, you agree to be bound by these Terms of Service.
                If you do not agree, please do not use our platform.
            </Paragraph>

            <Title level={3}>2. Medical Advice Disclaimer</Title>
            <Paragraph>
                The content on this platform is for informational purposes only and is not a substitute for professional
                medical advice, diagnosis, or treatment. Always seek the advice of your physician with any questions
                regarding a medical condition.
            </Paragraph>

            <Title level={3}>3. User Responsibilities</Title>
            <Paragraph>
                You are responsible for maintaining the confidentiality of your account credentials and for all
                activities that occur under your account.
            </Paragraph>

            <Title level={3}>4. Limitation of Liability</Title>
            <Paragraph>
                MediConnect is not liable for any direct, indirect, incidental, or consequential damages arising
                from your use of the platform or consultations with doctors.
            </Paragraph>
        </div>
    );
};

export default TermsPage;
