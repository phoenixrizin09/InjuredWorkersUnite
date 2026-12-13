import { useState } from 'react';
import Link from 'next/link';
import Header from '../components/Header';

export default function TheEye() {
  const [activeScope, setActiveScope] = useState('provincial');
  const [activeCategory, setActiveCategory] = useState('all');
  const [insights, setInsights] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [expandedCapability, setExpandedCapability] = useState(null);
  const [actionLog, setActionLog] = useState([]);

  const scopes = [
    { id: 'injured-workers', name: 'Injured Workers', icon: '🩹' },
    { id: 'disability-advocates', name: 'Disability Advocates', icon: '♿' },
    { id: 'seniors', name: 'Seniors', icon: '👵' },
    { id: 'creative-resistance', name: 'Creative Resistance', icon: '🎨' }
  ];

  const categories = [
    { id: 'all', name: 'All Activity', icon: '👁️' },
    { id: 'flywheels', name: 'Flywheels', icon: '🌀' },
    { id: 'exposures', name: 'Exposures', icon: '⚠️' },
    { id: 'accountability', name: 'Accountability', icon: '⚖️' },
    { id: 'accessibility', name: 'Accessibility', icon: '♿' },
    { id: 'accommodations', name: 'Accommodations', icon: '🛋️' },
    { id: 'social-justice', name: 'Social Justice', icon: '✊' }
  ];

  const capabilities = [
    {
      title: 'Corporate Pattern Tracking',
      description: 'Monitors corporate behaviors, policy changes, and systemic patterns across industries',
      icon: '📊',
      status: 'active',
      examples: ['Board meeting transcripts analysis', 'Lobbyist payment tracking', 'Executive compensation vs worker injury rates']
    },
    {
      title: 'Systemic Abuse Detection',
      description: 'Identifies patterns of institutional abuse, discrimination, and rights violations',
      icon: '🚨',
      status: 'active',
      examples: ['Claim denial clustering', 'Demographic discrimination patterns', 'Retaliation tracking']
    },
    {
      title: 'Policy Change Prediction',
      description: 'Forecasts incoming legislation and policy shifts that affect vulnerable populations',
      icon: '🔮',
      status: 'active',
      examples: ['Legislative language analysis', 'Think tank report monitoring', 'Political donation correlation']
    },
    {
      title: 'Campaign Auto-Generation',
      description: 'Creates targeted activism campaigns based on identified systemic issues',
      icon: '⚡',
      status: 'active',
      examples: ['Social media strategy packages', 'Media contact lists', 'Viral content templates']
    },
    {
      title: 'Strike-First Advocacy',
      description: 'Provides preemptive strategies to counter systemic threats before they materialize',
      icon: '🛡️',
      status: 'active',
      examples: ['Coalition building roadmaps', 'Counter-narrative frameworks', 'Legal challenge preparation']
    },
    {
      title: 'Pattern Exposure',
      description: 'Reveals hidden connections and systemic patterns invisible to conventional analysis',
      icon: '🔍',
      status: 'active',
      examples: ['Shell company networks', 'Revolving door tracking', 'Policy co-authorship patterns']
    },
    {
      title: 'Accountability Automation',
      description: 'Auto-generates FOI requests, complaints, and legal documentation against bad actors',
      icon: '⚖️',
      status: 'active',
      examples: ['FOI template generation', 'Ombudsman complaint filing', 'Class action detection']
    },
    {
      title: 'Power Mapping',
      description: 'Visual networks showing who has power, who influences whom, and where pressure points exist',
      icon: '🕸️',
      status: 'active',
      examples: ['Decision-maker hierarchy', 'Funding source trails', 'Political influence maps']
    },
    {
      title: 'Evidence Weaponization',
      description: 'Transforms raw data into court-ready evidence packages and media-ready exposés',
      icon: '💣',
      status: 'active',
      examples: ['Statistical analysis reports', 'Timeline reconstructions', 'Witness coordination']
    },
    {
      title: 'Reputation Warfare',
      description: 'Strategic targeting of corporate/political reputations through truth-based campaigns',
      icon: '🎯',
      status: 'active',
      examples: ['Stock price vulnerability analysis', 'Brand damage scenarios', 'Boycott orchestration']
    },
    {
      title: 'Solidarity Networking',
      description: 'Auto-connects similar cases across jurisdictions to build critical mass for action',
      icon: '🤝',
      status: 'active',
      examples: ['Case similarity matching', 'Cross-border coalition building', 'Resource pooling']
    },
    {
      title: 'Direct Action Toolkit',
      description: 'Generates protest strategies, civil disobedience plans, and public pressure tactics',
      icon: '✊',
      status: 'active',
      examples: ['Occupation strategy guides', 'Media stunt planning', 'Symbolic action design']
    }
  ];

  const mockInsights = {
    'injured-workers': [
      {
        severity: 'critical',
        category: 'exposures',
        title: 'WSIB Claim Denial Spike Detected',
        description: '47% increase in chronic condition denials over 6 months. Pattern correlates with new adjudicator training program. 847 affected workers identified across 3mpwrapp injured worker user base.',
        action: 'Deploy FOI request package for adjudicator contracts, generate media exposé template, alert class action coalition.',
        timestamp: '2 hours ago',
        actionButtons: ['Launch FOI Blitz', 'Notify Affected Workers', 'Generate Media Kit', 'Start Petition']
      },
      {
        severity: 'high',
        category: 'accountability',
        title: 'Employer Retaliation Network',
        description: '127 employers sharing "problem employee" lists including injured workers who filed claims. RICO-adjacent conspiracy detected across Ontario workplaces.',
        action: 'Class action framework ready, labour board complaints generated, RCMP criminal complaint drafted.',
        timestamp: '8 hours ago',
        actionButtons: ['Launch Class Action', 'Criminal Referral', 'Media Bombshell']
      }
    ],
    'disability-advocates': [
      {
        severity: 'critical',
        category: 'accessibility',
        title: 'ODSP Adjudicator Conflict of Interest',
        description: '23 ODSP decision-makers cross-referenced with corporate board positions at companies that benefit from benefit denials. 6 have direct financial conflicts.',
        action: 'Conflict disclosure violations documented, Ethics Commissioner complaint drafted, journalist contact list prepared.',
        timestamp: '3 hours ago',
        actionButtons: ['File Ethics Complaint', 'Alert Media', 'Public Shaming Campaign']
      },
      {
        severity: 'warning',
        category: 'flywheels',
        title: 'ODSP Policy Change Incoming',
        description: 'Legislative signals indicate stricter eligibility criteria in Q1 2027. Identical language detected in 3 provinces — coordinated think tank strategy confirmed.',
        action: 'Preemptive coalition building with 12 disability orgs, pre-written op-eds for 40 media outlets ready.',
        timestamp: '5 hours ago',
        actionButtons: ['Launch Coalition', 'Deploy Counter-Narrative', 'Book Media Blitz']
      }
    ],
    seniors: [
      {
        severity: 'high',
        category: 'accessibility',
        title: 'Elder Care Accessibility Gaps',
        description: 'Seniors with disabilities facing barriers in long-term care facilities. Accessibility audits show 60% non-compliance with AODA standards.',
        action: 'Accessibility complaint templates ready, coalition with seniors advocacy groups forming.',
        timestamp: '1 day ago',
        actionButtons: ['File Accessibility Complaint', 'Build Coalition', 'Media Alert']
      },
      {
        severity: 'warning',
        category: 'accountability',
        title: 'Pension Fund Erosion',
        description: 'Pension benefits losing purchasing power to inflation. Seniors on fixed incomes disproportionately affected.',
        action: 'Pension indexation campaign template ready, MP target list with vulnerability scores prepared.',
        timestamp: '2 days ago',
        actionButtons: ['Launch Campaign', 'Target MPs', 'Economic Pressure']
      }
    ],
    'creative-resistance': [
      {
        severity: 'info',
        category: 'flywheels',
        title: 'Meme Gallery Growth',
        description: 'Personal meme library expanding across all 3mpwrapp user bases. Creative resistance content being shared on social media, driving awareness and engagement.',
        action: 'Continue creating and sharing memes. Track engagement metrics. Build meme template library for advocates.',
        timestamp: '1 hour ago',
        actionButtons: ['Create New Meme', 'Share Gallery', 'Build Template Library']
      },
      {
        severity: 'info',
        category: 'flywheels',
        title: '3mpwrapp User Base Expansion',
        description: 'Uns1L3nc3d Phoenix Rizin now connects to all 3mpwrapp user bases — injured workers, disability advocates, seniors, and creative resistance. Flywheel momentum building.',
        action: 'Continue cross-linking all pages to 3mpwrapp. Add new user base content as it emerges.',
        timestamp: 'today',
        actionButtons: ['Add Content', 'Cross-Link Pages', 'Track Metrics']
      }
    ]
  };

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setInsights(mockInsights[activeScope] || []);
      setIsScanning(false);
    }, 2000);
  };

  const handleAction = (actionType, insightTitle) => {
    const timestamp = new Date().toLocaleTimeString();
    setActionLog(prev => [{
      action: actionType,
      target: insightTitle,
      time: timestamp,
      status: 'deployed'
    }, ...prev.slice(0, 9)]);
    
    // Visual feedback
    alert(`🚀 ACTION DEPLOYED: ${actionType}\n\nTarget: ${insightTitle}\n\nStatus: In Progress\n\nThe Eye is watching...`);
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: '#ff4444',
      high: '#ff8844',
      warning: '#ffcc44',
      info: '#44ccff'
    };
    return colors[severity] || colors.info;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#e0f7fa',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem'
    }}>
      <Header active="/the-eye" />
      {/* Header */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        marginBottom: '3rem'
      }} id="main-content">
        <Link href="/" style={{
          display: 'inline-block',
          color: '#888',
          textDecoration: 'none',
          marginBottom: '1rem',
          fontSize: '0.9rem'
        }}>
          ← Back to Home
        </Link>
        
        <div style={{
          textAlign: 'center',
          marginBottom: '2rem',
          position: 'relative'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '0.5rem',
            animation: 'pulse 3s infinite'
          }}>
            👁️
          </div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '900',
            marginBottom: '0.5rem',
            background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            👁️ The Eye
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#888',
            marginBottom: '0.5rem'
          }}>
            3mpwrapp Daily Watch • All User Bases
          </p>
          <p style={{
            fontSize: '0.9rem',
            color: '#666',
            fontStyle: 'italic'
          }}>
            Overseeing injustices · corruption · lack of accountability · accessibility · accommodations · social justice
          </p>
        </div>

        {/* Scope Selector */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          {scopes.map(scope => (
            <button
              key={scope.id}
              onClick={() => setActiveScope(scope.id)}
              style={{
                padding: '0.75rem 1.5rem',
                background: activeScope === scope.id 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'rgba(255,255,255,0.05)',
                border: `2px solid ${activeScope === scope.id ? '#667eea' : '#333'}`,
                borderRadius: '25px',
                color: 'white',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontWeight: activeScope === scope.id ? 'bold' : 'normal'
              }}
            >
              {scope.icon} {scope.name}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '0.5rem 1rem',
                background: activeCategory === cat.id 
                  ? 'rgba(79, 172, 254, 0.2)'
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${activeCategory === cat.id ? '#4facfe' : '#444'}`,
                borderRadius: '20px',
                color: activeCategory === cat.id ? '#4facfe' : '#888',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Scan Button */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <button
            onClick={handleScan}
            disabled={isScanning}
            style={{
              padding: '1rem 3rem',
              background: isScanning 
                ? 'rgba(100,100,100,0.3)'
                : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              border: 'none',
              borderRadius: '50px',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: isScanning ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              boxShadow: isScanning ? 'none' : '0 0 20px rgba(79, 172, 254, 0.5)',
              marginRight: '1rem'
            }}
          >
            {isScanning ? '🔄 Scanning...' : '🔍 Initiate Deep Scan'}
          </button>
          
          <Link href="/target-acquisition" style={{
            display: 'inline-block',
            padding: '1rem 3rem',
            background: 'linear-gradient(135deg, #ff4444 0%, #cc0000 100%)',
            border: 'none',
            borderRadius: '50px',
            color: 'white',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            textDecoration: 'none',
            transition: 'all 0.3s',
            boxShadow: '0 0 20px rgba(255, 68, 68, 0.5)'
          }}>
            🎯 Target Acquisition
          </Link>
        </div>
      </div>

      {/* Action Log */}
      {actionLog.length > 0 && (
        <div style={{
          maxWidth: '1400px',
          margin: '3rem auto',
          padding: '1.5rem',
          background: 'rgba(255, 68, 68, 0.1)',
          border: '2px solid #ff4444',
          borderRadius: '15px'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            color: '#ff4444',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span style={{ animation: 'pulse 1s infinite' }}>🎯</span>
            ACTIVE OPERATIONS LOG
          </h2>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            {actionLog.map((log, idx) => (
              <div
                key={idx}
                style={{
                  padding: '0.75rem',
                  background: 'rgba(0,0,0,0.3)',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.9rem'
                }}
              >
                <span>
                  <strong style={{ color: '#ff4444' }}>{log.action}</strong>
                  <span style={{ color: '#888' }}> → {log.target}</span>
                </span>
                <span style={{ color: '#666', fontSize: '0.8rem' }}>{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {/* Capabilities Panel */}
        <div style={{
          gridColumn: insights.length > 0 ? 'auto' : '1 / -1'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            marginBottom: '1.5rem',
            color: '#4facfe'
          }}>
            ⚡ Core Capabilities
          </h2>
          <div style={{
            display: 'grid',
            gap: '1rem'
          }}>
            {capabilities.map((cap, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid #333',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onClick={() => setExpandedCapability(expandedCapability === idx ? null : idx)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(79, 172, 254, 0.1)';
                  e.currentTarget.style.borderColor = '#4facfe';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.borderColor = '#333';
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{ fontSize: '2rem' }}>{cap.icon}</span>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', flex: 1 }}>{cap.title}</h3>
                  <span style={{ color: '#666', fontSize: '1.2rem' }}>
                    {expandedCapability === idx ? '▼' : '▶'}
                  </span>
                </div>
                <p style={{
                  margin: 0,
                  color: '#888',
                  fontSize: '0.9rem',
                  lineHeight: '1.5'
                }}>
                  {cap.description}
                </p>
                
                {expandedCapability === idx && cap.examples && (
                  <div style={{
                    marginTop: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid #333'
                  }}>
                    <p style={{ color: '#4facfe', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                      TACTICAL EXAMPLES:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#aaa', fontSize: '0.85rem' }}>
                      {cap.examples.map((ex, i) => (
                        <li key={i} style={{ marginBottom: '0.25rem' }}>{ex}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div style={{
                  marginTop: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{
                    display: 'inline-block',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#44ff88',
                    animation: 'pulse 2s infinite'
                  }}></span>
                  <span style={{ fontSize: '0.8rem', color: '#44ff88' }}>
                    {cap.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights Panel */}
        {insights.length > 0 && (
          <div style={{
            gridColumn: 'span 2'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              marginBottom: '1.5rem',
              color: '#4facfe'
            }}>
              🎯 Active Insights - {scopes.find(s => s.id === activeScope)?.name}
            </h2>
            <div style={{
              display: 'grid',
              gap: '1.5rem'
            }}>
              {insights.map((insight, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `2px solid ${getSeverityColor(insight.severity)}`,
                    borderRadius: '15px',
                    padding: '1.5rem',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: getSeverityColor(insight.severity)
                  }}></div>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        background: getSeverityColor(insight.severity),
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        marginBottom: '0.5rem'
                      }}>
                        {insight.severity.toUpperCase()}
                      </span>
                      <h3 style={{
                        margin: '0.5rem 0',
                        fontSize: '1.3rem'
                      }}>
                        {insight.title}
                      </h3>
                    </div>
                    <span style={{
                      fontSize: '0.8rem',
                      color: '#666'
                    }}>
                      {insight.timestamp}
                    </span>
                  </div>
                  
                  <p style={{
                    margin: '1rem 0',
                    color: '#ccc',
                    lineHeight: '1.6'
                  }}>
                    {insight.description}
                  </p>
                  
                  <div style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    background: 'rgba(79, 172, 254, 0.1)',
                    borderRadius: '10px',
                    borderLeft: '3px solid #4facfe'
                  }}>
                    <strong style={{ color: '#4facfe' }}>⚡ Recommended Action:</strong>
                    <p style={{ margin: '0.5rem 0', color: '#ccc' }}>
                      {insight.action}
                    </p>
                    
                    {insight.actionButtons && (
                      <div style={{
                        display: 'flex',
                        gap: '0.5rem',
                        flexWrap: 'wrap',
                        marginTop: '1rem'
                      }}>
                        {insight.actionButtons.map((btnText, btnIdx) => (
                          <button
                            key={btnIdx}
                            onClick={() => handleAction(btnText, insight.title)}
                            style={{
                              padding: '0.5rem 1rem',
                              background: 'linear-gradient(135deg, #ff4444 0%, #cc0000 100%)',
                              border: 'none',
                              borderRadius: '20px',
                              color: 'white',
                              fontSize: '0.8rem',
                              fontWeight: 'bold',
                              cursor: 'pointer',
                              transition: 'all 0.3s',
                              boxShadow: '0 2px 8px rgba(255, 68, 68, 0.3)'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.05)';
                              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 68, 68, 0.5)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                              e.currentTarget.style.boxShadow = '0 2px 8px rgba(255, 68, 68, 0.3)';
                            }}
                          >
                            🚀 {btnText}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}
