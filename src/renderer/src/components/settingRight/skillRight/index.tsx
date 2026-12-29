import commonStyles from '../common.module.less'
import Search from './search'
import styles from './index.module.less'
import '../../commombtnStyles.css'
import classNames from 'classnames'
import useSkillInfo from '@renderer/store/useSkillInfo'
import SkillInfo from './skillInfo'

function SkillRight() {
  const skillList = useSkillInfo((s) => s.skillList)
  const hasMd = (fileType: string) => {
    return fileType === '.md'
  }

  const handleExportSkill = async () => {
    const res = await window.api.fileUploadbyDirectory()
    console.log(res)
    if (typeof res === 'boolean') {
      return
    }
    const skillEntry = res.find((r) => hasMd(r.fileType))
    if (!skillEntry) {
      window.api.errorMsg('', '没有对应的skill入口文件')
      return
    }
  }

  return (
    <div>
      <div className={styles['header-right-container']}>
        <div>
          <div className={commonStyles.title}>Skills</div>
          <div className={commonStyles['title-desc']}>管理可复用的skill， 可以应用在对话流程中</div>
        </div>
        <div style={{ display: 'flex', paddingTop: '5px', alignItems: 'center' }}>
          <Search />
          <div onClick={handleExportSkill} style={{ marginLeft: '5px' }}>
            <button className={classNames('btn', 'btn-primary', 'btn-sm')}>导入skill</button>
          </div>
        </div>
      </div>
      <div className={styles['skill-list-container']}>
        {skillList.map((s) => {
          return (
            <div key={s.filePath}>
              <SkillInfo skillItem={s} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SkillRight
