'use client';

import '@/index.css';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Users,
  DollarSign,
  TrendingUp,
  Activity,
  Plus,
  Search,
  Phone,
  Mail,
  Building2,
  MoreHorizontal,
  Filter,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight,
  Briefcase,
  Target,
} from 'lucide-react';

// Types
interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'lead' | 'prospect' | 'customer' | 'churned';
  lastContact: string;
  avatar?: string;
}

interface Deal {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
  probability: number;
  closeDate: string;
  owner: string;
}

interface Activity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'task' | 'note';
  description: string;
  contact: string;
  date: string;
  completed: boolean;
}

// Mock Data
const mockContacts: Contact[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah.j@techcorp.com', phone: '+1 (555) 123-4567', company: 'TechCorp Inc.', status: 'customer', lastContact: '2024-04-08' },
  { id: '2', name: 'Michael Chen', email: 'mchen@innovate.io', phone: '+1 (555) 234-5678', company: 'Innovate.io', status: 'prospect', lastContact: '2024-04-07' },
  { id: '3', name: 'Emily Rodriguez', email: 'emily.r@growthlabs.com', phone: '+1 (555) 345-6789', company: 'GrowthLabs', status: 'lead', lastContact: '2024-04-05' },
  { id: '4', name: 'David Kim', email: 'dkim@startup.co', phone: '+1 (555) 456-7890', company: 'StartupCo', status: 'customer', lastContact: '2024-04-09' },
  { id: '5', name: 'Lisa Thompson', email: 'lisa.t@enterprise.com', phone: '+1 (555) 567-8901', company: 'Enterprise Solutions', status: 'prospect', lastContact: '2024-04-03' },
];

const mockDeals: Deal[] = [
  { id: '1', name: 'Enterprise Software License', company: 'TechCorp Inc.', value: 125000, stage: 'negotiation', probability: 75, closeDate: '2024-04-30', owner: 'Sarah Smith' },
  { id: '2', name: 'SaaS Platform Migration', company: 'Innovate.io', value: 85000, stage: 'proposal', probability: 60, closeDate: '2024-05-15', owner: 'Mike Johnson' },
  { id: '3', name: 'Consulting Project', company: 'GrowthLabs', value: 45000, stage: 'qualified', probability: 40, closeDate: '2024-05-30', owner: 'Sarah Smith' },
  { id: '4', name: 'Annual Contract Renewal', company: 'StartupCo', value: 25000, stage: 'closed-won', probability: 100, closeDate: '2024-04-01', owner: 'Emily Davis' },
  { id: '5', name: 'Custom Integration', company: 'Enterprise Solutions', value: 60000, stage: 'lead', probability: 20, closeDate: '2024-06-15', owner: 'Mike Johnson' },
  { id: '6', name: 'Training Package', company: 'TechCorp Inc.', value: 15000, stage: 'closed-lost', probability: 0, closeDate: '2024-03-28', owner: 'Sarah Smith' },
];

const mockActivities: Activity[] = [
  { id: '1', type: 'call', description: 'Initial discovery call with decision maker', contact: 'Sarah Johnson', date: '2024-04-09', completed: true },
  { id: '2', type: 'email', description: 'Sent proposal follow-up email', contact: 'Michael Chen', date: '2024-04-08', completed: true },
  { id: '3', type: 'meeting', description: 'Product demo scheduled', contact: 'Emily Rodriguez', date: '2024-04-10', completed: false },
  { id: '4', type: 'task', description: 'Prepare contract documents', contact: 'David Kim', date: '2024-04-09', completed: false },
  { id: '5', type: 'note', description: 'Discussed pricing options and timeline', contact: 'Lisa Thompson', date: '2024-04-07', completed: true },
];

// Helper functions
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    lead: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
    prospect: 'bg-amber-100 text-amber-800 hover:bg-amber-100',
    customer: 'bg-green-100 text-green-800 hover:bg-green-100',
    churned: 'bg-red-100 text-red-800 hover:bg-red-100',
    'closed-won': 'bg-green-100 text-green-800 hover:bg-green-100',
    'closed-lost': 'bg-red-100 text-red-800 hover:bg-red-100',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

const getStageColor = (stage: string) => {
  const colors: Record<string, string> = {
    lead: 'bg-slate-500',
    qualified: 'bg-blue-500',
    proposal: 'bg-amber-500',
    negotiation: 'bg-purple-500',
    'closed-won': 'bg-green-500',
    'closed-lost': 'bg-red-500',
  };
  return colors[stage] || 'bg-gray-500';
};

const getActivityIcon = (type: string) => {
  const icons: Record<string, React.ReactNode> = {
    call: <Phone className="h-4 w-4" />,
    email: <Mail className="h-4 w-4" />,
    meeting: <Calendar className="h-4 w-4" />,
    task: <CheckCircle2 className="h-4 w-4" />,
    note: <Activity className="h-4 w-4" />,
  };
  return icons[type] || <Activity className="h-4 w-4" />;
};

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Components
const MetricCard = ({ title, value, subtext, icon: Icon, trend }: any) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{subtext}</p>
      {trend && (
        <div className="flex items-center gap-1 mt-2">
          <TrendingUp className="h-3 w-3 text-green-500" />
          <span className="text-xs text-green-500">{trend}</span>
        </div>
      )}
    </CardContent>
  </Card>
);

