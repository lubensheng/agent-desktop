import { CSSProperties } from 'react';
import classNames from 'classnames';
import '../commombtnStyles.css';

interface ViewProps {
  text: string;
  icon?: string;
  style?: CSSProperties;
}

function BtnComponent(props: ViewProps) {
  const { text, icon, style } = props
  return (
    <button  className={classNames("btn", "btn-primary", "btn-sm")} style={style}>
      {icon && (
        <div>
          <img src={icon} style={{ width: '24px', height: '24px', verticalAlign: 'bottom' }} />
        </div>
      )}

      <span>{text}</span>
    </button>
  )
}

export default BtnComponent
