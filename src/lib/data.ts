import { PlaceHolderImages } from './placeholder-images';

export type IssueStatus = 'Reported' | 'In Progress' | 'Resolved';

export type Issue = {
  id: string;
  title: string;
  description: string;
  location: string;
  status: IssueStatus;
  reportedAt: string; // ISO string
  department: string;
  imageUrl?: string;
  imageHint?: string;
  coords: { lat: number; lng: number };
};

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return {
    imageUrl: image?.imageUrl,
    imageHint: image?.imageHint,
  };
};

export const mockIssues: Issue[] = [
  {
    id: 'IS-12345',
    title: 'Large Pothole on Main St',
    description: 'A very large and dangerous pothole is located in the middle of the eastbound lane of Main St, right in front of the public library. It has caused several cars to swerve dangerously.',
    location: '123 Main St, Cityville',
    status: 'Reported',
    reportedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    department: 'Public Works',
    coords: { lat: 30, lng: 25 },
    ...getImage('pothole'),
  },
  {
    id: 'IS-12346',
    title: 'Streetlight out at Oak & Pine',
    description: 'The streetlight at the corner of Oak Avenue and Pine Street is completely out. It\'s very dark and feels unsafe at night.',
    location: 'Corner of Oak Ave & Pine St, Cityville',
    status: 'In Progress',
    reportedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    department: 'Transportation',
    coords: { lat: 50, lng: 60 },
    ...getImage('streetlight'),
  },
  {
    id: 'IS-12347',
    title: 'Graffiti on Park Wall',
    description: 'There is a large amount of graffiti on the main wall of Central Park, near the playground.',
    location: 'Central Park, Cityville',
    status: 'Resolved',
    reportedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    department: 'Parks and Recreation',
    coords: { lat: 75, lng: 40 },
    ...getImage('graffiti'),
  },
    {
    id: 'IS-12348',
    title: 'Overflowing Trash Can',
    description: 'The public trash can at the bus stop on 5th Avenue is overflowing. Trash is blowing into the street.',
    location: 'Bus Stop, 456 5th Ave, Cityville',
    status: 'Reported',
    reportedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    department: 'Sanitation',
    coords: { lat: 45, lng: 80 },
    ...getImage('trash'),
  },
];
