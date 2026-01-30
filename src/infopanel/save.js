/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { InnerBlocks, RichText, useBlockProps } from '@wordpress/block-editor';
import { Icon, caution, check, pages, error, info } from '@wordpress/icons';

const VARIANT_ICONS = {
	info,
	note: pages,
	success: check,
	warning: caution,
	error,
};

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save( { attributes } ) {
	const { variant, title } = attributes;
	const icon = VARIANT_ICONS[ variant ] || info;
	const blockProps = useBlockProps.save( {
		className: `infopanel infopanel--${ variant }`,
		role: 'note',
	} );

	return (
		<div { ...blockProps }>
			<div className="infopanel__icon" aria-hidden="true">
				<Icon icon={ icon } />
			</div>
			<div className="infopanel__content">
				{ title ? (
					<RichText.Content
						tagName="p"
						className="infopanel__title"
						value={ title }
					/>
				) : null }
				<div className="infopanel__body">
					<InnerBlocks.Content />
				</div>
			</div>
		</div>
	);
}
