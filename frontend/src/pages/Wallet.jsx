import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { Wallet as WalletIcon, DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight, Download } from 'lucide-react';
import { toast } from 'sonner';
import AnimatedCounter from '../components/AnimatedCounter';

const Wallet = () => {
  const [withdrawDialogOpen, setWithdrawDialogOpen] = useState(false);

  const balance = {
    available: 12450,
    pending: 2350,
    total: 14800,
  };

  const transactions = [
    {
      id: 1,
      type: 'credit',
      description: 'Payment for Summer Fashion Campaign',
      amount: 500,
      date: '2024-01-20',
      status: 'completed',
    },
    {
      id: 2,
      type: 'withdrawal',
      description: 'Withdrawal to Bank Account',
      amount: 1000,
      date: '2024-01-18',
      status: 'completed',
    },
    {
      id: 3,
      type: 'credit',
      description: 'Payment for Fitness App Campaign',
      amount: 350,
      date: '2024-01-15',
      status: 'completed',
    },
    {
      id: 4,
      type: 'credit',
      description: 'Payment for Tech Review Campaign',
      amount: 750,
      date: '2024-01-12',
      status: 'pending',
    },
    {
      id: 5,
      type: 'withdrawal',
      description: 'Withdrawal to PayPal',
      amount: 500,
      date: '2024-01-10',
      status: 'completed',
    },
  ];

  const handleWithdraw = () => {
    toast.success('Withdrawal request submitted successfully!');
    setWithdrawDialogOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Wallet</h1>
        <p className="text-muted-foreground">
          Manage your earnings and transactions
        </p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="gradient-card border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <WalletIcon className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold">
              $<AnimatedCounter value={balance.available} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">Pending</p>
              <div className="h-10 w-10 rounded-lg bg-warning/10 text-warning flex items-center justify-center">
                <DollarSign className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold">
              $<AnimatedCounter value={balance.pending} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">Total Earned</p>
              <div className="h-10 w-10 rounded-lg bg-success/10 text-success flex items-center justify-center">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold">
              $<AnimatedCounter value={balance.total} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Dialog open={withdrawDialogOpen} onOpenChange={setWithdrawDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary hover:opacity-90">
              <Download className="mr-2 h-4 w-4" />
              Withdraw Funds
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Withdraw Funds</DialogTitle>
              <DialogDescription>
                Request a withdrawal to your linked payment method
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Available Balance</Label>
                <div className="text-2xl font-bold">${balance.available.toLocaleString()}</div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Withdrawal Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  max={balance.available}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="method">Payment Method</Label>
                <select
                  id="method"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="bank">Bank Account (****1234)</option>
                  <option value="paypal">PayPal</option>
                </select>
              </div>
              <div className="p-4 bg-muted rounded-lg text-sm">
                <p className="text-muted-foreground">
                  Processing time: 3-5 business days
                  <br />
                  Minimum withdrawal: $50
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setWithdrawDialogOpen(false)}>
                Cancel
              </Button>
              <Button className="gradient-primary hover:opacity-90" onClick={handleWithdraw}>
                Request Withdrawal
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Button variant="outline">Add Payment Method</Button>
      </div>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>View all your earnings and withdrawals</CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="credits">Credits</TabsTrigger>
              <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {transaction.type === 'credit' ? (
                              <ArrowDownRight className="h-4 w-4 text-success" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span>{transaction.description}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`font-medium ${
                              transaction.type === 'credit'
                                ? 'text-success'
                                : 'text-foreground'
                            }`}
                          >
                            {transaction.type === 'credit' ? '+' : '-'}$
                            {transaction.amount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          {transaction.status === 'completed' ? (
                            <Badge className="bg-success/10 text-success border-success">
                              Completed
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-warning text-warning">
                              Pending
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Wallet;