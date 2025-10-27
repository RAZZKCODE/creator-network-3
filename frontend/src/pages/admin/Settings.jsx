import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { Separator } from '../../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { toast } from 'sonner';

const AdminSettings = () => {
  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Platform Settings</h1>
        <p className="text-muted-foreground">
          Configure platform-wide settings and preferences
        </p>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="general" className="data-[state=active]:bg-card">
            General
          </TabsTrigger>
          <TabsTrigger value="fees" className="data-[state=active]:bg-card">
            Fees & Commissions
          </TabsTrigger>
          <TabsTrigger value="payouts" className="data-[state=active]:bg-card">
            Payout Settings
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-card">
            Security
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-card">
            Notifications
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Manage basic platform configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="platformName">Platform Name</Label>
                <Input id="platformName" defaultValue="CreatorPulse" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="supportEmail">Support Email</Label>
                <Input id="supportEmail" type="email" defaultValue="support@creatorpulse.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Enable maintenance mode to perform updates
                  </p>
                  <Switch id="maintenanceMode" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button className="gradient-primary hover:opacity-90" onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fee Settings */}
        <TabsContent value="fees">
          <Card>
            <CardHeader>
              <CardTitle>Fees & Commissions</CardTitle>
              <CardDescription>Configure platform fees and commission rates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="platformFee">Platform Fee (%)</Label>
                <Input id="platformFee" type="number" defaultValue="15" />
                <p className="text-xs text-muted-foreground">
                  Percentage taken from each campaign transaction
                </p>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="creatorCommission">Creator Commission (%)</Label>
                <Input id="creatorCommission" type="number" defaultValue="85" />
                <p className="text-xs text-muted-foreground">
                  Percentage paid to creators from campaign budgets
                </p>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="withdrawalFee">Withdrawal Fee ($)</Label>
                <Input id="withdrawalFee" type="number" defaultValue="2.50" />
                <p className="text-xs text-muted-foreground">
                  Fixed fee charged per withdrawal
                </p>
              </div>
              <div className="flex justify-end">
                <Button className="gradient-primary hover:opacity-90" onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payout Settings */}
        <TabsContent value="payouts">
          <Card>
            <CardHeader>
              <CardTitle>Payout Settings</CardTitle>
              <CardDescription>Configure payout rules and thresholds</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="minPayout">Minimum Payout Amount ($)</Label>
                <Input id="minPayout" type="number" defaultValue="50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="payoutSchedule">Payout Schedule</Label>
                <select
                  id="payoutSchedule"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly" selected>Monthly</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="autoApprove">Auto-approve Payouts</Label>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Automatically approve payouts under $500
                  </p>
                  <Switch id="autoApprove" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button className="gradient-primary hover:opacity-90" onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage security and authentication settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="require2FA">Require 2FA for Admins</Label>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Force all admin users to enable two-factor authentication
                  </p>
                  <Switch id="require2FA" defaultChecked />
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                <Input id="sessionTimeout" type="number" defaultValue="30" />
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="ipWhitelist">IP Whitelist</Label>
                <textarea
                  id="ipWhitelist"
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Enter IP addresses (one per line)"
                />
              </div>
              <div className="flex justify-end">
                <Button className="gradient-primary hover:opacity-90" onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Templates</CardTitle>
              <CardDescription>Customize automated notification messages</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="welcomeEmail">Welcome Email</Label>
                <textarea
                  id="welcomeEmail"
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  defaultValue="Welcome to CreatorPulse! We're excited to have you join our community..."
                />
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="campaignApproval">Campaign Approval Email</Label>
                <textarea
                  id="campaignApproval"
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  defaultValue="Congratulations! Your application for {campaign_name} has been approved..."
                />
              </div>
              <div className="flex justify-end">
                <Button className="gradient-primary hover:opacity-90" onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSettings;