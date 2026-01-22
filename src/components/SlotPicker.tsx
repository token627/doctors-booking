import React, { useState } from 'react';
import { Card, DatePicker, Radio, Button, Typography, message, Space, List, Avatar, Tag } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import { useAuth, Patient } from '@/context/AuthContext';
import PatientForm, { PatientData } from './PatientForm';
import { UserOutlined, PlusOutlined, ArrowLeftOutlined } from '@ant-design/icons';

const { Text } = Typography;

interface SlotPickerProps {
    doctorId: string;
    price: number;
    availability: string[];
}

const SlotPicker: React.FC<SlotPickerProps> = ({ doctorId, price, availability = [] }) => {
    const router = useRouter();
    const { user, register, addPatient } = useAuth();
    const [step, setStep] = useState(0); // 0: Slot, 1: Patient
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
    const [showPatientForm, setShowPatientForm] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleNextStep = () => {
        if (!selectedDate || !selectedTime) {
            message.error('Please select both date and time');
            return;
        }
        setStep(1);
        if (user) {
            // Default to 'Self' if available
            const self = user.patients.find((p: Patient) => p.isSelf);
            if (self) setSelectedPatientId(self.id);
        } else {
            setShowPatientForm(true);
        }
    };

    const handlePatientSubmit = async (data: PatientData) => {
        setLoading(true);
        try {
            if (!user) {
                // Background register as requested
                // "if in that phone or email user exist book successfully or if not then in background register and book"
                // For mock, we just register
                await register(data.name, data.email || 'guest@example.com', data.phone || '0000000000');
                // The register function in AuthContext already sets the user and a 'self' patient
                // We'll proceed to payment after registration
            } else {
                // Add as family member
                await addPatient({
                    ...data,
                    isSelf: false
                });
                setShowPatientForm(false);
                // After adding, we'll need to find the new patient id
                // But simplified for now: just proceed with the newly added one (the last one)
                // In a real app we'd get the ID from the response
            }

            // Redirect to payment
            const dateStr = selectedDate?.format('YYYY-MM-DD');
            router.push(`/booking/payment?doctorId=${doctorId}&date=${dateStr}&time=${selectedTime}&price=${price}`);
        } catch {
            message.error('Failed to process patient details');
        } finally {
            setLoading(false);
        }
    };

    const handleFinalBooking = () => {
        if (!selectedPatientId && !showPatientForm) {
            message.error('Please select a patient');
            return;
        }
        const dateStr = selectedDate?.format('YYYY-MM-DD');
        router.push(`/booking/payment?doctorId=${doctorId}&date=${dateStr}&time=${selectedTime}&price=${price}&patientId=${selectedPatientId}`);
    };

    if (step === 0) {
        return (
            <Card title="Book Appointment" style={{ width: '100%' }}>
                <div style={{ marginBottom: 24 }}>
                    <Text strong style={{ display: 'block', marginBottom: 8 }}>Select Date</Text>
                    <DatePicker
                        value={selectedDate}
                        onChange={setSelectedDate}
                        style={{ width: '100%' }}
                        disabledDate={(current) => current && current < dayjs().startOf('day')}
                    />
                </div>

                <div style={{ marginBottom: 24 }}>
                    <Text strong style={{ display: 'block', marginBottom: 8 }}>Select Time</Text>
                    {availability.length > 0 ? (
                        <Radio.Group value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} buttonStyle="solid">
                            {availability.map((time) => (
                                <Radio.Button key={time} value={time} style={{ margin: '0 8px 8px 0' }}>
                                    {time}
                                </Radio.Button>
                            ))}
                        </Radio.Group>
                    ) : (
                        <Text type="secondary">No slots available for this date.</Text>
                    )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
                    <Text strong>Total: ${price}</Text>
                    <Button type="primary" size="large" onClick={handleNextStep} disabled={!selectedDate || !selectedTime}>
                        Continue
                    </Button>
                </div>
            </Card>
        );
    }

    return (
        <Card
            title={
                <Space>
                    <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => setStep(0)} />
                    <span>Who is this for?</span>
                </Space>
            }
            style={{ width: '100%' }}
        >
            {user && !showPatientForm ? (
                <>
                    <List
                        dataSource={user.patients}
                        renderItem={(patient: Patient) => (
                            <List.Item
                                style={{
                                    cursor: 'pointer',
                                    border: selectedPatientId === patient.id ? '2px solid #008080' : '1px solid #f0f0f0',
                                    borderRadius: 8,
                                    padding: '12px 16px',
                                    marginBottom: 12,
                                    background: selectedPatientId === patient.id ? '#f0f9f9' : '#fff'
                                }}
                                onClick={() => setSelectedPatientId(patient.id)}
                            >
                                <List.Item.Meta
                                    avatar={<Avatar icon={<UserOutlined />} />}
                                    title={patient.name}
                                    description={patient.isSelf ? 'Self' : `Family (${patient.gender}, age: ${dayjs().diff(dayjs(patient.dob), 'year')})`}
                                />
                                {selectedPatientId === patient.id && <Tag color="teal">Selected</Tag>}
                            </List.Item>
                        )}
                    />
                    <Button
                        type="dashed"
                        block
                        icon={<PlusOutlined />}
                        onClick={() => setShowPatientForm(true)}
                        style={{ marginBottom: 24 }}
                    >
                        Add Family Member
                    </Button>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text strong>Total: ${price}</Text>
                        <Button type="primary" size="large" onClick={handleFinalBooking} disabled={!selectedPatientId}>
                            Proceed to Payment
                        </Button>
                    </div>
                </>
            ) : (
                <PatientForm
                    onSubmit={handlePatientSubmit}
                    loading={loading}
                    initialData={!user ? { email: '', phone: '' } : {}}
                />
            )}

            {user && showPatientForm && (
                <Button type="link" onClick={() => setShowPatientForm(false)} style={{ padding: 0, marginTop: 16 }}>
                    Back to patient list
                </Button>
            )}
        </Card>
    );
};

export default SlotPicker;
