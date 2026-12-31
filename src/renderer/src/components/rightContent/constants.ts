
import type { ThemeConfig } from 'antd';

export const agentList = [{
  label: 'data-process-agent',
  value: 'data-process-agent'
}]

// ========== 亮色（底 #fff） ==========
export const selectThemeLight = {
  selectorBg: '#FFFFFF',
  clearBg: '#FFFFFF',                            // 必须与 selectorBg 一致

  hoverBorderColor: '#5B93F8',
  activeBorderColor: '#3B82F6',
  activeOutlineColor: 'rgba(59,130,246,0.16)',

  optionActiveBg: '#F5F6F8',                     // 选项 hover
  optionSelectedBg: '#EAF2FE',                   // 选中（浅蓝底）
  optionSelectedColor: '#1D4ED8',                // 选中文字（亮色用深蓝，不用黑）
  optionSelectedFontWeight: 500,

  optionPadding: '6px 12px',

  multipleItemBg: '#F5F6F8',
  multipleItemBorderColor: 'rgba(47,50,65,0.10)',
  multipleSelectorBgDisabled: '#F5F6F8',
  multipleItemColorDisabled: '#A6AAB6',
  multipleItemBorderColorDisabled: 'transparent',
};

// ========== 暗色（底 #2f3241） ==========
export const selectThemeDark = {
  selectorBg: '#262835',                          // 比 #2f3241 深一档，凹陷
  clearBg: '#262835',

  hoverBorderColor: 'rgba(255,255,255,0.20)',
  activeBorderColor: '#3B82F6',
  activeOutlineColor: 'rgba(96,165,250,0.22)',

  optionActiveBg: 'rgba(255,255,255,0.06)',       // 选项 hover（提亮）
  optionSelectedBg: 'rgba(59,130,246,0.18)',      // ≈ #313F5E
  optionSelectedColor: '#FFFFFF',
  optionSelectedFontWeight: 500,
  optionPadding: '6px 12px',

  multipleItemBg: 'rgba(255,255,255,0.08)',
  multipleItemBorderColor: 'rgba(255,255,255,0.14)',
  multipleSelectorBgDisabled: 'rgba(255,255,255,0.04)',
  multipleItemColorDisabled: 'rgba(255,255,255,0.28)',
  multipleItemBorderColorDisabled: 'transparent',
};



type TokenType = ThemeConfig['token'];

/* ==================== 亮色（底 #FFFFFF） ==================== */
export const globalTokenLight: TokenType = {
  /* 品牌色 */
  colorPrimary: '#3B82F6',
  colorPrimaryHover: '#5B93F8',
  colorPrimaryActive: '#2563EB',
  colorPrimaryBg: 'rgba(59,130,246,0.10)',
  colorPrimaryBgHover: 'rgba(59,130,246,0.16)',
  colorInfo: '#3B82F6',
  colorLink: '#3B82F6',
  colorLinkHover: '#5B93F8',
  colorLinkActive: '#2563EB',

  /* 语义色 */
  colorSuccess: '#16A34A',
  colorWarning: '#D97706',
  colorError: '#DC2626',
  colorErrorHover: '#B91C1C',

  /* 底色阶梯 */
  colorBgBase: '#FFFFFF',
  colorBgLayout: '#F5F6F8',
  colorBgContainer: '#FFFFFF',
  colorBgElevated: '#FFFFFF',
  colorBgSpotlight: 'rgba(47,50,65,0.88)',
  colorBgMask: 'rgba(47,50,65,0.45)',
  colorBgContainerDisabled: '#F5F6F8',
  colorBgTextHover: 'rgba(47,50,65,0.05)',
  colorBgTextActive: 'rgba(47,50,65,0.09)',

  /* 文字阶梯 */
  colorTextBase: '#2F3241',
  colorText: '#2F3241',
  colorTextSecondary: '#4B5060',
  colorTextTertiary: '#7A7F8E',
  colorTextQuaternary: '#A6AAB6',
  colorTextDisabled: '#B9BDC7',
  colorTextPlaceholder: '#A6AAB6',

  /* 边框与分割 */
  colorBorder: '#E2E8F0',
  colorBorderSecondary: '#EFF1F4',
  colorSplit: 'rgba(47,50,65,0.08)',

  /* 图标 */
  colorIcon: '#4B5060',
  colorIconHover: '#2F3241',

  /* 填充 */
  colorFill: '#F2F4F7',
  colorFillSecondary: '#F5F6F8',
  colorFillTertiary: '#F8F8FA',
  colorFillQuaternary: '#FAFAFB',

  /* 控件交互底 */
  controlItemBgHover: '#F5F6F8',
  controlItemBgActive: '#EAF2FE',
  controlItemBgActiveHover: '#DDEBFC',
  controlOutline: 'rgba(59,130,246,0.16)',
  controlOutlineWidth: 2,

  /* 几何 */
  borderRadius: 8,
  borderRadiusSM: 6,
  borderRadiusLG: 10,
  borderRadiusXS: 4,
  lineWidth: 1,
  wireframe: false,
  fontSize: 14,
  controlHeight: 36,
  controlHeightSM: 30,
  controlHeightLG: 42,
  motionDurationMid: '0.15s',

  /* 阴影 */
  boxShadow:
    '0 1px 2px rgba(47,50,65,0.06), 0 4px 10px -4px rgba(47,50,65,0.08)',
  boxShadowSecondary:
    '0 4px 12px -4px rgba(47,50,65,0.10), 0 16px 32px -8px rgba(47,50,65,0.08)',
  boxShadowTertiary:
    '0 1px 2px rgba(47,50,65,0.04), 0 2px 6px rgba(47,50,65,0.05)',
};

