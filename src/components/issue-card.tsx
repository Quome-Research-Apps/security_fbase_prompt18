import Image from 'next/image';
import { Clock, MapPin, Tag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

import { type Issue } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

type IssueCardProps = {
  issue: Issue;
  className?: string;
};

const statusColors: { [key in Issue['status']]: string } = {
  Reported: 'bg-blue-500/20 text-blue-700 border-blue-500/30',
  'In Progress': 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
  Resolved: 'bg-accent text-accent-foreground border-green-500/30',
};

export function IssueCard({ issue, className }: IssueCardProps) {
  return (
    <Card className={cn('flex flex-col', className)}>
      {issue.imageUrl && (
        <div className="relative aspect-video w-full">
          <Image
            src={issue.imageUrl}
            alt={issue.title}
            fill
            className="object-cover rounded-t-lg"
            data-ai-hint={issue.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline">{issue.title}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
          <MapPin className="h-4 w-4" /> {issue.location}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">{issue.description}</p>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        <div className="flex w-full justify-between items-center text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Reported {formatDistanceToNow(new Date(issue.reportedAt), { addSuffix: true })}
          </div>
          <div className="flex items-center gap-1">
            <Tag className="h-3 w-3" />
            {issue.department}
          </div>
        </div>
        <Badge
          variant="outline"
          className={cn('text-xs font-semibold', statusColors[issue.status])}
        >
          {issue.status}
        </Badge>
      </CardFooter>
    </Card>
  );
}
