import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { ArrowLeft, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';

const CampaignOverview = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const submissions = [
    {
      id: 1,
      platform: 'Instagram',
      type: 'Post',
      url: 'https://instagram.com/p/abc123',
      submittedDate: '2024-01-15',
      status: 'approved',
      views: 15234,
      engagement: '8.5%',
    },
    {
      id: 2,
      platform: 'Instagram',
      type: 'Story',
      url: 'https://instagram.com/stories/xyz',
      submittedDate: '2024-01-16',
      status: 'approved',
      views: 8942,
      engagement: '12.3%',
    },
    {
      id: 3,
      platform: 'Instagram',
      type: 'Reel',
      url: 'https://instagram.com/reel/def456',
      submittedDate: '2024-01-18',
      status: 'pending',
      views: 0,
      engagement: '-',
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return (
          <Badge className="bg-success/10 text-success border-success">
            <CheckCircle className="mr-1 h-3 w-3" />
            Approved
          </Badge>
        );
      case 'rejected':
        return (
          <Badge className="bg-destructive/10 text-destructive border-destructive">
            <XCircle className="mr-1 h-3 w-3" />
            Rejected
          </Badge>
        );
      case 'pending':
        return (
          <Badge variant="outline" className="border-warning text-warning">
            <Clock className="mr-1 h-3 w-3" />
            Pending
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate(`/campaigns/${id}`)}
        className="mb-4"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Campaign
      </Button>

      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Content Submissions</h1>
        <p className="text-muted-foreground">
          Track all your submitted content for this campaign
        </p>
      </div>

      {/* Submissions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Submission History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Platform</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>URL</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions.map((submission) => (
                  <TableRow key={submission.id}>
                    <TableCell className="font-medium">{submission.platform}</TableCell>
                    <TableCell>{submission.type}</TableCell>
                    <TableCell>
                      <a
                        href={submission.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm"
                      >
                        View Content
                      </a>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(submission.submittedDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{getStatusBadge(submission.status)}</TableCell>
                    <TableCell>{submission.views.toLocaleString()}</TableCell>
                    <TableCell>{submission.engagement}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CampaignOverview;