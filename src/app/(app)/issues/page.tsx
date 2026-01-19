'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, ListFilter } from 'lucide-react';

import { mockIssues, type Issue, type IssueStatus } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { IssueCard } from '@/components/issue-card';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const mapImage = PlaceHolderImages.find((img) => img.id === 'map');

const statusColors: { [key in IssueStatus]: string } = {
  Reported: 'bg-blue-500 hover:bg-blue-600 border-blue-700',
  'In Progress': 'bg-yellow-500 hover:bg-yellow-600 border-yellow-700',
  Resolved: 'bg-accent hover:bg-green-600 border-green-700',
};

export default function IssuesPage() {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [filter, setFilter] = useState<IssueStatus | 'All'>('All');
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);

  const filteredIssues =
    filter === 'All'
      ? mockIssues
      : mockIssues.filter((issue) => issue.status === filter);

  const handlePinClick = (issue: Issue) => {
    setSelectedIssue(issue);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <div className="w-full md:w-1/3 lg:w-1/4 flex flex-col border-r">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold font-headline">Reported Issues</h2>
          <div className="mt-4 flex items-center gap-2">
            <ListFilter className="h-4 w-4 text-muted-foreground" />
            <Select value={filter} onValueChange={(value: IssueStatus | 'All') => setFilter(value)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Filter by status..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Statuses</SelectItem>
                <SelectItem value="Reported">Reported</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-2">
            {filteredIssues.map((issue) => (
              <div
                key={issue.id}
                className="p-3 rounded-lg border cursor-pointer hover:bg-muted/50"
                onClick={() => handlePinClick(issue)}
                onMouseEnter={() => setHoveredPin(issue.id)}
                onMouseLeave={() => setHoveredPin(null)}
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-sm">{issue.title}</h3>
                   <Badge variant="outline" className={cn('text-xs', statusColors[issue.status])}>{issue.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{issue.location}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
      <div className="flex-1 relative overflow-hidden bg-muted">
        {mapImage && (
          <Image
            src={mapImage.imageUrl}
            alt="City Map"
            fill
            className="object-cover opacity-30"
            data-ai-hint={mapImage.imageHint}
          />
        )}
        {filteredIssues.map((issue) => (
          <div
            key={issue.id}
            className="absolute"
            style={{
              top: `${issue.coords.lat}%`,
              left: `${issue.coords.lng}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <button
              onClick={() => handlePinClick(issue)}
              onMouseEnter={() => setHoveredPin(issue.id)}
              onMouseLeave={() => setHoveredPin(null)}
              className="relative"
            >
              <MapPin
                className={cn(
                  'h-8 w-8 drop-shadow-lg transition-all duration-200',
                   statusColors[issue.status],
                   hoveredPin === issue.id ? 'scale-125 -translate-y-1' : 'scale-100',
                )}
                fill="currentColor"
                stroke="white"
                strokeWidth={1.5}
              />
               {hoveredPin === issue.id && (
                <div className="absolute bottom-full mb-2 w-max max-w-xs rounded-md bg-background p-2 text-xs shadow-lg left-1/2 -translate-x-1/2">
                  {issue.title}
                </div>
              )}
            </button>
          </div>
        ))}
      </div>
      <Sheet open={!!selectedIssue} onOpenChange={() => setSelectedIssue(null)}>
        <SheetContent className="w-full max-w-md p-0">
          {selectedIssue && (
            <ScrollArea className="h-full">
              <div className="p-6">
                <SheetHeader>
                  <SheetTitle className="font-headline text-2xl">{selectedIssue.title}</SheetTitle>
                  <SheetDescription>Issue #{selectedIssue.id}</SheetDescription>
                </SheetHeader>
                <div className="mt-6">
                 <IssueCard issue={selectedIssue} className="border-none shadow-none" />
                </div>
              </div>
            </ScrollArea>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
