export interface User {
  name: string;
  lastName: string;
}

export interface Position {
  _id: string;
  lat: number;
  lng: number;
}

export interface Incident {
  _id: string;
  status: 'active' | 'close';
  item: 'incidents' | 'RFI' | 'task';
  description: string;
  owner: string;
  tag: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  limitDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  _id: string;
  title: string;
  projectPlan: {
    _id: string;
  };
  status: 'active' | 'inactive' | 'suspended';
  img: string; 
  lastVisit: string;
  position: Position;
  users: User[];
  clientData: {
    title: string;
    _id: string;
  };
  city: string;
  lastUpdated: string;
  companyId: string;
  address: string;
  projectPlanData: {
    plan: 'small' | 'big' | 'advanced'; 
  };
  createdAt: string;
  incidents: Incident[];
  country?: string | number;
}