const DealsPipeline = ({ deals }: { deals: Deal[] }) => {
  const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'closed-won'];
  const stageNames: Record<string, string> = {
    lead: 'Lead',
    qualified: 'Qualified',
    proposal: 'Proposal',
    negotiation: 'Negotiation',
    'closed-won': 'Closed Won',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Sales Pipeline</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Deal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Deal</DialogTitle>
                <DialogDescription>Create a new sales opportunity</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="deal-name">Deal Name</Label>
                  <Input id="deal-name" placeholder="Enter deal name" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Company name" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="value">Value</Label>
                  <Input id="value" type="number" placeholder="0" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stage">Stage</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      {stages.map(stage => (
                        <SelectItem key={stage} value={stage}>{stageNames[stage]}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Create Deal</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {stages.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage);
          const stageValue = stageDeals.reduce((sum, d) => sum + d.value, 0);
          return (
            <div key={stage} className="space-y-3">
              <div className={`h-1 rounded-full ${getStageColor(stage)}`} />
              <div className="flex items-center justify-between px-1">
                <span className="text-sm font-medium">{stageNames[stage]}</span>
                <Badge variant="secondary">{stageDeals.length}</Badge>
              </div>
              <div className="text-xs text-muted-foreground px-1">
                {formatCurrency(stageValue)}
              </div>
              <div className="space-y-2">
                {stageDeals.map(deal => (
                  <Card key={deal.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-3">
                      <div className="font-medium text-sm">{deal.name}</div>
                      <div className="text-xs text-muted-foreground">{deal.company}</div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-semibold">{formatCurrency(deal.value)}</span>
                        <span className="text-xs text-muted-foreground">{deal.probability}%</span>
                      </div>
                      <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {deal.closeDate}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

function App() {
  const [contacts, setContacts] = useState<Contact[]>(mockContacts);
  const [deals] = useState<Deal[]>(mockDeals);
  const [activities] = useState<Activity[]>(mockActivities);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalRevenue = deals.filter(d => d.stage === 'closed-won').reduce((sum, d) => sum + d.value, 0);
  const pipelineValue = deals.filter(d => d.stage !== 'closed-won' && d.stage !== 'closed-lost').reduce((sum, d) => sum + d.value, 0);
  const winRate = Math.round((deals.filter(d => d.stage === 'closed-won').length / deals.filter(d => d.stage === 'closed-won' || d.stage === 'closed-lost').length) * 100) || 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="flex h-16 items-center px-6 gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <Target className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">CRM Pro</span>
          </div>
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contacts, deals..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Activity className="h-5 w-5" />
            </Button>
            <Avatar>
              <AvatarImage src="/avatar.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
            <TabsTrigger value="deals">Deals</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Total Revenue"
                value={formatCurrency(totalRevenue)}
                subtext="Closed deals this quarter"
                icon={DollarSign}
                trend="+12.5%"
              />
              <MetricCard
                title="Pipeline Value"
                value={formatCurrency(pipelineValue)}
                subtext="Active opportunities"
                icon={Briefcase}
              />
              <MetricCard
                title="Total Contacts"
                value={contacts.length}
                subtext="Leads & customers"
                icon={Users}
                trend="+5 new"
              />
              <MetricCard
                title="Win Rate"
                value={`${winRate}%`}
                subtext="Closed opportunities"
                icon={TrendingUp}
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Latest interactions with contacts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activities.slice(0, 4).map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3">
                        <div className={`p-2 rounded-full ${activity.completed ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm">{activity.description}</p>
                            <span className="text-xs text-muted-foreground">{activity.date}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">with {activity.contact}</p>
                        </div>
                        {!activity.completed && <Clock className="h-4 w-4 text-amber-500" />}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Deals</CardTitle>
                  <CardDescription>Highest value opportunities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {deals
                      .filter(d => d.stage !== 'closed-won' && d.stage !== 'closed-lost')
                      .sort((a, b) => b.value - a.value)
                      .slice(0, 4)
                      .map((deal) => (
                        <div key={deal.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-10 rounded-full ${getStageColor(deal.stage)}`} />
                            <div>
                              <p className="font-medium text-sm">{deal.name}</p>
                              <p className="text-xs text-muted-foreground">{deal.company}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-sm">{formatCurrency(deal.value)}</p>
                            <p className="text-xs text-muted-foreground">{deal.probability}% prob</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contacts">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Contacts</CardTitle>
                  <CardDescription>Manage your leads and customers</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Contact
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Contact</DialogTitle>
                      <DialogDescription>Create a new contact in your CRM</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="John Doe" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" placeholder="+1 (555) 000-0000" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="company">Company</Label>
                        <Input id="company" placeholder="Company name" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit">Create Contact</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Contact</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Contact</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredContacts.map((contact) => (
                      <TableRow key={contact.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={contact.avatar} />
                              <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{contact.name}</div>
                              <div className="text-sm text-muted-foreground">{contact.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            {contact.company}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(contact.status)}>
                            {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>{contact.lastContact}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deals">
            <Card>
              <CardContent className="pt-6">
                <DealsPipeline deals={deals} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activities">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Activities</CardTitle>
                  <CardDescription>Track your sales activities</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Log Activity
                </Button>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                  <div className="space-y-6">
                    {activities.map((activity, index) => (
                      <div key={activity.id} className="relative flex items-start gap-4 pl-10">
                        <div className={`absolute left-0 p-2 rounded-full border-4 border-background ${activity.completed ? 'bg-green-500' : 'bg-primary'}`}>
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 bg-muted rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{activity.type}</Badge>
                              <span className="text-sm text-muted-foreground">{activity.date}</span>
                            </div>
                            {activity.completed ? (
                              <CheckCircle2 className="h-5 w-5 text-green-500" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-amber-500" />
                            )}
                          </div>
                          <p className="font-medium">{activity.description}</p>
                          <p className="text-sm text-muted-foreground mt-1">Contact: {activity.contact}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;
