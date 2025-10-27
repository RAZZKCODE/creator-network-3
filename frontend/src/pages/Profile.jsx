import React from 'react';
import { useUser } from '../contexts/UserContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import { Mail, Calendar, DollarSign, TrendingUp, Award, MapPin, Link as LinkIcon, Edit } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const Profile = () => {
  const { user } = useUser();

  const stats = [
    { label: 'Total Earnings', value: '$12,450', icon: DollarSign, color: 'text-success' },
    { label: 'Campaigns Completed', value: '24', icon: Award, color: 'text-primary' },
    { label: 'Success Rate', value: '96%', icon: TrendingUp, color: 'text-accent' },
    { label: 'Avg. Rating', value: '4.8/5', icon: Award, color: 'text-chart-4' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Profile</h1>
          <p className="text-muted-foreground">View and manage your profile information</p>
        </div>
        <Button className="gradient-primary hover:opacity-90">
          <Edit className="mr-2 h-4 w-4" />
          Edit Profile
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card className="gradient-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <Avatar className="h-24 w-24 border-4 border-background">
              <AvatarFallback className="text-3xl gradient-primary text-primary-foreground">
                {user?.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h2 className="text-2xl font-bold">{user?.name}</h2>
                <Badge className="w-fit bg-primary/10 text-primary border-primary">
                  {user?.role === 'creator' ? 'Content Creator' : 'Brand'}
                </Badge>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{user?.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {new Date(user?.joinedAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <div className={`h-10 w-10 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* About */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Bio</h4>
              <p className="text-muted-foreground leading-relaxed">
                Passionate content creator specializing in fashion and lifestyle. I love creating
                authentic content that resonates with my audience and helps brands tell their
                story in a compelling way.
              </p>
            </div>
            <Separator />
            <div>
              <h4 className="font-semibold mb-2">Specialties</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Fashion</Badge>
                <Badge variant="secondary">Lifestyle</Badge>
                <Badge variant="secondary">Beauty</Badge>
                <Badge variant="secondary">Travel</Badge>
              </div>
            </div>
            <Separator />
            <div>
              <h4 className="font-semibold mb-2">Content Types</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Instagram Posts</Badge>
                <Badge variant="outline">Stories</Badge>
                <Badge variant="outline">Reels</Badge>
                <Badge variant="outline">YouTube Videos</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Payment Info */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Details</CardTitle>
              <CardDescription>Manage your payment methods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="text-sm font-medium">Bank Account</p>
                  <p className="text-xs text-muted-foreground">****1234</p>
                </div>
                <Badge variant="outline">Primary</Badge>
              </div>
              <Button variant="outline" className="w-full" size="sm">
                Add Payment Method
              </Button>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card>
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
              <CardDescription>Your connected platforms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <a
                href="#"
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-smooth"
              >
                <LinkIcon className="h-4 w-4 text-primary" />
                <span className="text-sm">@johndoe</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-smooth"
              >
                <LinkIcon className="h-4 w-4 text-primary" />
                <span className="text-sm">John Doe Channel</span>
              </a>
              <Button variant="outline" className="w-full" size="sm">
                Manage Accounts
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;