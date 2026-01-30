/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	BlockControls,
	InspectorControls,
	InnerBlocks,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToolbarButton,
	ToolbarGroup,
} from '@wordpress/components';
import {
	Icon,
	caution,
	check,
	pages,
	error,
	info,
} from '@wordpress/icons';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

const VARIANTS = [
	{ value: 'info', label: __( 'Information', 'infopanel' ), icon: info },
	{ value: 'note', label: __( 'Note', 'infopanel' ), icon: pages },
	{ value: 'success', label: __( 'Success', 'infopanel' ), icon: check },
	{ value: 'warning', label: __( 'Warning', 'infopanel' ), icon: caution },
	{ value: 'error', label: __( 'Error', 'infopanel' ), icon: error },
];

const getVariantConfig = ( variant ) =>
	VARIANTS.find( ( item ) => item.value === variant ) || VARIANTS[ 0 ];

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { variant, title } = attributes;
	const currentVariant = getVariantConfig( variant );
	const blockProps = useBlockProps( {
		className: `infopanel infopanel--${ variant }`,
		role: 'note',
	} );

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					{ VARIANTS.map( ( item ) => (
						<ToolbarButton
							key={ item.value }
							icon={ item.icon }
							label={ item.label }
							isPressed={ variant === item.value }
							onClick={ () =>
								setAttributes( { variant: item.value } )
							}
						/>
					) ) }
				</ToolbarGroup>
			</BlockControls>
			<InspectorControls>
				<PanelBody title={ __( 'Variant', 'infopanel' ) }>
					<SelectControl
						label={ __( 'Status', 'infopanel' ) }
						value={ variant }
						options={ VARIANTS.map( ( item ) => ( {
							label: item.label,
							value: item.value,
						} ) ) }
						onChange={ ( value ) =>
							setAttributes( { variant: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div className="infopanel__icon" aria-hidden="true">
					<Icon icon={ currentVariant.icon } />
				</div>
				<div className="infopanel__content">
					<RichText
						tagName="p"
						className="infopanel__title"
						value={ title }
						placeholder={ currentVariant.label }
						onChange={ ( value ) =>
							setAttributes( { title: value } )
						}
					/>
					<div className="infopanel__body">
						<InnerBlocks />
					</div>
				</div>
			</div>
		</>
	);
}
