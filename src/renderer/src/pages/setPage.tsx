import SettingLeftContent from '@renderer/components/settingLeftContent'
import SettingRight from '@renderer/components/settingRight'
import { useState } from 'react'
import { SettingType } from './type'

function SetPage() {
  const [currentSetType, setCurrentSetType] = useState<SettingType>('skill')
  const changeCurrentSetType = (type: SettingType) => {
    setCurrentSetType(type)
  }
  return (
    <>
      <SettingLeftContent
        changeCurrentSetType={changeCurrentSetType}
        currentSetType={currentSetType}
      />
      <SettingRight currentSetType={currentSetType} />
    </>
  )
}

export default SetPage
