import { Employee } from './types';

export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    position: 'CEO',
    department: 'Executive',
    email: 'sarah.chen@company.com',
    phone: '+1 415-555-0101',
    avatar: 'https://i.pravatar.cc/150?img=1',
    socials: {
      linkedIn: 'https://linkedin.com/in/sarahchen',
      x: 'https://x.com/sarahchen_ceo',
      facebook: 'https://facebook.com/sarah.chen.sf'
    },
    bio: {
      short: 'Visionary leader with 15+ years in tech. Passionate about building inclusive, high-performing teams and transformative products.',
      resume: 'https://example.com/resumes/sarah-chen-cv.pdf',
      interests: 'Angel investing, mentoring women in tech, marathon running, sustainable business practices'
    },
    location: {
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      zipCode: '94105',
      coordinates: {
        lat: 37.7749,
        lng: -122.4194
      },
      timezone: 'America/Los_Angeles'
    },
    startDate: '2020-01-15'
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    position: 'CTO',
    department: 'Engineering',
    email: 'marcus.johnson@company.com',
    phone: '+1 512-555-0102',
    avatar: 'https://i.pravatar.cc/150?img=3',
    socials: {
      linkedIn: 'https://linkedin.com/in/marcusjohnson-tech',
      x: 'https://x.com/marcusj_dev',
      facebook: ''
    },
    bio: {
      short: 'Engineering leader specializing in scalable architectures and cloud-native solutions. Former AWS principal engineer.',
      resume: 'https://example.com/resumes/marcus-johnson-cv.pdf',
      interests: 'Open source contributions, AI/ML, electric vehicles, BBQ competitions'
    },
    location: {
      city: 'Austin',
      state: 'TX',
      country: 'USA',
      zipCode: '78701',
      coordinates: {
        lat: 30.2672,
        lng: -97.7431
      },
      timezone: 'America/Chicago'
    },
    startDate: '2020-02-01'
  },
  {
    id: '3',
    name: 'Emma Wilson',
    position: 'VP of Engineering',
    department: 'Engineering',
    email: 'emma.wilson@company.com',
    phone: '+44 20-7123-4567',
    avatar: 'https://i.pravatar.cc/150?img=5',
    socials: {
      linkedIn: 'https://linkedin.com/in/emmawilson-vp',
      x: 'https://x.com/emma_tech_lead',
      facebook: 'https://facebook.com/emma.wilson.london'
    },
    bio: {
      short: 'Building engineering teams that deliver. Cambridge CS grad, ex-Google, passionate about developer experience and team culture.',
      resume: 'https://example.com/resumes/emma-wilson-cv.pdf',
      interests: 'Rock climbing, technical writing, diversity in tech initiatives, British comedy'
    },
    location: {
      city: 'London',
      state: '',
      country: 'UK',
      zipCode: 'EC2A 4BX',
      coordinates: {
        lat: 51.5074,
        lng: -0.1278
      },
      timezone: 'Europe/London'
    },
    startDate: '2020-03-15'
  },
  {
    id: '4',
    name: 'Raj Patel',
    position: 'Senior Developer',
    department: 'Engineering',
    email: 'raj.patel@company.com',
    phone: '+91 98765-43210',
    avatar: 'https://i.pravatar.cc/150?img=7',
    socials: {
      linkedIn: 'https://linkedin.com/in/rajpatel-dev',
      x: 'https://x.com/raj_codes',
      facebook: ''
    },
    bio: {
      short: 'Full-stack developer with expertise in React, Node.js, and distributed systems. IIT alumnus with 8 years of experience.',
      resume: 'https://example.com/resumes/raj-patel-cv.pdf',
      interests: 'Cricket, competitive programming, teaching coding to underprivileged kids, Indian classical music'
    },
    location: {
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      zipCode: '560001',
      coordinates: {
        lat: 12.9716,
        lng: 77.5946
      },
      timezone: 'Asia/Kolkata'
    },
    startDate: '2020-06-01'
  },
  {
    id: '5',
    name: 'Lisa Martinez',
    position: 'Product Manager',
    department: 'Product',
    email: 'lisa.martinez@company.com',
    phone: '+1 310-555-0105',
    avatar: 'https://i.pravatar.cc/150?img=9',
    socials: {
      linkedIn: 'https://linkedin.com/in/lisamartinez-pm',
      x: 'https://x.com/lisa_product',
      facebook: 'https://facebook.com/lisa.martinez.la'
    },
    bio: {
      short: 'Customer-obsessed product manager with a track record of launching successful B2B SaaS products. Stanford MBA.',
      resume: 'https://example.com/resumes/lisa-martinez-cv.pdf',
      interests: 'User research, design thinking workshops, surfing, sustainable fashion'
    },
    location: {
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      zipCode: '90001',
      coordinates: {
        lat: 34.0522,
        lng: -118.2437
      },
      timezone: 'America/Los_Angeles'
    },
    startDate: '2020-07-15'
  },
  {
    id: '6',
    name: 'Yuki Tanaka',
    position: 'UX Designer',
    department: 'Design',
    email: 'yuki.tanaka@company.com',
    phone: '+81 3-1234-5678',
    avatar: 'https://i.pravatar.cc/150?img=10',
    socials: {
      linkedIn: 'https://linkedin.com/in/yukitanaka-ux',
      x: 'https://x.com/yuki_designs',
      facebook: ''
    },
    bio: {
      short: 'Human-centered designer focused on creating delightful, accessible experiences. Award-winning work in fintech and healthcare.',
      resume: 'https://example.com/resumes/yuki-tanaka-portfolio.pdf',
      interests: 'Origami, minimalist architecture, accessibility advocacy, Japanese calligraphy'
    },
    location: {
      city: 'Tokyo',
      state: '',
      country: 'Japan',
      zipCode: '100-0001',
      coordinates: {
        lat: 35.6762,
        lng: 139.6503
      },
      timezone: 'Asia/Tokyo'
    },
    startDate: '2020-09-01'
  },
  {
    id: '7',
    name: 'David Thompson',
    position: 'Marketing Director',
    department: 'Marketing',
    email: 'david.thompson@company.com',
    phone: '+1 212-555-0107',
    avatar: 'https://i.pravatar.cc/150?img=11',
    socials: {
      linkedIn: 'https://linkedin.com/in/davidthompson-marketing',
      x: 'https://x.com/david_mktg',
      facebook: 'https://facebook.com/david.thompson.nyc'
    },
    bio: {
      short: 'Growth marketing expert with 12 years driving revenue for B2B tech companies. Specializing in content strategy and demand gen.',
      resume: 'https://example.com/resumes/david-thompson-cv.pdf',
      interests: 'Jazz music, craft cocktails, Broadway shows, data visualization'
    },
    location: {
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10001',
      coordinates: {
        lat: 40.7128,
        lng: -74.0060
      },
      timezone: 'America/New_York'
    },
    startDate: '2020-10-15'
  },
  {
    id: '8',
    name: 'Sophie Laurent',
    position: 'HR Manager',
    department: 'Human Resources',
    email: 'sophie.laurent@company.com',
    phone: '+33 1-2345-6789',
    avatar: 'https://i.pravatar.cc/150?img=16',
    socials: {
      linkedIn: 'https://linkedin.com/in/sophielaurent-hr',
      x: '',
      facebook: 'https://facebook.com/sophie.laurent.paris'
    },
    bio: {
      short: 'People-first HR professional building inclusive workplaces. Expert in talent acquisition, employee engagement, and DEI initiatives.',
      resume: 'https://example.com/resumes/sophie-laurent-cv.pdf',
      interests: 'Wine tasting, contemporary art, employee wellness programs, French cinema'
    },
    location: {
      city: 'Paris',
      state: '',
      country: 'France',
      zipCode: '75001',
      coordinates: {
        lat: 48.8566,
        lng: 2.3522
      },
      timezone: 'Europe/Paris'
    },
    startDate: '2021-01-10'
  },
  {
    id: '9',
    name: 'Carlos Rodriguez',
    position: 'Sales Manager',
    department: 'Sales',
    email: 'carlos.rodriguez@company.com',
    phone: '+52 55-1234-5678',
    avatar: 'https://i.pravatar.cc/150?img=12',
    socials: {
      linkedIn: 'https://linkedin.com/in/carlosrodriguez-sales',
      x: 'https://x.com/carlos_sales_mx',
      facebook: 'https://facebook.com/carlos.rodriguez.mx'
    },
    bio: {
      short: 'Results-driven sales leader with expertise in LATAM markets. Consistently exceeding quotas through relationship building.',
      resume: 'https://example.com/resumes/carlos-rodriguez-cv.pdf',
      interests: 'Soccer, salsa dancing, entrepreneurship, Mexican cuisine, travel photography'
    },
    location: {
      city: 'Mexico City',
      state: '',
      country: 'Mexico',
      zipCode: '06000',
      coordinates: {
        lat: 19.4326,
        lng: -99.1332
      },
      timezone: 'America/Mexico_City'
    },
    startDate: '2021-03-01'
  },
  {
    id: '10',
    name: 'Anna Schmidt',
    position: 'DevOps Engineer',
    department: 'Engineering',
    email: 'anna.schmidt@company.com',
    phone: '+49 30-12345678',
    avatar: 'https://i.pravatar.cc/150?img=20',
    socials: {
      linkedIn: 'https://linkedin.com/in/annaschmidt-devops',
      x: 'https://x.com/anna_k8s',
      facebook: ''
    },
    bio: {
      short: 'Infrastructure automation enthusiast. Kubernetes certified, focusing on CI/CD pipelines and cloud security best practices.',
      resume: 'https://example.com/resumes/anna-schmidt-cv.pdf',
      interests: 'Berlin techno scene, cycling, automation tools, environmental sustainability, board games'
    },
    location: {
      city: 'Berlin',
      state: '',
      country: 'Germany',
      zipCode: '10115',
      coordinates: {
        lat: 52.5200,
        lng: 13.4050
      },
      timezone: 'Europe/Berlin'
    },
    startDate: '2021-05-15'
  }
];