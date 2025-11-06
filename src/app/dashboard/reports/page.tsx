'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FileText } from 'lucide-react';

const reports = [
    {
      id: 'REP001',
      source: 'Majlis Bandaraya Ipoh',
      date: '2024-10-28',
      title: 'New Community Recycling Program Launch',
      status: 'Verified',
    },
    {
      id: 'REP002',
      source: 'NGO Alam Sekitar',
      date: '2024-10-25',
      title: 'Schedule Change for Paper Collection',
      status: 'Verified',
    },
    {
      id: 'REP003',
      source: 'Web Scrape (Unverified)',
      date: '2024-10-23',
      title: 'Rumored E-Waste Drive in Subang Jaya',
      status: 'Pending',
    },
     {
      id: 'REP004',
      source: 'Tenaga Nasional Berhad',
      date: '2024-10-21',
      title: 'Smart Meter Rollout Impact on Energy Waste',
      status: 'Archived',
    },
];

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight font-headline">
                Community Reports
                </h2>
                <p className="text-muted-foreground">
                Automated reports scraped by Axiom.AI from local councils and NGOs.
                </p>
            </div>
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" />Latest Updates</CardTitle>
                <CardDescription>
                    This data is automatically collected and verified for integrity.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Report ID</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead>Title</TableHead>
                         <TableHead>Date</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {reports.map((report) => (
                        <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.id}</TableCell>
                        <TableCell>{report.source}</TableCell>
                        <TableCell>{report.title}</TableCell>
                        <TableCell>{report.date}</TableCell>
                        <TableCell className="text-right">
                           <Badge variant={
                                report.status === 'Verified' ? 'default'
                                : report.status === 'Pending' ? 'destructive'
                                : 'secondary'
                           } className={report.status === 'Verified' ? 'bg-accent text-accent-foreground' : ''}>
                                {report.status}
                           </Badge>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
    )
}
