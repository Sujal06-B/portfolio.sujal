import { FaAws } from 'react-icons/fa'
import {
  SiAnsible,
  SiDjango,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGithubpages,
  SiGnubash,
  SiGrafana,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNginx,
  SiNodedotjs,
  SiPostman,
  SiPrometheus,
  SiPython,
  SiPytorch,
  SiReact,
  SiTailwindcss,
  SiTensorflow,
  SiTerraform,
} from 'react-icons/si'
import { PiTerminalWindowDuotone, PiShieldCheckDuotone } from 'react-icons/pi'

const TECH_MAP = [
  { match: 'aws', Icon: FaAws, color: '#FF9900' },
  { match: 'ec2', Icon: FaAws, color: '#FF9900' },
  { match: 's3', Icon: FaAws, color: '#FF9900' },
  { match: 'iam', Icon: FaAws, color: '#FF9900' },
  { match: 'ecr', Icon: FaAws, color: '#FF9900' },
  { match: 'route 53', Icon: FaAws, color: '#FF9900' },
  { match: 'cloudwatch', Icon: FaAws, color: '#FF9900' },
  { match: 'docker', Icon: SiDocker, color: '#2496ED' },
  { match: 'distroless', Icon: SiDocker, color: '#2496ED' },
  { match: 'multi-stage', Icon: SiDocker, color: '#2496ED' },
  { match: 'kubernetes', Icon: SiKubernetes, color: '#326CE5' },
  { match: 'deployments', Icon: SiKubernetes, color: '#326CE5' },
  { match: 'hpa', Icon: SiKubernetes, color: '#326CE5' },
  { match: 'terraform', Icon: SiTerraform, color: '#844FBA' },
  { match: 'ansible', Icon: SiAnsible, color: '#EE0000' },
  { match: 'github actions', Icon: SiGithubactions, color: '#2088FF' },
  { match: 'github pages', Icon: SiGithubpages, color: '#9CA3AF' },
  { match: 'runners', Icon: SiGithub, color: '#9CA3AF' },
  { match: 'jenkins', Icon: SiJenkins, color: '#D24939' },
  { match: 'prometheus', Icon: SiPrometheus, color: '#E6522C' },
  { match: 'promql', Icon: SiPrometheus, color: '#E6522C' },
  { match: 'exporter', Icon: SiPrometheus, color: '#E6522C' },
  { match: 'alertmanager', Icon: SiPrometheus, color: '#E6522C' },
  { match: 'grafana', Icon: SiGrafana, color: '#F46800' },
  { match: 'linux', Icon: SiLinux, color: '#FCC624' },
  { match: 'bash', Icon: SiGnubash, color: '#4EAA25' },
  { match: 'python', Icon: SiPython, color: '#3776AB' },
  { match: 'django', Icon: SiDjango, color: '#44B78B' },
  { match: 'react', Icon: SiReact, color: '#61DAFB' },
  { match: 'node', Icon: SiNodedotjs, color: '#5FA04E' },
  { match: 'express', Icon: SiExpress, color: '#A1A1AA' },
  { match: 'mongodb', Icon: SiMongodb, color: '#47A248' },
  { match: 'mysql', Icon: SiMysql, color: '#4479A1' },
  { match: 'nginx', Icon: SiNginx, color: '#009639' },
  { match: 'certbot', Icon: PiShieldCheckDuotone, color: '#10B981' },
  { match: 'trivy', Icon: PiShieldCheckDuotone, color: '#1904DA' },
  { match: 'tailwind', Icon: SiTailwindcss, color: '#06B6D4' },
  { match: 'javascript', Icon: SiJavascript, color: '#F7DF1E' },
  { match: 'tensorflow', Icon: SiTensorflow, color: '#FF6F00' },
  { match: 'pytorch', Icon: SiPytorch, color: '#EE4C2C' },
  { match: 'postman', Icon: SiPostman, color: '#FF6C37' },
  { match: 'git', Icon: SiGit, color: '#F05032' },
]

export default function TechIcon({ name, size = 14 }) {
  const lower = (name || '').toLowerCase()
  const found = TECH_MAP.find((entry) => lower.includes(entry.match))
  const Icon = found ? found.Icon : PiTerminalWindowDuotone
  const color = found ? found.color : 'var(--text-dim)'

  return (
    <Icon
      size={size}
      style={{ color, flexShrink: 0 }}
      aria-hidden="true"
    />
  )
}