/* ==================== 暗色（底 #2F3241） ==================== */
export const globalTokenDark: TokenType = {
  /* 品牌色 */
  colorPrimary: '#3B82F6',
  colorPrimaryHover: '#5B93F8',
  colorPrimaryActive: '#2F6FE0',
  colorPrimaryBg: 'rgba(59,130,246,0.14)',
  colorPrimaryBgHover: 'rgba(59,130,246,0.22)',
  colorInfo: '#3B82F6',
  colorLink: '#60A5FA',
  colorLinkHover: '#93C5FD',
  colorLinkActive: '#3B82F6',

  /* 语义色（暗底要提亮，别用算法默认的深色） */
  colorSuccess: '#22C55E',
  colorWarning: '#F59E0B',
  colorError: '#E5484D',
  colorErrorHover: '#FF7875',

  /* 底色阶梯 */
  colorBgBase: '#2F3241',
  colorBgLayout: '#292C39',
  colorBgContainer: '#363A4A',
  colorBgElevated: '#3E4253',
  colorBgSpotlight: '#3E4253',
  colorBgMask: 'rgba(0,0,0,0.55)',
  colorBgContainerDisabled: 'rgba(255,255,255,0.04)',
  colorBgTextHover: 'rgba(255,255,255,0.06)',
  colorBgTextActive: 'rgba(255,255,255,0.09)',

  /* 文字阶梯（用白色透明度，保证与底色同色相） */
  colorTextBase: '#F5F6F8',
  colorText: 'rgba(255,255,255,0.88)',
  colorTextSecondary: 'rgba(255,255,255,0.70)',
  colorTextTertiary: 'rgba(255,255,255,0.52)',
  colorTextQuaternary: 'rgba(255,255,255,0.40)',
  colorTextDisabled: 'rgba(255,255,255,0.28)',
  colorTextPlaceholder: 'rgba(255,255,255,0.35)',

  /* 边框与分割 */
  colorBorder: 'rgba(255,255,255,0.12)',
  colorBorderSecondary: 'rgba(255,255,255,0.08)',
  colorSplit: 'rgba(255,255,255,0.08)',

  /* 图标 */
  colorIcon: 'rgba(255,255,255,0.45)',
  colorIconHover: 'rgba(255,255,255,0.80)',

  /* 填充 */
  colorFill: 'rgba(255,255,255,0.10)',
  colorFillSecondary: 'rgba(255,255,255,0.06)',
  colorFillTertiary: 'rgba(255,255,255,0.04)',
  colorFillQuaternary: 'rgba(255,255,255,0.02)',

  /* 控件交互底 */
  controlItemBgHover: 'rgba(255,255,255,0.06)',
  controlItemBgActive: 'rgba(59,130,246,0.18)',
  controlItemBgActiveHover: 'rgba(59,130,246,0.24)',
  controlOutline: 'rgba(96,165,250,0.22)',
  controlOutlineWidth: 2,

  /* 几何（与亮色保持一致，切主题时控件不跳尺寸） */
  borderRadius: 8,
  borderRadiusSM: 6,
  borderRadiusLG: 10,
  borderRadiusXS: 4,
  lineWidth: 1,
  wireframe: false,
  fontSize: 14,
  controlHeight: 36,
  controlHeightSM: 30,
  controlHeightLG: 42,
  motionDurationMid: '0.15s',

  /* 阴影：暗色加深 + 顶部内高光 */
  boxShadow:
    '0 1px 2px rgba(0,0,0,0.30), 0 4px 10px -4px rgba(0,0,0,0.35)',
  boxShadowSecondary:
    '0 4px 12px -4px rgba(0,0,0,0.45), 0 16px 32px -8px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.06)',
  boxShadowTertiary:
    '0 1px 2px rgba(0,0,0,0.25), 0 2px 6px rgba(0,0,0,0.30)',
};


export const tabsLight = {
  itemColor: '#4B5060',
  itemHoverColor: '#1D4ED8',
  itemActiveColor: '#2563EB',
  itemSelectedColor: '#1D4ED8',
  inkBarColor: '#3B82F6',
  cardBg: '#F5F6F8',

  /* 几何：间距比颜色更影响观感 */
  horizontalItemGutter: 28,
  horizontalItemPadding: '10px 0',
  verticalItemPadding: '8px 16px',
  titleFontSize: 14,
  titleFontSizeLG: 16,
};

export const tabsDark = {
  itemColor: 'rgba(255,255,255,0.60)',
  itemHoverColor: 'rgba(255,255,255,0.86)',
  itemActiveColor: '#FFFFFF',
  itemSelectedColor: '#FFFFFF',
  inkBarColor: '#60A5FA',
  cardBg: 'rgba(255,255,255,0.04)',

  horizontalItemGutter: 28,
  horizontalItemPadding: '10px 0',
  verticalItemPadding: '8px 16px',
  titleFontSize: 14,
  titleFontSizeLG: 16,
};