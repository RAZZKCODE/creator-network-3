import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Instagram, Youtube, Twitter, Facebook, Link as LinkIcon, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const Accounts = () => {
  const [connectDialogOpen, setConnectDialogOpen] = useState(false);
  const [accounts, setAccounts] = useState([
    {
      id: 1,
      platform: 'Instagram',
      username: '@johndoe',
      followers: 15000,
      connected: true,
      icon: Instagram,
      color: 'text-pink-500',
    },
    {
      id: 2,
      platform: 'YouTube',
      username: 'John Doe',
      followers: 50000,
      connected: true,
      icon: Youtube,
      color: 'text-red-500',
    },
    {
      id: 3,
      platform: 'TikTok',
      username: '@johndoe_official',
      followers: 120000,
      connected: true,
      icon: LinkIcon,
      color: 'text-foreground',
    },
  ]);

  const availablePlatforms = [
    { name: 'Instagram', icon: Instagram, color: 'text-pink-500' },
    { name: 'YouTube', icon: Youtube, color: 'text-red-500' },
    { name: 'TikTok', icon: LinkIcon, color: 'text-foreground' },
    { name: 'Twitter', icon: Twitter, color: 'text-blue-400' },
    { name: 'Facebook', icon: Facebook, color: 'text-blue-600' },
  ];

  const handleConnect = () => {
    toast.success('Account connected successfully!');
    setConnectDialogOpen(false);
  };

  const handleDisconnect = (id) => {
    toast.success('Account disconnected');
    setAccounts(accounts.filter(acc => acc.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Connected Accounts</h1>
          <p className="text-muted-foreground">
            Manage your social media accounts and platforms
          </p>
        </div>
        <Dialog open={connectDialogOpen} onOpenChange={setConnectDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary hover:opacity-90">
              <Plus className="mr-2 h-4 w-4" />
              Connect Account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Connect Social Account</DialogTitle>
              <DialogDescription>
                Link your social media account to CreatorPulse
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select>
                  <SelectTrigger id="platform">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {availablePlatforms.map((platform) => (
                      <SelectItem key={platform.name} value={platform.name.toLowerCase()}>
                        <div className="flex items-center gap-2">
                          <platform.icon className={`h-4 w-4 ${platform.color}`} />
                          {platform.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="@username"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="followers">Follower Count</Label>
                <Input
                  id="followers"
                  type="number"
                  placeholder="10000"
                />
              </div>
              <div className="p-4 bg-muted rounded-lg text-sm">
                <p className="text-muted-foreground">
                  You'll be redirected to authorize access to your account
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setConnectDialogOpen(false)}>
                Cancel
              </Button>
              <Button className="gradient-primary hover:opacity-90" onClick={handleConnect}>
                Connect Account
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Connected Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accounts.map((account) => (
          <Card key={account.id} className="hover:shadow-md transition-smooth">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-12 w-12 rounded-lg bg-muted flex items-center justify-center ${account.color}`}>
                    <account.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{account.platform}</CardTitle>
                    <p className="text-sm text-muted-foreground">{account.username}</p>
                  </div>
                </div>
                <Badge className="bg-success/10 text-success border-success">
                  Connected
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Followers</span>
                  <span className="text-lg font-semibold">
                    {account.followers.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" size="sm">
                    Update Stats
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDisconnect(account.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add Account Card */}
        <Card className="border-dashed border-2 hover:border-primary hover:bg-muted/30 transition-smooth cursor-pointer">
          <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px]" onClick={() => setConnectDialogOpen(true)}>
            <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center mb-3">
              <Plus className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-medium">Connect New Account</p>
            <p className="text-sm text-muted-foreground text-center mt-1">
              Link another social media platform
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Info Section */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle>Why Connect Your Accounts?</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">✓</span>
              <span>Get matched with relevant campaigns based on your audience</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">✓</span>
              <span>Brands can verify your reach and engagement metrics</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">✓</span>
              <span>Automatic performance tracking for your campaigns</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">✓</span>
              <span>Increase your chances of getting selected for high-value campaigns</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default Accounts;