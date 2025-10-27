import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Search, Filter, DollarSign, Calendar, Users, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

const Explore = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const campaigns = [
    {
      id: 1,
      name: 'Summer Fashion Collection 2024',
      brand: 'StyleHub',
      brandLogo: null,
      category: 'Fashion',
      description: 'Promote our latest summer collection with authentic styling content',
      reward: '$500',
      deadline: '15 days',
      applicants: 45,
      status: 'open',
      requirements: ['Instagram', '10k+ followers', 'Fashion niche'],
    },
    {
      id: 2,
      name: 'Fitness App Launch Campaign',
      brand: 'FitLife',
      brandLogo: null,
      category: 'Health',
      description: 'Create engaging content showcasing our new fitness tracking app',
      reward: '$350',
      deadline: '20 days',
      applicants: 32,
      status: 'open',
      requirements: ['YouTube', '5k+ subscribers', 'Fitness content'],
    },
    {
      id: 3,
      name: 'Sustainable Living Products',
      brand: 'EcoWorld',
      brandLogo: null,
      category: 'Lifestyle',
      description: 'Showcase eco-friendly products in your daily routine',
      reward: '$450',
      deadline: '10 days',
      applicants: 67,
      status: 'open',
      requirements: ['TikTok', '15k+ followers', 'Lifestyle content'],
    },
    {
      id: 4,
      name: 'Tech Gadget Review Series',
      brand: 'TechWorld',
      brandLogo: null,
      category: 'Technology',
      description: 'In-depth reviews of our latest smart home devices',
      reward: '$750',
      deadline: '25 days',
      applicants: 23,
      status: 'open',
      requirements: ['YouTube', '20k+ subscribers', 'Tech reviews'],
    },
    {
      id: 5,
      name: 'Food Delivery Service Promotion',
      brand: 'FoodieHub',
      brandLogo: null,
      category: 'Food',
      description: 'Create mouth-watering content featuring our delivery service',
      reward: '$400',
      deadline: '12 days',
      applicants: 89,
      status: 'open',
      requirements: ['Instagram', '8k+ followers', 'Food content'],
    },
    {
      id: 6,
      name: 'Travel Destination Showcase',
      brand: 'Wanderlust',
      brandLogo: null,
      category: 'Travel',
      description: 'Capture the beauty of exotic destinations for our travel agency',
      reward: '$900',
      deadline: '30 days',
      applicants: 56,
      status: 'open',
      requirements: ['Instagram', 'YouTube', 'Travel niche'],
    },
  ];

  const handleJoinCampaign = (campaignId) => {
    toast.success('Application submitted successfully!');
    navigate(`/campaigns/${campaignId}`);
  };

  const categories = ['all', 'Fashion', 'Health', 'Lifestyle', 'Technology', 'Food', 'Travel'];

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || campaign.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Explore Campaigns</h1>
        <p className="text-muted-foreground">
          Discover exciting collaboration opportunities with top brands
        </p>
      </div>

      {/* Filters */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search campaigns or brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort By */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <TrendingUp className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="reward">Highest Reward</SelectItem>
                <SelectItem value="deadline">Ending Soon</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredCampaigns.length} campaign{filteredCampaigns.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCampaigns.map((campaign) => (
          <Card key={campaign.id} className="flex flex-col hover:shadow-lg transition-smooth">
            <CardHeader>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                    {campaign.brand.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{campaign.brand}</p>
                    <Badge variant="secondary" className="mt-1">
                      {campaign.category}
                    </Badge>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-lg line-clamp-2">{campaign.name}</h3>
            </CardHeader>
            
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                {campaign.description}
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="h-4 w-4 text-success" />
                  <span className="font-semibold text-success">{campaign.reward}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{campaign.deadline} left</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{campaign.applicants} applicants</span>
                </div>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {campaign.requirements.slice(0, 2).map((req, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {req}
                  </Badge>
                ))}
                {campaign.requirements.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{campaign.requirements.length - 2}
                  </Badge>
                )}
              </div>
            </CardContent>
            
            <CardFooter className="flex gap-2 mt-auto">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => navigate(`/campaigns/${campaign.id}`)}
              >
                Details
              </Button>
              <Button
                className="flex-1 gradient-primary hover:opacity-90"
                onClick={() => handleJoinCampaign(campaign.id)}
              >
                Apply Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Explore;