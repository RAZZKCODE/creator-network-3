import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Textarea } from '../../components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Search, Eye, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

const AdminSubmissions = () => {
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  const submissions = [
    {
      id: 1,
      campaign: 'Summer Fashion Collection',
      creator: 'John Doe',
      platform: 'Instagram',
      type: 'Post',
      url: 'https://instagram.com/p/abc123',
      submittedDate: '2024-01-20',
      status: 'pending',
    },
    {
      id: 2,
      campaign: 'Tech Gadget Reviews',
      creator: 'Sarah Johnson',
      platform: 'YouTube',
      type: 'Video',
      url: 'https://youtube.com/watch?v=xyz',
      submittedDate: '2024-01-19',
      status: 'approved',
    },
    {
      id: 3,
      campaign: 'Fitness App Launch',
      creator: 'Mike Williams',
      platform: 'TikTok',
      type: 'Video',
      url: 'https://tiktok.com/@user/video/123',
      submittedDate: '2024-01-18',
      status: 'rejected',
    },
    {
      id: 4,
      campaign: 'Summer Fashion Collection',
      creator: 'Emma Davis',
      platform: 'Instagram',
      type: 'Reel',
      url: 'https://instagram.com/reel/def456',
      submittedDate: '2024-01-20',
      status: 'pending',
    },
  ];

  const handleReview = (submission) => {
    setSelectedSubmission(submission);
    setReviewDialogOpen(true);
  };

  const handleApprove = () => {
    toast.success('Submission approved!');
    setReviewDialogOpen(false);
  };

  const handleReject = () => {
    toast.success('Submission rejected!');
    setReviewDialogOpen(false);
  };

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
        return <Badge variant="outline" className="border-warning text-warning">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Content Submissions</h1>
        <p className="text-muted-foreground">
          Review and approve creator content submissions
        </p>
      </div>

      {/* Filters */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search submissions..." className="pl-10" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submissions Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Creator</TableHead>
                  <TableHead>Platform</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions.map((submission) => (
                  <TableRow key={submission.id}>
                    <TableCell className="font-medium">{submission.campaign}</TableCell>
                    <TableCell>{submission.creator}</TableCell>
                    <TableCell>{submission.platform}</TableCell>
                    <TableCell>{submission.type}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(submission.submittedDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{getStatusBadge(submission.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(submission.url, '_blank')}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {submission.status === 'pending' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleReview(submission)}
                          >
                            Review
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Review Dialog */}
      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review Submission</DialogTitle>
            <DialogDescription>
              Review and approve or reject this content submission
            </DialogDescription>
          </DialogHeader>
          {selectedSubmission && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <p className="text-sm font-medium">Campaign</p>
                <p className="text-sm text-muted-foreground">{selectedSubmission.campaign}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Creator</p>
                <p className="text-sm text-muted-foreground">{selectedSubmission.creator}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Content URL</p>
                <a
                  href={selectedSubmission.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  {selectedSubmission.url}
                </a>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Review Notes</p>
                <Textarea
                  placeholder="Add your review notes here..."
                  rows={3}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setReviewDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReject}>
              Reject
            </Button>
            <Button className="gradient-primary hover:opacity-90" onClick={handleApprove}>
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminSubmissions;