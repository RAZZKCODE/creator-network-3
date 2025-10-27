import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

const AdminPayouts = () => {
  const payouts = [
    {
      id: 1,
      creator: 'John Doe',
      email: 'john@example.com',
      amount: 2500,
      method: 'Bank Account',
      requestDate: '2024-01-20',
      status: 'pending',
    },
    {
      id: 2,
      creator: 'Sarah Johnson',
      email: 'sarah@example.com',
      amount: 1800,
      method: 'PayPal',
      requestDate: '2024-01-18',
      status: 'approved',
      processedDate: '2024-01-19',
    },
    {
      id: 3,
      creator: 'Mike Williams',
      email: 'mike@example.com',
      amount: 3200,
      method: 'Bank Account',
      requestDate: '2024-01-15',
      status: 'completed',
      processedDate: '2024-01-16',
    },
    {
      id: 4,
      creator: 'Emma Davis',
      email: 'emma@example.com',
      amount: 1500,
      method: 'PayPal',
      requestDate: '2024-01-19',
      status: 'pending',
    },
  ];

  const handleApprove = (id) => {
    toast.success('Payout approved!');
  };

  const handleReject = (id) => {
    toast.success('Payout rejected!');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return (
          <Badge className="bg-success/10 text-success border-success">
            <CheckCircle className="mr-1 h-3 w-3" />
            Completed
          </Badge>
        );
      case 'approved':
        return <Badge className="bg-primary/10 text-primary border-primary">Approved</Badge>;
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
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Payout Management</h1>
        <p className="text-muted-foreground">
          Manage and process creator payment requests
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Pending Payouts</p>
              <p className="text-2xl font-bold">$5,700</p>
              <p className="text-xs text-muted-foreground">3 requests</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-2xl font-bold">$24,800</p>
              <p className="text-xs text-muted-foreground">18 payouts</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Processed</p>
              <p className="text-2xl font-bold">$487K</p>
              <p className="text-xs text-muted-foreground">All time</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search payouts..." className="pl-10" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payouts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Payout Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Creator</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Requested</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payouts.map((payout) => (
                  <TableRow key={payout.id}>
                    <TableCell className="font-medium">{payout.creator}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{payout.email}</TableCell>
                    <TableCell className="font-semibold">
                      ${payout.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{payout.method}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(payout.requestDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{getStatusBadge(payout.status)}</TableCell>
                    <TableCell className="text-right">
                      {payout.status === 'pending' && (
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleReject(payout.id)}
                          >
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            className="gradient-primary hover:opacity-90"
                            onClick={() => handleApprove(payout.id)}
                          >
                            Approve
                          </Button>
                        </div>
                      )}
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

export default AdminPayouts;