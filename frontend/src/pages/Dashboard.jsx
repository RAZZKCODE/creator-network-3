import React from 'react';
import { useNavigate } from 'react-router-dom';
import StatsCard from '../components/StatsCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { DollarSign, TrendingUp, Megaphone, CheckCircle, ArrowRight, Clock } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const stats = [
    {
      title: 'Total Earnings',
      value: <AnimatedCounter value={12450} prefix="$" />,
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      iconColor: 'text-success',
    },
    {
      title: 'Active Campaigns',
      value: <AnimatedCounter value={8} />,
      change: '+2',
      changeType: 'positive',
      icon: Megaphone,
      iconColor: 'text-primary',
    },
    {
      title: 'Completed',
      value: <AnimatedCounter value={24} />,
      change: '+8',
      changeType: 'positive',
      icon: CheckCircle,
      iconColor: 'text-accent',
    },
    {
      title: 'Growth Rate',
      value: <AnimatedCounter value={34} suffix="%" />,
      change: '+5.2%',
      changeType: 'positive',
      icon: TrendingUp,
      iconColor: 'text-chart-4',
    },
  ];

  const activeCampaigns = [
    {
      id: 1,
      name: 'Summer Fashion Collection 2024',
      brand: 'StyleHub',
      deadline: '5 days left',
      progress: 75,
      reward: '$500',
      status: 'in_progress',
    },
    {
      id: 2,
      name: 'Fitness App Launch Campaign',
      brand: 'FitLife',
      deadline: '12 days left',
      progress: 40,
      reward: '$350',
      status: 'in_progress',
    },
    {
      id: 3,
      name: 'Tech Gadget Review Series',
      brand: 'TechWorld',
      deadline: '3 days left',
      progress: 90,
      reward: '$750',
      status: 'in_progress',
    },
  ];

  const recentActivity = [
    { id: 1, text: 'Content approved for Summer Fashion Collection', time: '2 hours ago', type: 'success' },
    { id: 2, text: 'New campaign invitation from FoodieHub', time: '5 hours ago', type: 'info' },
    { id: 3, text: 'Payment of $500 received', time: '1 day ago', type: 'success' },
    { id: 4, text: 'Submitted content for Tech Gadget Review', time: '2 days ago', type: 'pending' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Welcome back, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your campaigns today.
          </p>
        </div>
        <Button
          onClick={() => navigate('/explore')}
          className="gradient-primary hover:opacity-90 transition-smooth"
        >
          Explore Campaigns
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <StatsCard key={idx} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Campaigns */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Active Campaigns</CardTitle>
              <CardDescription>Track your ongoing collaborations</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/campaigns')}>
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeCampaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="p-4 rounded-lg border border-border hover:border-primary transition-smooth cursor-pointer"
                  onClick={() => navigate(`/campaigns/${campaign.id}`)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">{campaign.name}</h4>
                      <p className="text-sm text-muted-foreground">{campaign.brand}</p>
                    </div>
                    <Badge className="gradient-accent text-accent-foreground">
                      {campaign.reward}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {campaign.deadline}
                      </span>
                      <span className="font-medium">{campaign.progress}%</span>
                    </div>
                    <Progress value={campaign.progress} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-3">
                  <div
                    className={`h-2 w-2 rounded-full mt-2 flex-shrink-0 ${
                      activity.type === 'success'
                        ? 'bg-success'
                        : activity.type === 'info'
                        ? 'bg-primary'
                        : 'bg-warning'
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
      </div>
    </div>
  );
};

export default Dashboard;