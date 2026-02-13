interface SearchOverlayProps {
	isVisible: boolean
}
import styles from './Search.module.scss'

export const SearchOverlay = ({ isVisible }: SearchOverlayProps) => {
	if (!isVisible) return null

	return <div className={styles.overlay} />
}
