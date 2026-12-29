import { ReactNode } from 'react'
import './index.css'

interface ViewProps {
  children?: ReactNode
}

function Card(props: ViewProps) {
  return <div className="custom-card">{props.children}</div>
}

export default Card
