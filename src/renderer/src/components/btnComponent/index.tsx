import { CSSProperties } from 'react';
import styles from './index.module.less';

interface ViewProps {
  text: string;
  icon?: string;
  style?: CSSProperties;
}

function BtnComponent(props: ViewProps) {
  const { text, icon, style } = props
  return (
    <div className={styles['btn-container']} style={style}>
      {icon && (
        <div>
          <img src={icon} style={{ width: '24px', height: '24px', verticalAlign: 'bottom' }} />
        </div>
      )}

      <span>{text}</span>
    </div>
  )
}

export default BtnComponent
