import TechIcon from './TechIcon'
import './TechMarquee.css'

const MARQUEE_ITEMS = [
  'AWS EC2',
  'Docker',
  'Kubernetes',
  'Terraform',
  'Ansible',
  'GitHub Actions',
  'Jenkins',
  'Prometheus',
  'Grafana',
  'Linux',
  'Python',
  'Django',
  'React.js',
  'Node.js',
  'MongoDB',
  'Nginx',
]

export default function TechMarquee() {
  return (
    <div className="tech-marquee-wrap" aria-label="Core DevOps and Engineering Technologies">
      <div className="tech-marquee-track">
        {[0, 1].map((dup) => (
          <div className="tech-marquee-group" key={dup} aria-hidden={dup === 1}>
            {MARQUEE_ITEMS.map((item) => (
              <div className="tech-marquee-item" key={`${dup}-${item}`}>
                <TechIcon name={item} size={24} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
