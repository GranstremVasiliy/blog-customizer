import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';
import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	ArticleStateType,
	defaultArticleState,
} from './constants/articleProps';
import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [articleUseStyleState, setArticleUseStyleState] =
		useState(defaultArticleState);
	const [formChangeStyleState, setFormChangeStyleState] =
		useState(articleUseStyleState);

	const toggleSidebar = () => setIsOpen((prev) => !prev);
	const handleChange = (newState: ArticleStateType) => {
		setFormChangeStyleState(newState);
	};
	const handleApply = () => {
		setArticleUseStyleState(formChangeStyleState);
	};
	const handleReset = () => {
		const resetState = defaultArticleState;
		setArticleUseStyleState(resetState);
		setFormChangeStyleState(resetState);
	};

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': articleUseStyleState.fontFamilyOption.value,
					'--font-size': articleUseStyleState.fontSizeOption.value,
					'--font-color': articleUseStyleState.fontColor.value,
					'--container-width': articleUseStyleState.contentWidth.value,
					'--bg-color': articleUseStyleState.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				isOpen={isOpen}
				onToggle={toggleSidebar}
				articleUseStyleState={articleUseStyleState}
				formChangeStyleState={formChangeStyleState}
				onChange={handleChange}
				onApply={handleApply}
				onReset={handleReset}
			/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
