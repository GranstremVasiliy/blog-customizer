import clsx from 'clsx';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import styles from './ArticleParamsForm.module.scss';
import {
	ArticleStateType,
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	OptionType,
} from 'src/constants/articleProps';

interface ArticleParamsFormProps {
	isOpen: boolean;
	onToggle: () => void;
	articleUseStyleState: ArticleStateType;
	formChangeStyleState: ArticleStateType;
	onChange: (state: ArticleStateType) => void;
	onApply: () => void;
	onReset: () => void;
}

export const ArticleParamsForm = ({
	isOpen,
	onToggle,
	formChangeStyleState,
	onChange,
	onApply,
	onReset,
}: ArticleParamsFormProps) => {
	{
		/*обработчики изменений у селектов*/
	}
	const createSelectHandler = (field: keyof ArticleStateType) => {
		return (selectedOption: OptionType) => {
			const newState = { ...formChangeStyleState, [field]: selectedOption };
			onChange(newState);
		};
	};

	const handleFontFamilyChange = createSelectHandler('fontFamilyOption');
	const handleFontColorChange = createSelectHandler('fontColor');
	const handleBgColorChange = createSelectHandler('backgroundColor');
	const handleContentWidthChange = createSelectHandler('contentWidth');
	const handleFontSizeChange = createSelectHandler('fontSizeOption');

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={onToggle} />
			{isOpen && (
				<>
					{/*оверлей*/}
					<div className={styles.overlay} onClick={onToggle} />
					<aside
						className={clsx(styles.container, isOpen && styles.container_open)}>
						<form className={styles.form}>
							<h2 className={styles.formTitle}>Задайте параметры</h2>
							<Select
								options={fontFamilyOptions}
								selected={formChangeStyleState.fontFamilyOption}
								onChange={handleFontFamilyChange}
								title='шрифт'
							/>
							<RadioGroup
								options={fontSizeOptions}
								selected={formChangeStyleState.fontSizeOption}
								onChange={handleFontSizeChange}
								name='fontSize'
								title='размер шрифта'
							/>
							<Select
								options={fontColors}
								selected={formChangeStyleState.fontColor}
								onChange={handleFontColorChange}
								title='цвет шрифта'
							/>
							<Separator />
							<Select
								options={backgroundColors}
								selected={formChangeStyleState.backgroundColor}
								onChange={handleBgColorChange}
								title='цвет фона'
							/>
							<Select
								options={contentWidthArr}
								selected={formChangeStyleState.contentWidth}
								onChange={handleContentWidthChange}
								title='ширина контента'
							/>

							<div className={styles.bottomContainer}>
								<Button
									title='Сбросить'
									htmlType='button'
									type='clear'
									onClick={onReset}
								/>
								<Button
									title='Применить'
									htmlType='button'
									type='apply'
									onClick={onApply}
								/>
							</div>
						</form>
					</aside>
				</>
			)}
		</>
	);
};
