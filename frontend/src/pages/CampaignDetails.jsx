import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, Calendar, DollarSign, Users, Clock, CheckCircle, Upload } from 'lucide-react';
import { toast } from 'sonner';

const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock campaign data
  const campaign = {
    id: id,
    name: 'Summer Fashion Collection 2024',
    brand: 'StyleHub',
    brandLogo: null,
    category: 'Fashion',
    description: 'We are looking for creative fashion influencers to showcase our latest summer collection. This campaign focuses on authentic styling and creative photography that resonates with our target audience of fashion-forward millennials and Gen Z.',
    reward: '$500',
    deadline: '15 days',
    applicants: 45,
    status: 'in_progress',
    progress: 75,
    bannerImage: null,
    requirements: [
      'Minimum 10,000 Instagram followers',
      'Fashion or lifestyle content focus',
      'High-quality photography skills',
      'Previous brand collaboration experience preferred',
    ],
    deliverables: [
      '3 Instagram posts featuring the summer collection',
      '5 Instagram stories throughout the campaign',
      '1 Instagram Reel showcasing styling tips',
      'Authentic captions with brand mentions',
    ],
    guidelines: [
      'Use provided brand hashtags: #StyleHubSummer #SummerVibes2024',
      'Tag @stylehub in all posts',
      'Maintain brand aesthetic and values',
      'Submit content for approval before posting',
    ],
    timeline: [
      { phase: 'Application Review', date: 'Days 1-3', status: 'completed' },
      { phase: 'Content Creation', date: 'Days 4-12', status: 'in_progress' },
      { phase: 'Review & Approval', date: 'Days 13-14', status: 'pending' },
      { phase: 'Payment Processing', date: 'Days 15-17', status: 'pending' },
    ],
  };

  const handleJoinCampaign = () => {
    toast.success('Successfully joined campaign!');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="mb-4"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      {/* Hero Banner */}
      <Card className="overflow-hidden">
        <div className="h-48 gradient-primary relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-accent/50" />
        </div>
        <CardHeader className="-mt-8 relative">
          <div className="flex items-start gap-4">
            <div className="h-16 w-16 rounded-xl bg-card border-4 border-card flex items-center justify-center gradient-primary">
              <span className="text-2xl font-bold text-primary-foreground">
                {campaign.brand.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <CardTitle className="text-3xl mb-2">{campaign.name}</CardTitle>
                  <CardDescription className="text-base flex items-center gap-2">
                    {campaign.brand}
                    <Badge variant="secondary">{campaign.category}</Badge>
                  </CardDescription>
                </div>
                <Badge className="gradient-accent text-accent-foreground text-xl px-4 py-2">
                  {campaign.reward}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>About This Campaign</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{campaign.description}</p>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {campaign.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Deliverables */}
          <Card>
            <CardHeader>
              <CardTitle>Deliverables</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {campaign.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>Brand Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {campaign.guidelines.map((guideline, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Actions & Info */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Deadline</p>
                  <p className="font-semibold">{campaign.deadline} left</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-success/10 text-success flex items-center justify-center">
                  <DollarSign className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Reward</p>
                  <p className="font-semibold text-success">{campaign.reward}</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Applicants</p>
                  <p className="font-semibold">{campaign.applicants}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress */}
          {campaign.status === 'in_progress' && (
            <Card>
              <CardHeader>
                <CardTitle>Your Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Completion</span>
                  <span className="font-medium">{campaign.progress}%</span>
                </div>
                <Progress value={campaign.progress} className="h-2" />
              </CardContent>
            </Card>
          )}

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaign.timeline.map((phase, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center ${
                          phase.status === 'completed'
                            ? 'bg-success text-success-foreground'
                            : phase.status === 'in_progress'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {phase.status === 'completed' ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <Clock className="h-4 w-4" />
                        )}
                      </div>
                      {idx < campaign.timeline.length - 1 && (
                        <div className="w-0.5 h-12 bg-border" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="font-medium">{phase.phase}</p>
                      <p className="text-sm text-muted-foreground">{phase.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardContent className="pt-6 space-y-3">
              {campaign.status === 'in_progress' ? (
                <>
                  <Button className="w-full gradient-primary hover:opacity-90">
                    <Upload className="mr-2 h-4 w-4" />
                    Submit Content
                  </Button>
                  <Button variant="outline" className="w-full">
                    Contact Brand
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    className="w-full gradient-primary hover:opacity-90"
                    onClick={handleJoinCampaign}
                  >
                    Join Campaign
                  </Button>
                  <Button variant="outline" className="w-full">
                    Save for Later
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;