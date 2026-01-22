export interface Doctor {
    id: string;
    name: string;
    specialty: string;
    qualification: string;
    image: string;
    rating: number;
    experience: number; // years
    price: number;
    about: string;
    availability: string[]; // e.g., ["10:00", "11:00"]
}

export interface Prescription {
    id: string;
    date: string;
    medicines: {
        name: string;
        dosage: string;
        instructions: string;
    }[];
}

export interface Appointment {
    id: string;
    doctorId: string;
    doctorName: string;
    doctorSpecialty: string;
    doctorImage: string;
    date: string;
    time: string;
    status: 'upcoming' | 'completed' | 'cancelled';
    type: 'Video Call' | 'In-Person';
    prescription?: Prescription;
}

export const mockDoctors: Doctor[] = [
    {
        id: '1',
        name: 'Dr. Sarah Wilson',
        specialty: 'Cardiologist',
        qualification: 'MBBS, MD (Cardiology)',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        rating: 4.9,
        experience: 15,
        price: 150,
        about: 'Dr. Wilson is a renowned cardiologist with over 15 years of experience in treating complex heart conditions.',
        availability: ['09:00', '10:00', '14:00', '15:00', '16:00'],
    },
    {
        id: '2',
        name: 'Dr. James Chen',
        specialty: 'Dermatologist',
        qualification: 'MBBS, MD, DNB (Dermatology)',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
        rating: 4.8,
        experience: 10,
        price: 120,
        about: 'Specializing in both medical and cosmetic dermatology, Dr. Chen helps patients achieve healthy, beautiful skin.',
        availability: ['11:00', '13:00', '15:30'],
    },
    {
        id: '3',
        name: 'Dr. Emily Brooks',
        specialty: 'Pediatrician',
        qualification: 'MBBS, MD (Pediatrics)',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        rating: 5.0,
        experience: 8,
        price: 100,
        about: 'Dr. Brooks loves working with children and ensuring their health and well-being from infancy through adolescence.',
        availability: ['08:30', '09:30', '10:30', '11:30'],
    },
    {
        id: '4',
        name: 'Dr. Michael Chang',
        specialty: 'General Practitioner',
        qualification: 'MBBS, MS',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
        rating: 4.7,
        experience: 20,
        price: 80,
        about: 'A dedicated family doctor providing comprehensive healthcare for individuals and families.',
        availability: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    },
    {
        id: '5',
        name: 'Dr. Lisa Patel',
        specialty: 'Neurologist',
        qualification: 'MBBS, MD, DM (Neurology)',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
        rating: 4.9,
        experience: 12,
        price: 180,
        about: 'Expert in diagnosing and treating disorders of the nervous system, including the brain and spinal cord.',
        availability: ['10:00', '14:00'],
    },
];

export const mockAppointments: Appointment[] = [
    {
        id: 'apt-1',
        doctorId: '1',
        doctorName: 'Dr. Sarah Wilson',
        doctorSpecialty: 'Cardiologist',
        doctorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        date: '2026-01-25',
        time: '10:00 AM',
        status: 'upcoming',
        type: 'Video Call',
    },
    {
        id: 'apt-2',
        doctorId: '2',
        doctorName: 'Dr. James Chen',
        doctorSpecialty: 'Dermatologist',
        doctorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
        date: '2026-01-20',
        time: '02:30 PM',
        status: 'completed',
        type: 'In-Person',
        prescription: {
            id: 'pre-1',
            date: '2026-01-20',
            medicines: [
                { name: 'Adapalene Gel', dosage: 'Apply thin layer', instructions: 'Once at night before bed' },
                { name: 'Gentle Cleanser', dosage: 'Small amount', instructions: 'Twice daily, morning and night' },
            ]
        }
    },
    {
        id: 'apt-3',
        doctorId: '3',
        doctorName: 'Dr. Emily Brooks',
        doctorSpecialty: 'Pediatrician',
        doctorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        date: '2026-01-15',
        time: '11:30 AM',
        status: 'completed',
        type: 'Video Call',
        prescription: {
            id: 'pre-2',
            date: '2026-01-15',
            medicines: [
                { name: 'Multi-vitamin drops', dosage: '1ml', instructions: 'Once daily after breakfast' },
            ]
        }
    },
    {
        id: 'apt-4',
        doctorId: '4',
        doctorName: 'Dr. Michael Chang',
        doctorSpecialty: 'General Practitioner',
        doctorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
        date: '2026-01-28',
        time: '04:00 PM',
        status: 'cancelled',
        type: 'Video Call',
    }
];
