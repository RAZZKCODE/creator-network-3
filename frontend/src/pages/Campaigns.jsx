import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Clock, DollarSign, CheckCircle, Upload } from 'lucide-react';
import { toast } from 'sonner';

const Campaigns = () => {
  const navigate = useNavigate();
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const campaigns = {
    active: [
      {
        id: 1,
        name: 'Summer Fashion Collection 2024',
        brand: 'StyleHub',
        status: 'in_progress',
        progress: 75,
        deadline: '5 days left',
        reward: '$500',
        submitted: 3,
        required: 4,
      },
      {
        id: 2,
        name: 'Fitness App Launch Campaign',
        brand: 'FitLife',
        status: 'in_progress',
        progress: 40,
        deadline: '12 days left',
        reward: '$350',
        submitted: 2,
        required: 5,
      },
    ],
    completed: [
      {
        id: 3,
        name: 'Spring Product Launch',
        brand: 'BeautyBox',
        status: 'completed',
        completedDate: '2 weeks ago',
        reward: '$450',
        rating: 5,
      },
      {
        id: 4,
        name: 'Holiday Gift Guide',
        brand: 'GiftWorld',
        status: 'completed',
        completedDate: '1 month ago',
        reward: '$600',
        rating: 4.8,
      },
    ],
    pending: [
      {
        id: 5,
        name: 'New Restaurant Opening',
        brand: 'FoodieHub',
        status: 'pending_review',
        appliedDate: '3 days ago',
        reward: '$400',
      },
    ],
  };

  const handleSubmitContent = () => {
    toast.success('Content submitted successfully!');
    setSubmitDialogOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">My Campaigns</h1>
          <p className="text-muted-foreground">
            Manage your ongoing and past collaborations
          </p>
        </div>
        <Button
          onClick={() => navigate('/explore')}
          className="gradient-primary hover:opacity-90 transition-smooth"
        >
          Find New Campaigns
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="active" className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="active" className="data-[state=active]:bg-card">
            Active ({campaigns.active.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-card">
            Completed ({campaigns.completed.length})
          </TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-card">
            Pending ({campaigns.pending.length})
          </TabsTrigger>
        </TabsList>

        {/* Active Campaigns */}
        <TabsContent value="active" className="space-y-4">
          {campaigns.active.map((campaign) => (
            <Card key={campaign.id} className="hover:shadow-md transition-smooth">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{campaign.name}</CardTitle>
                      <Badge className="bg-primary/10 text-primary border-primary">
                        Active
                      </Badge>
                    </div>
                    <CardDescription className="text-base">{campaign.brand}</CardDescription>
                  </div>
                  <Badge className="gradient-accent text-accent-foreground text-lg px-3 py-1">
                    {campaign.reward}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Content submissions: {campaign.submitted}/{campaign.required}
                      </span>
                      <span className="font-medium">{campaign.progress}%</span>
                    </div>
                    <Progress value={campaign.progress} className="h-2" />
                  </div>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{campaign.deadline}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      onClick={() => navigate(`/campaigns/${campaign.id}`)}
                    >
                      View Details
                    </Button>
                    <Button
                      onClick={() => navigate(`/campaigns/${campaign.id}/overview`)}
                      variant="outline"
                    >
                      View Submissions
                    </Button>
                    <Dialog open={submitDialogOpen && selectedCampaign?.id === campaign.id} onOpenChange={setSubmitDialogOpen}>
                      <DialogTrigger asChild>
                        <Button
                          className="gradient-primary hover:opacity-90"
                          onClick={() => setSelectedCampaign(campaign)}
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Submit Content
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Submit Content</DialogTitle>
                          <DialogDescription>
                            Upload your content for {campaign.name}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label>Content URL</Label>
                            <Input placeholder="https://instagram.com/p/..." />
                          </div>
                          <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea
                              placeholder="Brief description of your content..."
                              rows={4}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Upload Files (optional)</Label>
                            <Input type="file" multiple />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setSubmitDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button
                            className="gradient-primary hover:opacity-90"
                            onClick={handleSubmitContent}
                          >
                            Submit
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Completed Campaigns */}
        <TabsContent value="completed" className="space-y-4">
          {campaigns.completed.map((campaign) => (
            <Card key={campaign.id} className="hover:shadow-md transition-smooth">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{campaign.name}</CardTitle>
                      <Badge className="bg-success/10 text-success border-success">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Completed
                      </Badge>
                    </div>
                    <CardDescription className="text-base">{campaign.brand}</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-lg px-3 py-1">
                    {campaign.reward}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1 text-sm text-muted-foreground">
                    Completed {campaign.completedDate} • Rating: {campaign.rating}/5.0
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => navigate(`/campaigns/${campaign.id}`)}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Pending Campaigns */}
        <TabsContent value="pending" className="space-y-4">
          {campaigns.pending.map((campaign) => (
            <Card key={campaign.id} className="hover:shadow-md transition-smooth">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{campaign.name}</CardTitle>
                      <Badge variant="outline" className="border-warning text-warning">
                        Pending Review
                      </Badge>
                    </div>
                    <CardDescription className="text-base">{campaign.brand}</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-lg px-3 py-1">
                    {campaign.reward}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Applied {campaign.appliedDate}
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => navigate(`/campaigns/${campaign.id}`)}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Campaigns;