import { ArrowDown, ArrowUpRight, Box, Check, CircleDot, Cloud, Code2, Container, GitBranch, Server } from 'lucide-react'

const stages = [
  { label: 'Code', icon: Code2 },
  { label: 'AWS CodePipeline', icon: GitBranch },
  { label: 'Docker Build', icon: Container },
  { label: 'Amazon ECR', icon: Box },
  { label: 'Amazon ECS', icon: Server },
  { label: 'Live', icon: Cloud },
]

const technologies = [
  { name: 'React', detail: 'UI foundation', icon: Code2 },
  { name: 'Docker', detail: 'Containerized builds', icon: Container },
  { name: 'AWS CodePipeline', detail: 'Continuous delivery', icon: GitBranch },
  { name: 'Amazon ECR', detail: 'Private image registry', icon: Box },
  { name: 'Amazon ECS', detail: 'Cloud runtime', icon: Cloud },
]

const deploymentDetails = [
  ['Environment', 'Production'],
  ['Deployment', 'Automated'],
  ['Container', 'Docker'],
  ['Registry', 'Amazon ECR'],
  ['Status', 'Running'],
]

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  )
}

export default function Page() {
  return (
    <main>
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="AWSFlow home"><BrandMark /><span>AWS<span className="brand-accent">Flow</span></span></a>
        <div className="nav-links"><a href="#workflow">Workflow</a><a href="#stack">Stack</a><a href="#deployment">Deployment</a></div>
        <a className="nav-version" href="#version">v1.0.0 <ArrowUpRight size={14} /></a>
      </nav>

      <section id="top" className="hero container">
        <div className="hero-copy">
          <div className="status-pill"><span className="pulse-dot" /> Pipeline Status: Ready</div>
          <p className="hero-kicker">AWSFLOW / CI-CD LEARNING PROJECT</p>
          <h1>Ship with confidence.<br /><span>Deploy on AWS.</span></h1>
          <p className="hero-description">A living demonstration of automated deployment with AWS CodePipeline, Docker, Amazon ECR, and Amazon ECS.</p>
          <div className="hero-actions"><a className="button button-primary" href="#workflow">View Pipeline <ArrowDown size={16} /></a><a className="text-link" href="#deployment">Explore deployment <ArrowUpRight size={15} /></a></div>
        </div>
        <div className="hero-visual" aria-label="Pipeline is running">
          <div className="orbital orbital-one" /><div className="orbital orbital-two" />
          <div className="aws-orb"><BrandMark /></div>
          <div className="orbit-label orbit-label-top"><CircleDot size={13} /> build passing</div>
          <div className="orbit-label orbit-label-bottom"><Check size={13} /> live on AWS</div>
        </div>
      </section>

      <section id="workflow" className="workflow-section container">
        <SectionHeading eyebrow="01 / THE FLOW" title="From commit to cloud" description="Every change follows the same clear path from source code to a live production container." />
        <div className="pipeline" aria-label="CI/CD workflow stages">
          {stages.map((stage, index) => { const Icon = stage.icon; return <div className="pipeline-stage" key={stage.label}><div className="stage-icon"><Icon size={20} /></div><span>{stage.label}</span>{index < stages.length - 1 ? <div className="stage-line" aria-hidden="true" /> : null}</div> })}
        </div>
      </section>

      <section id="stack" className="stack-section container">
        <SectionHeading eyebrow="02 / THE STACK" title="Built on the right tools" />
        <div className="tech-grid">{technologies.map(({ name, detail, icon: Icon }) => <article className="tech-card" key={name}><div className="tech-icon"><Icon size={19} /></div><div><h3>{name}</h3><p>{detail}</p></div><ArrowUpRight className="card-arrow" size={16} /></article>)}</div>
      </section>

      <section id="deployment" className="deployment-section container">
        <div className="deployment-panel"><div className="deployment-intro"><p className="eyebrow">03 / DEPLOYMENT</p><h2>Production, <span>without the friction.</span></h2><p>Infrastructure stays predictable so the team can focus on shipping. This environment is continuously built, packaged, and released by AWS CodePipeline.</p><div className="running-state"><span className="pulse-dot" /> All systems operational</div></div><div className="detail-list">{deploymentDetails.map(([label, value]) => <div className="detail-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div>
      </section>

      <section id="version" className="version-section container"><div className="version-card"><span>APPLICATION VERSION</span><strong>v1.0.0</strong><p>Update this value during CI/CD testing.</p></div><div className="version-note"><span className="line" /><p>Simple by design.<br />Ready to scale.</p></div></section>

      <footer className="footer container"><a className="brand" href="#top"><BrandMark /><span>AWS<span className="brand-accent">Flow</span></span></a><p>AWS CI/CD Learning Project</p><span className="footer-status"><span className="pulse-dot" /> Running</span></footer>
    </main>
  )
}

