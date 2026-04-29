import { motion } from 'motion/react';
import { Building2, Users, BarChart3, FileText, Globe, Shield, Zap, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';

export function Partners() {
  const benefits = [
    {
      icon: BarChart3,
      title: 'Measurable Impact',
      description: 'Track your organization\'s environmental contribution with real-time analytics and comprehensive reporting.'
    },
    {
      icon: Shield,
      title: 'Transparent Accountability',
      description: 'Every tree is verified and recorded in our permanent ledger, ensuring authentic ESG reporting.'
    },
    {
      icon: Users,
      title: 'Employee Engagement',
      description: 'Unite your team around a shared environmental mission with personalized participation tracking.'
    },
    {
      icon: FileText,
      title: 'Branded Reports',
      description: 'Receive customized impact reports with your organization\'s branding for stakeholder communications.'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Plant trees in multiple regions aligned with your company\'s global presence and values.'
    },
    {
      icon: Zap,
      title: 'Easy Integration',
      description: 'Seamlessly incorporate tree planting into your existing sustainability programs and initiatives.'
    }
  ];

  const useCases = [
    {
      title: 'Carbon Offset Programs',
      description: 'Directly offset your organization\'s carbon footprint with verified tree planting',
      icon: Wind
    },
    {
      title: 'Team Building Events',
      description: 'Create meaningful team experiences while making a positive environmental impact',
      icon: Users
    },
    {
      title: 'Customer Engagement',
      description: 'Plant a tree for every purchase or milestone, creating emotional connections with customers',
      icon: Heart
    },
    {
      title: 'ESG Reporting',
      description: 'Meet sustainability goals with transparent, auditable environmental contributions',
      icon: FileText
    }
  ];

  const packages = [
    {
      name: 'Starter',
      trees: '100 trees',
      price: 'Custom pricing',
      features: [
        'Permanent ledger entries',
        'Basic impact dashboard',
        'Quarterly reports',
        'Email support'
      ]
    },
    {
      name: 'Growth',
      trees: '500 trees',
      price: 'Custom pricing',
      features: [
        'Everything in Starter',
        'Branded impact reports',
        'Employee participation tracking',
        'Monthly reports',
        'Dedicated account manager'
      ],
      featured: true
    },
    {
      name: 'Enterprise',
      trees: '2,000+ trees',
      price: 'Custom pricing',
      features: [
        'Everything in Growth',
        'Custom integration options',
        'White-label solutions',
        'Real-time analytics',
        'Priority support',
        'Custom reporting frequency'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-to-b from-secondary/30 to-transparent py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Building2 className="w-5 h-5" />
              <span className="text-sm font-semibold">For Organizations</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Corporate Sustainability Made Real
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Transform your environmental commitment into tangible, verifiable impact. Perfect for ESG initiatives, team building, and customer engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">Schedule a Demo</Button>
              <Button variant="outline" size="lg">Download Brochure</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Organizations Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by companies worldwide for authentic environmental action
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="bg-card p-8 rounded-2xl shadow-sm border border-border hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Use Cases</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Flexible solutions for every organizational need
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Carbon Offset Programs', description: 'Directly offset your organization\'s carbon footprint with verified tree planting', icon: Wind },
              { title: 'Team Building Events', description: 'Create meaningful team experiences while making a positive environmental impact', icon: Users },
              { title: 'Customer Engagement', description: 'Plant a tree for every purchase or milestone, creating emotional connections', icon: CheckCircle2 },
              { title: 'ESG Reporting', description: 'Meet sustainability goals with transparent, auditable environmental contributions', icon: FileText }
            ].map((useCase, index) => (
              <motion.div
                key={useCase.title}
                className="bg-card p-8 rounded-2xl shadow-sm border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <useCase.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{useCase.title}</h3>
                    <p className="text-muted-foreground">{useCase.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Choose Your Impact Level</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Flexible packages designed to scale with your organization
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                className={`rounded-2xl p-8 ${
                  pkg.featured
                    ? 'bg-primary text-primary-foreground shadow-2xl scale-105'
                    : 'bg-card border border-border shadow-sm'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                {pkg.featured && (
                  <div className="inline-block bg-primary-foreground/20 text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${pkg.featured ? 'text-primary-foreground' : 'text-foreground'}`}>
                  {pkg.name}
                </h3>
                <div className={`text-lg mb-4 ${pkg.featured ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {pkg.trees}
                </div>
                <div className={`text-3xl font-bold mb-6 ${pkg.featured ? 'text-primary-foreground' : 'text-foreground'}`}>
                  {pkg.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${pkg.featured ? 'text-primary-foreground' : 'text-primary'}`} />
                      <span className={pkg.featured ? 'text-primary-foreground/90' : 'text-muted-foreground'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={pkg.featured ? 'secondary' : 'outline'}
                  className={`w-full ${pkg.featured ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90' : ''}`}
                >
                  Contact Sales
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Make an Impact?</h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join forward-thinking organizations creating measurable environmental change. Let's discuss how we can support your sustainability goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Schedule a Demo
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function Wind({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
    </svg>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}
