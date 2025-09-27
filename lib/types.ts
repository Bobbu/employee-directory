export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  avatar: string;
  socials: {
    linkedIn: string;
    x: string;
    facebook: string;
  };
  bio: {
    short: string;
    resume: string;
    interests: string;
  };
  location: {
    city: string;
    state: string;
    country: string;
    zipCode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    timezone: string; // IANA timezone identifier (e.g., "America/Los_Angeles")
  };
  startDate: string;
}