import type { ReactNode } from 'react'

import styles from './index.module.scss'

interface PageContainerProps {
	children: ReactNode
	className?: string
}

export const Container = ({ children, className = '' }: PageContainerProps) => {
	return <div className={`${styles.container} ${className}`}>{children}</div>
}
