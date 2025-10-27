import React from 'react';
import StatsCard from '../../components/StatsCard';
import AnimatedCounter from '../../components/AnimatedCounter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Users, Megaphone, DollarSign, TrendingUp, ArrowUpRight } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    {
      title: 'Total Users',
      value: <AnimatedCounter value={2543} />,
      change: '+12.5%',
      changeType: 'positive',
      icon: Users,
      iconColor: 'text-primary',
    },
    {
      title: 'Active Campaigns',
      value: <AnimatedCounter value={156} />,
      change: '+8',
      changeType: 'positive',
      icon: Megaphone,
      iconColor: 'text-accent',
    },
    {
      title: 'Total Revenue',
      value: <><AnimatedCounter value={487} prefix="$" suffix="K" /></>,
      change: '+23.1%',
      changeType: 'positive',
      icon: DollarSign,
      iconColor: 'text-success',
    },
    {
      title: 'Growth Rate',
      value: <AnimatedCounter value={45} suffix="%" />,
      change: '+5.2%',
      changeType: 'positive',
      icon: TrendingUp,
      iconColor: 'text-chart-4',
    },
  ];

  const recentActivity = [
    { id: 1, text: 'New user registration: Sarah Johnson', time: '5 mins ago', type: 'user' },
    { id: 2, text: 'Campaign approved: Summer Fashion 2024', time: '12 mins ago', type: 'campaign' },
    { id: 3, text: 'Payout processed: $2,500 to John Doe', time: '1 hour ago', type: 'payout' },
    { id: 4, text: 'New campaign created by StyleHub', time: '2 hours ago', type: 'campaign' },
    { id: 5, text: 'Content submission approved', time: '3 hours ago', type: 'submission' },
  ];

  const topCampaigns = [
    { name: 'Summer Fashion Collection', applicants: 245, revenue: '$12,500' },
    { name: 'Tech Gadget Reviews', applicants: 189, revenue: '$9,800' },
    { name: 'Fitness App Launch', applicants: 167, revenue: '$8,200' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor platform performance and key metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <StatsCard key={idx} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest platform events and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                  <div
                    className={`h-2 w-2 rounded-full mt-2 flex-shrink-0 ${
                      activity.type === 'user'
                        ? 'bg-primary'
                        : activity.type === 'campaign'
                        ? 'bg-accent'
                        : activity.type === 'payout'
                        ? 'bg-success'
                        : 'bg-chart-4'
                    }`}
                  />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Campaigns */}
        <Card>
          <CardHeader>
            <CardTitle>Top Campaigns</CardTitle>
            <CardDescription>By applicants this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCampaigns.map((campaign, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium line-clamp-2">{campaign.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {campaign.applicants} applicants
                      </p>
                    </div>
                    <Badge variant="outline">{campaign.revenue}</Badge>
                  </div>
                  {idx < topCampaigns.length - 1 && <div className="h-px bg-border" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending Approvals</p>
                <p className="text-2xl font-bold">23</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-warning" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Creators</p>
                <p className="text-2xl font-bold">1,847</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Brands</p>
                <p className="text-2xl font-bold">342</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-accent" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Support Tickets</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;