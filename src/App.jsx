import './App.css'

function App() {


  const features = [
    {
      icon: "⚡",
      title: "Zero setup — instant results",
      description: "From domain to working AI bot in ~60 seconds. No manual training or dataset uploads required."
    },
    {
      icon: "🧠",
      title: "Custom per-domain knowledge",
      description: "The bot only knows what's on your website, reducing hallucinations and ensuring accurate responses."
    },
    {
      icon: "🔌",
      title: "Flexible API integration",
      description: "Works with any platform - website, WhatsApp, Slack, CRM, mobile apps. API-first approach."
    },
    {
      icon: "📈",
      title: "Scalable infrastructure",
      description: "From one small site to thousands of queries per minute. Works on modest servers for lower costs."
    },
    {
      icon: "🎯",
      title: "Multi-use applications",
      description: "Not just support - sales, HR onboarding, FAQ automation, or internal knowledge assistants."
    }
  ]

  const workflowSteps = [
    {
      step: 1,
      title: "Input Domain",
      description: "Submit your website domain through our interface or API",
      icon: "🌐"
    },
    {
      step: 2,
      title: "Auto-Crawling",
      description: "System scans your website, extracts content, and builds knowledge base",
      icon: "🔍"
    },
    {
      step: 3,
      title: "AI Processing",
      description: "Content is transformed into vector embeddings and stored for fast semantic search",
      icon: "⚙️"
    },
    {
      step: 4,
      title: "Bot Creation",
      description: "Chatbot engine configured with LLM, connected to vector database",
      icon: "🤖"
    },
    {
      step: 5,
      title: "API Delivery",
      description: "Secure API endpoint generated with user token - ready to use",
      icon: "🔑"
    },
    {
      step: 6,
      title: "Integration",
      description: "Plug into website, WhatsApp, Slack, CRM, or mobile apps",
      icon: "🔗"
    }
  ]

  const integrations = [
    { name: "Website", icon: "🌐", color: "#3b82f6" },
    { name: "WhatsApp", icon: "💬", color: "#25D366" },
    { name: "Facebook", icon: "📘", color: "#1877F2" },
    { name: "Slack", icon: "💼", color: "#4A154B" },
    { name: "Shopify", icon: "🛍️", color: "#96BF48" },
    { name: "WordPress", icon: "📝", color: "#21759B" },
    { name: "LiveChat", icon: "💬", color: "#00A0D1" },
    { name: "Zendesk", icon: "🎫", color: "#17494D" }
  ]

  const useCases = [
    {
      title: "E-commerce",
      description: "Automated support on shipping, returns, product details",
      icon: "🛒"
    },
    {
      title: "SaaS Companies",
      description: "Technical support for features, onboarding help",
      icon: "💻"
    },
    {
      title: "Agencies",
      description: "Offer bots to dozens of client websites without manual setup",
      icon: "🏢"
    },
    {
      title: "Enterprises",
      description: "Internal HR / IT bots based on company intranet sites",
      icon: "🏭"
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      avatar: "👩‍💼",
      content: "FlowChat is like 'Zapier for bots' - give it a domain, and it instantly creates a ready-to-use AI assistant that speaks our business's language."
    },
    {
      name: "Mike Chen",
      role: "Head of Support, DataFlow",
      avatar: "👨‍💻",
      content: "From domain to bot in 60 seconds. We've deployed bots for 20+ client websites without any manual setup. Incredible efficiency."
    },
    {
      name: "Alex Rodriguez",
      role: "Marketing Director, CloudScale",
      avatar: "👨‍🔧",
      content: "The API-first approach is brilliant. We can connect our bot anywhere - website, WhatsApp, Slack. One bot, unlimited platforms."
    }
  ]

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-left">
            <div className="logo">FlowChat</div>
            <nav className="nav">
              <div className="nav-dropdown">
                <span className="nav-link">Product</span>
                <div className="dropdown-content">
                  <a href="#features">Features</a>
                  <a href="#benefits">Benefits</a>
                  <a href="#workflow">How It Works</a>
                  <a href="#api">API & Developers</a>
                </div>
              </div>
              <div className="nav-dropdown">
                <span className="nav-link">Solutions</span>
                <div className="dropdown-content">
                  <a href="#ecommerce">E-commerce</a>
                  <a href="#saas">SaaS</a>
                  <a href="#agencies">Agencies</a>
                  <a href="#enterprise">Enterprise</a>
                </div>
              </div>
              <a href="#integrations" className="nav-link">Integrations</a>
              <a href="#pricing" className="nav-link">Pricing</a>
              <a href="#resources" className="nav-link">Resources</a>
            </nav>
          </div>
          <div className="header-right">
            <a href="#login" className="login-link">Log in</a>
            <button className="cta-button">Sign up free</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                From domain to AI bot in 60 seconds
              </h1>
              <p className="hero-subtitle">
                FlowChat is the <strong>zero-setup AI bot generator</strong>. Give us a domain, get a ready-to-use API. 
                No manual training, no dataset uploads - just instant AI assistants that speak your business's language.
              </p>
              
              <div className="hero-demo-text">
                <p className="demo-description">
                  Simply provide your website domain and FlowChat automatically:
                </p>
                <ul className="demo-steps">
                  <li>🔍 Crawls your website content</li>
                  <li>🧠 Builds AI knowledge base</li>
                  <li>⚡ Generates ready-to-use API</li>
                  <li>🔗 Connects to any platform</li>
                </ul>
              </div>

              <div className="hero-actions">
                <button className="cta-button large">Start Free Trial</button>
                <div className="trial-note">Free 14-day trial • No credit card required</div>
              </div>
            </div>
            
            <div className="hero-demo">
              <div className="demo-container">
                <div className="demo-header">
                  <div className="demo-avatar">👩</div>
                  <div className="demo-info">
                    <div className="demo-name">Customer</div>
                    <div className="demo-status">Live Chat</div>
                  </div>
                </div>
                <div className="demo-messages">
                  <div className="message customer">
                    <div className="message-avatar">👩</div>
                    <div className="message-content">What are your delivery options?</div>
                  </div>
                  <div className="message bot">
                    <div className="message-avatar">🤖</div>
                    <div className="message-content">We offer standard delivery (3-5 days) for $5.99 and express delivery (1-2 days) for $12.99. Free shipping on orders over $50!</div>
                  </div>
                  <div className="message customer">
                    <div className="message-avatar">👩</div>
                    <div className="message-content">Perfect, thanks!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-grid">
        <div className="container">
          <div className="features-list">
            {features.map((feature, index) => (
              <div key={index} className="feature-item">
                <div className="feature-icon">{feature.icon}</div>
                <div className="feature-text">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="workflow">
        <div className="container">
          <h2 className="section-title">How FlowChat Works</h2>
          <p className="section-subtitle">
            From domain to working AI bot in 6 simple steps - completely automated
          </p>
          
          <div className="workflow-steps">
            {workflowSteps.map((step, index) => (
              <div key={index} className="workflow-step">
                <div className="step-number">{step.step}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Demo Section */}
      <section className="api-demo">
        <div className="container">
          <div className="api-content">
            <div className="api-text">
              <h2 className="api-title">Ready-to-use API in 60 seconds</h2>
              <p className="api-subtitle">
                Get a secure API endpoint that works with any platform. 
                No complex setup, no manual training - just instant AI responses.
              </p>
              
              <div className="api-features">
                <div className="api-feature">
                  <span className="check">✓</span>
                  <span>Simple POST endpoint: xchatback123.xyz/flow</span>
                </div>
                <div className="api-feature">
                  <span className="check">✓</span>
                  <span>Secure user tokens for authentication</span>
                </div>
                <div className="api-feature">
                  <span className="check">✓</span>
                  <span>Works with Python, JavaScript, PHP, and more</span>
                </div>
                <div className="api-feature">
                  <span className="check">✓</span>
                  <span>Instant JSON responses with AI answers</span>
                </div>
              </div>
            </div>
            
            <div className="api-code">
              <div className="code-header">
                <div className="code-title">API Example</div>
                <div className="code-subtitle">Simple integration in any language</div>
              </div>
              <div className="code-content">
                <pre className="code-snippet">
{`import requests

url = "https://xchatback123.xyz/flow"
payload = {
    "question": "Your question here",
    "usertoken": "xxxxxxxxx"
}
response = requests.post(url, json=payload)
print(response.json())`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="use-cases">
        <div className="container">
          <h2 className="section-title">Perfect for Every Business</h2>
          <p className="section-subtitle">
            From e-commerce to enterprise - FlowChat adapts to your needs
          </p>
          
          <div className="use-cases-grid">
            {useCases.map((useCase, index) => (
              <div key={index} className="use-case-card">
                <div className="use-case-icon">{useCase.icon}</div>
                <h3 className="use-case-title">{useCase.title}</h3>
                <p className="use-case-description">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="integrations">
        <div className="container">
          <h2 className="section-title">Connect anywhere with one API</h2>
          <p className="section-subtitle">
            Your AI bot works on any platform - website, WhatsApp, Slack, CRM, or mobile apps
          </p>
          
          <div className="integrations-grid">
            {integrations.map((integration, index) => (
              <div key={index} className="integration-card">
                <div className="integration-icon" style={{ color: integration.color }}>
                  {integration.icon}
                </div>
                <div className="integration-name">{integration.name}</div>
              </div>
            ))}
          </div>
          
          <div className="cta-section">
            <button className="cta-button large">Start Free Trial</button>
          </div>
      </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pricing">
        <div className="container">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
          
          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="plan-name">Starter</div>
              <div className="plan-price">
                <span className="price">$49</span>
                <span className="period">/month</span>
              </div>
              <div className="plan-features">
                <div className="feature">✅ 1 domain</div>
                <div className="feature">✅ 1K queries/month</div>
                <div className="feature">✅ Basic integrations</div>
                <div className="feature">✅ Email support</div>
              </div>
              <button className="plan-button">Get Started</button>
            </div>
            
            <div className="pricing-card featured">
              <div className="plan-badge">Most Popular</div>
              <div className="plan-name">Pro</div>
              <div className="plan-price">
                <span className="price">$99</span>
                <span className="period">/month</span>
              </div>
              <div className="plan-features">
                <div className="feature">✅ 5 domains</div>
                <div className="feature">✅ 10K queries/month</div>
                <div className="feature">✅ All integrations</div>
                <div className="feature">✅ Priority support</div>
                <div className="feature">✅ Analytics dashboard</div>
              </div>
              <button className="plan-button">Get Started</button>
            </div>
            
            <div className="pricing-card">
              <div className="plan-name">Enterprise</div>
              <div className="plan-price">
                <span className="price">Custom</span>
              </div>
              <div className="plan-features">
                <div className="feature">✅ Unlimited domains</div>
                <div className="feature">✅ Unlimited queries</div>
                <div className="feature">✅ Custom integrations</div>
                <div className="feature">✅ 24/7 support</div>
                <div className="feature">✅ SLA guarantee</div>
                <div className="feature">✅ White-label option</div>
              </div>
              <button className="plan-button">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">Trusted by growing businesses</h2>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  <p>"{testimonial.content}"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.avatar}</div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to automate your customer service?</h2>
            <p className="cta-subtitle">
              Join thousands of companies using FlowChat to provide instant, intelligent support.
            </p>
            <button className="cta-button large">Start your free trial</button>
            <div className="cta-note">Free 14-day trial • No credit card required</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Product</h4>
              <ul>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#workflow">How It Works</a></li>
                <li><a href="#api">API & Developers</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Solutions</h4>
              <ul>
                <li><a href="#ecommerce">E-commerce</a></li>
                <li><a href="#saas">SaaS</a></li>
                <li><a href="#agencies">Agencies</a></li>
                <li><a href="#enterprise">Enterprise</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Integrations</h4>
              <ul>
                <li><a href="#website">Website</a></li>
                <li><a href="#whatsapp">WhatsApp</a></li>
                <li><a href="#facebook">Facebook</a></li>
                <li><a href="#slack">Slack</a></li>
                <li><a href="#shopify">Shopify</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Resources</h4>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#api">API Reference</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#academy">FlowChat Academy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-logo">FlowChat</div>
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App